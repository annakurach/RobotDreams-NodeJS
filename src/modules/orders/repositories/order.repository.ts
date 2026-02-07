import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Order } from '../entities/order.entity';
import { EntityManager, Repository } from 'typeorm';
import { FindOrderFilter } from '../interfaces/find-order-filter.interface';
import { Paginated } from '../../catalog/interfaces/paginated.interface';
import { BaseRepository } from '../../../core/repository/base.repository';

@Injectable()
export class OrderRepository extends BaseRepository<Order> {
    constructor(@InjectRepository(Order) repository: Repository<Order>) {
        super(Order, repository);
    }

    public async save(order: Partial<Order>, manager?: EntityManager): Promise<Order> {
        return await this.repo(manager).save(order);
    }

    public async findById(id: string, manager?: EntityManager): Promise<Order | null> {
        return await this.repo(manager).findOne({ where: { id }, relations: ['items'] });
    }

    public async update(id: string, order: Partial<Order>, manager?: EntityManager): Promise<void> {
        await this.repo(manager).update({ id }, order);
    }

    public async delete(id: string, manager?: EntityManager): Promise<void> {
        await this.repo(manager).delete(id);
    }

    public async find(filter: FindOrderFilter, manager?: EntityManager): Promise<Paginated<Order>> {
        const limit = Math.min(Math.max(filter.limit || 10, 1), 100);
        const offset = Math.max(filter.offset || 0, 0);

        const repo = this.repo(manager);

        const baseQb = repo.createQueryBuilder('o');

        if (filter.userId) {
            baseQb.andWhere('o.userId = :userId', { userId: filter.userId });
        }

        if (filter.status) {
            baseQb.andWhere('o.status = :status', { status: filter.status });
        }

        if (filter.dateFrom) {
            baseQb.andWhere('o.createdAt >= :dateFrom', { dateFrom: filter.dateFrom });
        }

        if (filter.dateTo) {
            baseQb.andWhere('o.createdAt < :dateTo', { dateTo: filter.dateTo });
        }

        const total = await baseQb.clone().getCount();

        const idRows = await baseQb
            .clone()
            .select('o.id', 'id')
            .orderBy('o.createdAt', 'DESC')
            .addOrderBy('o.id', 'DESC')
            .take(limit)
            .skip(offset)
            .getRawMany<{ id: string }>();

        console.log(
            'first query',
            baseQb
                .clone()
                .select('o.id', 'id')
                .orderBy('o.createdAt', 'DESC')
                .addOrderBy('o.id', 'DESC')
                .take(limit)
                .skip(offset)
                .getQueryAndParameters(),
        );

        const ids = idRows.map((r) => r.id);

        if (ids.length === 0) {
            return { items: [], total, limit, offset };
        }

        const orderByCase = ids.map((id, i) => `WHEN '${id}' THEN ${i}`).join(' ');

        const items = await repo
            .createQueryBuilder('o')
            .leftJoinAndSelect('o.items', 'oi')
            .where('o.id IN (:...ids)', { ids })
            .orderBy(`CASE o.id ${orderByCase} END`)
            .addOrderBy('oi.id', 'ASC')
            .getMany();

        console.log(
            'second query',
            repo
                .createQueryBuilder('o')
                .leftJoinAndSelect('o.items', 'oi')
                .where('o.id IN (:...ids)', { ids })
                .orderBy(`CASE o.id ${orderByCase} END`)
                .addOrderBy('oi.id', 'ASC')
                .getQueryAndParameters(),
        );

        return { items, total, limit, offset };
    }

    public async findByIdempotencyKey(idempotencyKey: string, manager?: EntityManager): Promise<Order | null> {
        return await this.repo(manager).findOne({ where: { idempotencyKey }, relations: ['items'] });
    }
}
