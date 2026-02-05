import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Order } from '../entities/order.entity';
import { Repository } from 'typeorm';
import { FindOrderFilter } from '../interfaces/find-order-filter.interface';
import { Paginated } from '../../catalog/interfaces/paginated.interface';

@Injectable()
export class OrderRepository {
    constructor(@InjectRepository(Order) private readonly repository: Repository<Order>) {}

    public async save(order: Partial<Order>): Promise<Order> {
        return await this.repository.save(order);
    }

    public async findById(id: string): Promise<Order | null> {
        return await this.repository.findOne({ where: { id }, relations: ['items'] });
    }

    public async update(id: string, order: Partial<Order>): Promise<void> {
        await this.repository.update({ id }, order);
    }

    public async delete(id: string): Promise<void> {
        await this.repository.delete(id);
    }

    public async find(filter: FindOrderFilter): Promise<Paginated<Order>> {
        const limit = Math.min(Math.max(filter.limit || 10, 1), 100);
        const offset = Math.max(filter.offset || 0, 0);

        const query = this.repository.createQueryBuilder('order').leftJoinAndSelect('order.items', 'items');

        if (filter.userId) {
            query.andWhere('order.userId = :userId', { userId: filter.userId });
        }

        if (filter.status) {
            query.andWhere('order.status = :status', { status: filter.status });
        }

        query.orderBy('order.createdAt', 'DESC').take(limit).skip(offset);

        const [items, total] = await query.getManyAndCount();

        return { items, total, limit, offset };
    }
}
