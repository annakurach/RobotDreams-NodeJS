import dataSource from '../data-source';

import { randomUUID } from 'crypto';

import { User } from '../../modules/users/user.entity';
import { Brand } from '../../modules/catalog/entities/brand.entity';
import { Category } from '../../modules/catalog/entities/category.entity';
import { Product } from '../../modules/catalog/entities/product.entity';
import { ProductVariant } from '../../modules/catalog/entities/product-variant.entity';
import { ProductImage } from '../../modules/catalog/entities/product-image.entity';
import { Order } from '../../modules/orders/entities/order.entity';
import { OrderItem } from '../../modules/orders/entities/order-item.entity';

import { UserRole } from '../../modules/users/enums/user-role.enum';
import { PetType } from '../../modules/catalog/enums/pet-type.enum';
import { ProductStatus } from '../../modules/catalog/enums/product-status.entity';
import { OrderStatus } from '../../modules/orders/enums/order-status.enum';

function money(n: number): string {
    return n.toFixed(2);
}

function randInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: T[]): T {
    return arr[randInt(0, arr.length - 1)];
}

function shuffle<T>(arr: T[]): T[] {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function randomDateInLastDays(days: number): Date {
    const now = Date.now();
    const delta = randInt(0, days * 24 * 60 * 60 * 1000);
    return new Date(now - delta);
}

function randomComment(): string | null {
    const comments = [
        null,
        'Please call before delivery',
        'Leave near the door',
        'No rush, deliver anytime',
        'Gift wrap if possible',
        'Fragile items',
    ];
    return pick(comments);
}

function randomAddress(): Record<string, any> {
    const cities = ['Kyiv', 'Lviv', 'Odesa', 'Dnipro', 'Kharkiv'];
    return {
        city: pick(cities),
        street: `Street ${randInt(1, 50)}`,
        house: `${randInt(1, 200)}`,
        zip: `${randInt(10000, 99999)}`,
    };
}

async function truncateAll(): Promise<void> {
    await dataSource.query(`
    TRUNCATE TABLE
      "order_items",
      "orders",
      "product_images",
      "product_variants",
      "products",
      "categories",
      "brands",
      "users"
    RESTART IDENTITY CASCADE;
  `);
}

async function bulkInsertInChunks<T>(
    // eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
    entity: { new (): T } | Function,
    rows: Partial<T>[],
    chunkSize = 2000,
): Promise<void> {
    for (let i = 0; i < rows.length; i += chunkSize) {
        const chunk = rows.slice(i, i + chunkSize);
        await dataSource.getRepository(entity).insert(chunk);
    }
}

export async function runDevSeed(): Promise<void> {
    await dataSource.initialize();

    try {
        await truncateAll();

        const userRepo = dataSource.getRepository(User);
        const brandRepo = dataSource.getRepository(Brand);
        const categoryRepo = dataSource.getRepository(Category);
        const productRepo = dataSource.getRepository(Product);
        const variantRepo = dataSource.getRepository(ProductVariant);
        const imageRepo = dataSource.getRepository(ProductImage);

        const admin = await userRepo.save(
            userRepo.create({
                email: 'admin@example.com',
                passwordHash: '5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8',
                firstName: 'Admin',
                lastName: 'User',
                role: UserRole.ADMIN,
                isActive: true,
            }),
        );

        const USERS_COUNT = 60;
        const ORDERS_PER_USER_MIN = 20;
        const ORDERS_PER_USER_MAX = 60;

        const customers: User[] = [];
        for (let i = 1; i <= USERS_COUNT; i++) {
            customers.push(
                userRepo.create({
                    email: `customer${i}@example.com`,
                    passwordHash: '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92',
                    firstName: `Jane${i}`,
                    lastName: `Doe${i}`,
                    role: UserRole.CUSTOMER,
                    isActive: true,
                }),
            );
        }
        await userRepo.save(customers);

        const pawFuel = await brandRepo.save(
            brandRepo.create({
                name: 'PawFuel',
                slug: 'pawfuel',
                description: 'Everyday pet nutrition brand',
                logoUrl: 'https://example.com/assets/brands/pawfuel.png',
            }),
        );

        const aquaVibe = await brandRepo.save(
            brandRepo.create({
                name: 'AquaVibe',
                slug: 'aquavibe',
                description: 'Food and supplies for fish',
                logoUrl: 'https://example.com/assets/brands/aquavibe.png',
            }),
        );

        const catFood = await categoryRepo.save(categoryRepo.create({ name: 'Cat Food', slug: 'cat-food' }));
        const dogFood = await categoryRepo.save(categoryRepo.create({ name: 'Dog Food', slug: 'dog-food' }));

        const wetCatFood = await categoryRepo.save(
            categoryRepo.create({ name: 'Wet Cat Food', slug: 'wet-cat-food', parentId: catFood.id }),
        );
        const dryDogFood = await categoryRepo.save(
            categoryRepo.create({ name: 'Dry Dog Food', slug: 'dry-dog-food', parentId: dogFood.id }),
        );

        const tuna = await productRepo.save(
            productRepo.create({
                name: 'PawFuel Tuna Delight 85g',
                description: 'Wet cat food with tuna',
                petType: PetType.CAT,
                status: ProductStatus.ACTIVE,
                categoryId: wetCatFood.id,
                brandId: pawFuel.id,
            }),
        );

        const beef = await productRepo.save(
            productRepo.create({
                name: 'PawFuel Beef Crunch 2kg',
                description: 'Dry dog food with beef',
                petType: PetType.DOG,
                status: ProductStatus.ACTIVE,
                categoryId: dryDogFood.id,
                brandId: pawFuel.id,
            }),
        );

        const flakes = await productRepo.save(
            productRepo.create({
                name: 'AquaVibe Flakes 250ml',
                description: 'Universal fish flakes',
                petType: PetType.FISH,
                status: ProductStatus.ACTIVE,
                categoryId: dryDogFood.id,
                brandId: aquaVibe.id,
            }),
        );

        const vTuna = [
            await variantRepo.save(
                variantRepo.create({
                    sku: 'PF-CAT-TUNA-85G',
                    productId: tuna.id,
                    price: money(2.49),
                    attributes: { size: '85g', flavor: 'tuna' },
                    isActive: true,
                    stock: 100000,
                }),
            ),
        ];

        const vBeef = [
            await variantRepo.save(
                variantRepo.create({
                    sku: 'PF-DOG-BEEF-2KG',
                    productId: beef.id,
                    price: money(19.99),
                    attributes: { size: '2kg', flavor: 'beef' },
                    isActive: true,
                    stock: 100000,
                }),
            ),
        ];

        const vFlakes = [
            await variantRepo.save(
                variantRepo.create({
                    sku: 'AV-FISH-FLAKES-250ML',
                    productId: flakes.id,
                    price: money(6.5),
                    attributes: { volume: '250ml', type: 'flakes' },
                    isActive: true,
                    stock: 100000,
                }),
            ),
        ];

        const variants = [...vTuna, ...vBeef, ...vFlakes];

        await imageRepo.save(
            imageRepo.create([
                { productId: tuna.id, url: 'https://example.com/assets/products/pf-cat-tuna-85g-1.jpg', sort: 0 },
                { productId: tuna.id, url: 'https://example.com/assets/products/pf-cat-tuna-85g-2.jpg', sort: 1 },
                { productId: beef.id, url: 'https://example.com/assets/products/pf-dog-beef-2kg-1.jpg', sort: 0 },
            ]),
        );

        const ordersToInsert: Partial<Order>[] = [];
        const orderItemsToInsert: Partial<OrderItem>[] = [];

        const STATUSES: OrderStatus[] = [
            OrderStatus.PENDING,
            OrderStatus.COMPLETED,
            OrderStatus.CANCELLED,
            OrderStatus.REJECTED,
            OrderStatus.DRAFT,
        ];

        const LOOKBACK_DAYS = 90;
        const ITEMS_PER_ORDER_MIN = 1;
        const ITEMS_PER_ORDER_MAX = 4;

        for (const customer of customers) {
            const ordersCount = randInt(ORDERS_PER_USER_MIN, ORDERS_PER_USER_MAX);

            for (let k = 0; k < ordersCount; k++) {
                const orderId = randomUUID();
                const createdAt = randomDateInLastDays(LOOKBACK_DAYS);
                const status = pick(STATUSES);

                const shippingTotal = pick([0, 0, 0, 5, 7, 10]);
                const itemsCount = randInt(ITEMS_PER_ORDER_MIN, ITEMS_PER_ORDER_MAX);

                const pickedVariants = shuffle(variants).slice(0, itemsCount);

                let itemsTotalNum = 0;

                for (const v of pickedVariants) {
                    const qty = randInt(1, 4);
                    const unitPriceNum = Number(v.price);
                    const lineTotalNum = unitPriceNum * qty;

                    itemsTotalNum += lineTotalNum;

                    orderItemsToInsert.push({
                        id: randomUUID(),
                        orderId,
                        variantId: v.id,
                        quantity: qty,
                        unitPrice: money(unitPriceNum),
                        lineTotal: money(lineTotalNum),
                    });
                }

                const orderTotalNum = itemsTotalNum + shippingTotal;

                ordersToInsert.push({
                    id: orderId,
                    userId: customer.id,
                    status,
                    itemsTotal: money(itemsTotalNum),
                    shippingTotal: money(shippingTotal),
                    orderTotal: money(orderTotalNum),
                    shippingAddress: randomAddress(),
                    comment: randomComment() ?? undefined,
                    createdAt,
                    updatedAt: createdAt,
                });
            }
        }

        await bulkInsertInChunks(Order, ordersToInsert, 2000);
        await bulkInsertInChunks(OrderItem, orderItemsToInsert, 5000);

        void admin;
        console.log(
            `Seeded: users=${customers.length + 1}, orders=${ordersToInsert.length}, items=${orderItemsToInsert.length}`,
        );
    } finally {
        await dataSource.destroy();
    }
}

if (require.main === module) {
    runDevSeed()
        .then(() => console.log('Dev seed finished (reset + insert).'))
        .catch((e) => {
            console.error('Dev seed failed:', e);
            process.exitCode = 1;
        });
}
