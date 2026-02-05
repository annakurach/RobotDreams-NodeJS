import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Product } from './product.entity';

@Entity({ name: 'product_images' })
export class ProductImage {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'text' })
    url: string;

    @Column({ type: 'int', default: 0 })
    sort: number;

    @Index()
    @Column({ type: 'uuid', name: 'product_id' })
    productId: string;

    @ManyToOne(() => Product, (product) => product.images, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'product_id' })
    product: Product;
}
