import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { OrderRepository } from '../repositories/order.repository';
import { FindOrderFilter } from '../interfaces/find-order-filter.interface';
import { Order } from '../entities/order.entity';
import { Paginated } from '../../catalog/interfaces/paginated.interface';
import { OrderItemRepository } from '../repositories/order-item.repository';
import { ProductVariantRepository } from '../../catalog/repositories/product-variant.repository';
import { DataSource, EntityManager, QueryRunner } from 'typeorm';
import { OrderStatus } from '../enums/order-status.enum';
import { CreateOrder } from '../interfaces/create-order.interface';
import { OrderItem } from '../entities/order-item.entity';
import { ProductVariant } from '../../catalog/entities/product-variant.entity';
import { OrderNotFoundException } from '../exceptions/order-not-found.exception';
import { OrderConflictException } from '../exceptions/order-conflict.exception';

@Injectable()
export class OrderService {
    constructor(
        private readonly dataSource: DataSource,
        private readonly orderRepository: OrderRepository,
        private readonly orderItemRepository: OrderItemRepository,
        private readonly variantRepository: ProductVariantRepository,
    ) {}

    public async findById(id: string): Promise<Order> {
        return this.getOrderOrThrow(id);
    }

    public async find(filter: FindOrderFilter): Promise<Paginated<Order>> {
        return this.orderRepository.find(filter);
    }

    public async changeStatus(id: string, data: Partial<Order>): Promise<Order> {
        await this.getOrderOrThrow(id);
        await this.orderRepository.update(id, { status: data.status });

        return this.getOrderOrThrow(id);
    }

    public async create(data: CreateOrder, idempotencyKey: string): Promise<{ isDuplicate: boolean; order: Order }> {
        const queryRunner: QueryRunner = this.dataSource.createQueryRunner();

        await queryRunner.connect();
        await queryRunner.startTransaction();

        try {
            const manager: EntityManager = queryRunner.manager;

            const existing: Order | null = await this.findExistingByIdempotencyKey(idempotencyKey, manager);

            if (existing) {
                return { isDuplicate: true, order: existing };
            }

            const quantityByVariant: Map<string, number> = this.buildQuantityByVariant(data);
            const variantIds: string[] = [...quantityByVariant.keys()];

            const lockedVariants: ProductVariant[] = await this.lockVariantsOrThrow(variantIds, manager);
            await this.reserveStockOrThrow(lockedVariants, quantityByVariant, manager);

            const itemsTotal: number = this.calculateItemsTotal(lockedVariants, quantityByVariant);
            const shippingTotal = 0;
            const orderTotal: number = itemsTotal + shippingTotal;

            const order: Order = await this.orderRepository.save(
                {
                    userId: data.userId,
                    status: OrderStatus.PENDING,
                    comment: data.comment,
                    idempotencyKey: idempotencyKey ?? null,
                    itemsTotal: itemsTotal.toString(),
                    shippingTotal: shippingTotal.toString(),
                    orderTotal: orderTotal.toString(),
                    shippingAddress: data.shippingAddress,
                } satisfies Partial<Order>,
                manager,
            );

            const itemsToCreate: Partial<OrderItem>[] = this.buildOrderItems(
                order.id,
                lockedVariants,
                quantityByVariant,
            );
            await this.orderItemRepository.bulkCreate(itemsToCreate, manager);

            await queryRunner.commitTransaction();

            const created: Order | null = await this.orderRepository.findById(order.id);

            if (!created) {
                throw new InternalServerErrorException('Order created but cannot be loaded');
            }

            return { isDuplicate: false, order: created };
        } catch (e: any) {
            await queryRunner.rollbackTransaction();

            throw e;
        } finally {
            await queryRunner.release();
        }
    }

    private async getOrderOrThrow(id: string): Promise<Order> {
        const existing: Order | null = await this.orderRepository.findById(id);

        if (!existing) {
            throw new OrderNotFoundException('Order not found');
        }

        return existing;
    }

    private async findExistingByIdempotencyKey(
        idempotencyKey: string | undefined,
        manager: EntityManager,
    ): Promise<Order | null> {
        if (!idempotencyKey) {
            return null;
        }

        return this.orderRepository.findByIdempotencyKey(idempotencyKey, manager);
    }

    private buildQuantityByVariant(data: CreateOrder): Map<string, number> {
        const quantityByVariant = new Map<string, number>();

        for (const item of data.items) {
            quantityByVariant.set(item.variantId, (quantityByVariant.get(item.variantId) ?? 0) + item.quantity);
        }

        return quantityByVariant;
    }

    private async lockVariantsOrThrow(variantIds: string[], manager: EntityManager) {
        const lockedVariants: ProductVariant[] = await this.variantRepository.findForUpdateByIds(variantIds, manager);

        if (lockedVariants.length !== variantIds.length) {
            throw new OrderConflictException('Some variants not found');
        }

        return lockedVariants;
    }

    private async reserveStockOrThrow(
        lockedVariants: Array<{ id: string }>,
        quantityByVariant: Map<string, number>,
        manager: EntityManager,
    ): Promise<void> {
        for (const variant of lockedVariants) {
            const quantity: number = quantityByVariant.get(variant.id)!;

            const success: boolean = await this.variantRepository.decreaseStockOrFail(variant.id, quantity, manager);

            if (!success) {
                throw new OrderConflictException(`Insufficient stock for variant ${variant.id}`);
            }
        }
    }

    private calculateItemsTotal(
        lockedVariants: Array<{ id: string; price: unknown }>,
        quantityByVariant: Map<string, number>,
    ): number {
        return lockedVariants.reduce((sum, variant) => {
            const quantity: number = quantityByVariant.get(variant.id)!;
            const unitPrice: number = Number(variant.price);

            return sum + unitPrice * quantity;
        }, 0);
    }

    private buildOrderItems(
        orderId: string,
        lockedVariants: Array<{ id: string; price: unknown }>,
        quantityByVariant: Map<string, number>,
    ): Array<Partial<OrderItem>> {
        return lockedVariants.map((variant) => {
            const quantity = quantityByVariant.get(variant.id)!;
            const unitPrice = Number(variant.price);

            return {
                orderId,
                variantId: variant.id,
                quantity: quantity,
                unitPrice: unitPrice.toString(),
                lineTotal: (unitPrice * quantity).toString(),
            } satisfies Partial<OrderItem>;
        });
    }
}
