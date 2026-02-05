import { Injectable } from '@nestjs/common';
import { OrderRepository } from '../repositories/order.repository';
import { FindOrderFilter } from '../interfaces/find-order-filter.interface';
import { Order } from '../entities/order.entity';
import { Paginated } from '../../catalog/interfaces/paginated.interface';

@Injectable()
export class OrderService {
    constructor(private readonly orderRepository: OrderRepository) {}

    public async findById(id: string): Promise<Order> {
        const existing = await this.orderRepository.findById(id);

        if (!existing) {
            throw new Error('Order not found');
        }

        return existing;
    }

    public async find(filter: FindOrderFilter): Promise<Paginated<Order>> {
        return this.orderRepository.find(filter);
    }

    public async changeStatus(id: string, data: Partial<Order>): Promise<Order> {
        const order: Order | null = await this.orderRepository.findById(id);

        if (!order) {
            throw new Error('Order not found');
        }

        await this.orderRepository.save({ ...order, status: data.status });

        return await this.findById(id);
    }
}
