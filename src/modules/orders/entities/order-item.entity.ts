import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Order } from './order.entity';
import { ProductVariant } from '../../catalog/entities/product-variant.entity';

@Entity({ name: 'order_items' })
export class OrderItem {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Index()
    @Column({ type: 'uuid', name: 'order_id' })
    orderId: string;

    @Index()
    @Column({ type: 'uuid', name: 'variant_id' })
    variantId: string;

    @Column({ type: 'int' })
    quantity: number;

    @Column({ type: 'numeric', precision: 10, scale: 2, name: 'unit_price' })
    unitPrice: string;

    @Column({ type: 'numeric', precision: 10, scale: 2, name: 'line_total' })
    lineTotal: string;

    @ManyToOne(() => Order, (order) => order.items, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'order_id' })
    order: Order;

    @ManyToOne(() => ProductVariant, (variant) => variant.id, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'variant_id' })
    variant: ProductVariant;
}
