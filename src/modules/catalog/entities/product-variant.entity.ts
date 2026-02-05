import { Column, Entity, Index, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Product } from './product.entity';
import { OrderItem } from '../../orders/entities/order-item.entity';

@Entity({ name: 'product_variants' })
export class ProductVariant {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Index({ unique: true })
    @Column({ type: 'varchar', length: 64 })
    sku: string;

    @Index()
    @Column({ type: 'uuid', name: 'product_id' })
    productId: string;

    @Column({ type: 'numeric', precision: 10, scale: 2, default: '0.00' })
    price: string;

    @Column({ type: 'jsonb', default: () => `'{}'` })
    attributes: Record<string, any>;

    @Column({ type: 'boolean', default: true, name: 'is_active' })
    isActive: boolean;

    @Column({ type: 'int', default: 0 })
    stock: number;

    @ManyToOne((): typeof Product => Product, (product) => product.variants, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'product_id' })
    product: Product;

    @OneToMany((): typeof OrderItem => OrderItem, (orderItem) => orderItem.variant)
    orderItems: OrderItem[];
}
