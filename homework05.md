# Homework 05 — Transactional createOrder + SQL optimization

## Transactional createOrder (без partial writes)

### 1.1 Idempotency (double-submit safe)
Що зроблено
* Додано orders.idempotency_key з UNIQUE індексом
* POST /orders приймає Idempotency-Key (header).
* Поведінка:
  * новий ключ → створюється новий order (`Status code 201`).
  * ключ уже існує → повертається той самий order (`Status code 200`). 

Як працює ідемпотентність
* На старті транзакції сервіс шукає Order за idempotencyKey.
* Якщо знайдено — повертається існуючий order без створення нових записів.

### 1.2 Транзакція (QueryRunner)
Усі кроки виконуються в одній транзакції:
* пошук існуючого order по idempotencyKey
* блокування variant-рядків
* перевірка/резерв стоку
* створення orders
* створення order_items

Технічно:
* QueryRunner + try/catch/finally
* commit при успіху
* rollback при помилці в блоці catch 
* release() викликається завжди в блоці finally

### 1.3 Захист від oversell (конкурентність)
Обраний підхід: pessimistic locking.

*Як реалізовано*
* В рамках транзакції лочимо потрібні variants: `pessimistic_write`.
* Далі сток зменшується атомарно:
  * UPDATE product_variants SET stock = stock - :qty WHERE id = :id AND stock >= :qty
  * якщо affectedRows = 0 → “insufficient stock” (stock вже пустий)
Це гарантує: 2 паралельні замовлення не можуть списати більше, ніж є, бо друга транзакція або зачекає lock, або отримає fail на stock >= qty.
  
### 1.4 Обробка помилок
* Insufficient stock → 409 Conflict (обґрунтування: конфлікт стану ресурсу — стоку не вистачає в момент виконання). 
* Duplicate idempotencyKey → повертаємо існуючий order (200 OK). 
* Інші помилки → rollback + 500 Internal error. 

## SQL optimization 

### 2.1 “Hot query”
Use-case: адмінка → список замовлень, фільтри: status, userId, dateFrom/dateTo, сортування за датою. 

Для прикладу будемо оптимізовувати запит с фільтрацією по userId та даті створення замовлення.
```bash
EXPLAIN ANALYSE SELECT "o"."id" AS "id"
FROM "orders" "o"
WHERE "o"."user_id" = '556d5baf-94b7-4bf5-9b6f-b9884a4eee03'
  AND "o"."created_at" >= '2026-02-05T00:00:00.000Z'
  AND "o"."created_at" < '2026-02-06T00:00:00.000Z'
ORDER BY "o"."created_at" DESC, "o"."id" DESC
LIMIT 10 OFFSET 0
```
   
### 2.2 Індекси
Додано індекси для прискорення фільтра + сортування:
* composite index на orders під частий фільтр:
  * (user_id, created_at) — щоб швидко брати список замовлень конкретного юзера по даті.
  * (status, created_at) — для швидкої фільтрації замовлень по статусу та даті.

### 2.3 EXPLAIN ANALYZE до/після
* EXPLAIN ANALYZE ДО Оптимізації
```bash 
Limit  (cost=108.25..108.26 rows=1 width=24) (actual time=0.607..0.607 rows=0 loops=1)
  ->  Sort  (cost=108.25..108.26 rows=1 width=24) (actual time=0.606..0.606 rows=0 loops=1)
"        Sort Key: created_at DESC, id DESC"
        Sort Method: quicksort  Memory: 25kB
        ->  Seq Scan on orders o  (cost=0.00..108.24 rows=1 width=24) (actual time=0.602..0.602 rows=0 loops=1)
              Filter: ((created_at >= '2026-02-05 00:00:00+00'::timestamp with time zone) AND (created_at < '2026-02-06 00:00:00+00'::timestamp with time zone) AND (user_id = '556d5baf-94b7-4bf5-9b6f-b9884a4eee03'::uuid))
              Rows Removed by Filter: 2528
Planning Time: 0.680 ms
Execution Time: 0.630 ms
```
* EXPLAIN ANALYZE ПІСЛЯ Оптимізації
```bash
Limit  (cost=8.31..8.32 rows=1 width=24) (actual time=0.029..0.030 rows=0 loops=1)
  ->  Sort  (cost=8.31..8.32 rows=1 width=24) (actual time=0.028..0.029 rows=0 loops=1)
"        Sort Key: created_at DESC, id DESC"
        Sort Method: quicksort  Memory: 25kB
"        ->  Index Scan Backward using ""IDX_fbfc1475fc6797244d160068cb"" on orders o  (cost=0.28..8.30 rows=1 width=24) (actual time=0.025..0.026 rows=0 loops=1)"
              Index Cond: ((user_id = '556d5baf-94b7-4bf5-9b6f-b9884a4eee03'::uuid) AND (created_at >= '2026-02-05 00:00:00+00'::timestamp with time zone) AND (created_at < '2026-02-06 00:00:00+00'::timestamp with time zone))
Planning Time: 1.832 ms
Execution Time: 0.049 ms
```

Після додавання композитного індексу (user_id, created_at) план виконання змінився з Seq Scan на Index Scan Backward.

Planner обрав індексний план, тому що:
* Індекс покриває умови фільтрації: user_id = ... і діапазон по created_at (>= dateFrom та < dateTo). Це дає змогу зробити range scan по B-tree та не читати всю таблицю.
* ORDER BY created_at DESC, id DESC стає дешевшим, бо індекс дозволяє читати рядки вже у порядку created_at (через Index Scan Backward). Додаткове впорядкування по id виконується, але вже над значно меншим набором даних.
* LIMIT 10 сильно підсилює вигоду індекса: замість повного скану й фільтрації тисяч рядків, БД швидко знаходить перші N підходящих записів у потрібному діапазоні.

У результаті зменшилась кількість прочитаних рядків (немає Rows Removed by Filter) і суттєво впав Execution Time.