import { Injectable } from '@nestjs/common';
import { BaseRepository } from '../../../core/repository/base.repository';
import { OrderItem } from '../entities/order-item.entity';
import { EntityManager, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class OrderItemRepository extends BaseRepository<OrderItem> {
    constructor(@InjectRepository(OrderItem) repository: Repository<OrderItem>) {
        super(OrderItem, repository);
    }

    public async bulkCreate(orderItems: Partial<OrderItem>[], manager?: EntityManager): Promise<OrderItem[]> {
        return await this.repo(manager).save(orderItems);
    }

    public async findByOrderId(orderId: string, manager?: EntityManager): Promise<OrderItem[]> {
        return await this.repo(manager).find({ where: { orderId } });
    }
}
