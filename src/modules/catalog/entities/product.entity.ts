import { Column, Entity, Index, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { ProductStatus } from '../enums/product-status.entity';
import { PetType } from '../enums/pet-type.enum';
import { Category } from './category.entity';
import { Brand } from './brand.entity';
import { ProductImage } from './product-image.entity';
import { ProductVariant } from './product-variant.entity';

@Entity({ name: 'products' })
export class Product {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Index({ unique: true })
    @Column({ type: 'varchar', length: 255 })
    name: string;

    @Column({ type: 'text', nullable: true })
    description?: string;

    @Index()
    @Column({ type: 'enum', enum: PetType })
    petType: PetType;

    @Index()
    @Column({ type: 'enum', enum: ProductStatus })
    status: ProductStatus;

    @Index()
    @Column({ name: 'category_id', type: 'uuid' })
    categoryId: string;

    @Index()
    @Column({ name: 'brand_id', type: 'uuid' })
    brandId: string;

    @ManyToOne((): typeof Category => Category, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'category_id' })
    category: Category;

    @ManyToOne((): typeof Brand => Brand, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'brand_id' })
    brand: Brand;

    @OneToMany((): typeof ProductImage => ProductImage, (productImage) => productImage.product)
    images?: ProductImage[];

    @OneToMany((): typeof ProductVariant => ProductVariant, (productVariant) => productVariant.product)
    variants?: ProductVariant[];
}
