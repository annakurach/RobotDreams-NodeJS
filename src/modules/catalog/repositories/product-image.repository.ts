import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductImage } from '../entities/product-image.entity';
import { FindProductImageFilter } from '../interfaces/find-product-image-filter.interface';
import { Paginated } from '../interfaces/paginated.interface';

@Injectable()
export class ProductImageRepository {
    constructor(@InjectRepository(ProductImage) private readonly repository: Repository<ProductImage>) {}

    public async save(productImage: Partial<ProductImage>): Promise<ProductImage> {
        return await this.repository.save(productImage);
    }

    public async delete(id: string): Promise<void> {
        await this.repository.delete(id);
    }

    public async findById(id: string): Promise<ProductImage | null> {
        return await this.repository.findOne({ where: { id }, relations: ['product'] });
    }

    public async find(filter: FindProductImageFilter): Promise<Paginated<ProductImage>> {
        const limit = Math.min(Math.max(filter.limit || 10, 1), 100);
        const offset = Math.max(filter.offset || 0, 0);

        const query = this.repository
            .createQueryBuilder('productImage')
            .leftJoinAndSelect('productImage.product', 'product');

        if (filter.productId) {
            query.andWhere('productImage.productId = :productId', { productId: filter.productId });
        }

        query.orderBy('productImage.sort', 'ASC').addOrderBy('productImage.id', 'ASC');
        query.skip(offset).take(limit);

        const [items, total] = await query.getManyAndCount();

        return { items, total, limit, offset };
    }

    public async update(id: string, productImage: Partial<ProductImage>): Promise<void> {
        await this.repository.update({ id }, productImage);
    }
}
