import { Column, Entity, Index, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { OrderStatus } from '../enums/order-status.enum';
import { OrderItem } from './order-item.entity';
import { User } from '../../users/user.entity';

@Index(['status', 'createdAt'])
@Index(['userId', 'createdAt'])
@Entity({ name: 'orders' })
export class Order {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Index()
    @Column({ type: 'uuid', name: 'user_id' })
    userId: string;

    @Index()
    @Column({ type: 'enum', enum: OrderStatus })
    status: OrderStatus;

    @Column({ type: 'numeric', precision: 10, scale: 2, default: '0.00', name: 'items_total' })
    itemsTotal: string;

    @Column({ type: 'numeric', precision: 10, scale: 2, default: '0.00', name: 'shipping_total' })
    shippingTotal: string;

    @Column({ type: 'numeric', precision: 10, scale: 2, default: '0.00', name: 'order_total' })
    orderTotal: string;

    @Column({ type: 'jsonb', name: 'shipping_address', nullable: true })
    shippingAddress?: Record<string, any>;

    @Column({ type: 'text', nullable: true })
    comment?: string;

    @Index({ unique: true })
    @Column({ type: 'varchar', nullable: true, name: 'idempotency_key' })
    idempotencyKey?: string;

    @Index()
    @Column({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP', name: 'created_at' })
    createdAt: Date;

    @Column({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP', name: 'updated_at' })
    updatedAt: Date;

    @OneToMany((): typeof OrderItem => OrderItem, (orderItem) => orderItem.order)
    items: OrderItem[];

    @ManyToOne(() => User, (user) => user.orders, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'user_id' })
    user: User;
}
