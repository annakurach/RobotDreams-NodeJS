import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ProductVariant } from '../entities/product-variant.entity';
import { Repository } from 'typeorm';
import { Paginated } from '../interfaces/paginated.interface';
import { FindProductVariantFilter } from '../interfaces/find-product-variant-filter.interface';

@Injectable()
export class ProductVariantRepository {
    constructor(@InjectRepository(ProductVariant) private readonly repository: Repository<ProductVariant>) {}

    public async save(productVariant: Partial<ProductVariant>): Promise<ProductVariant> {
        return await this.repository.save(productVariant);
    }

    public async delete(id: string): Promise<void> {
        await this.repository.delete(id);
    }

    public async findById(id: string): Promise<ProductVariant | null> {
        return await this.repository.findOne({ where: { id } });
    }

    public async find(filter: FindProductVariantFilter): Promise<Paginated<ProductVariant>> {
        const limit = Math.min(Math.max(filter.limit || 10, 1), 100);
        const offset = Math.max(filter.offset || 0, 0);

        const query = this.repository
            .createQueryBuilder('productVariant')
            .leftJoinAndSelect('productVariant.product', 'product');

        if (filter.productId) {
            query.andWhere('productVariant.productId = :productId', { productId: filter.productId });
        }

        if (filter.sku) {
            query.andWhere('productVariant.sku ILIKE :sku', { sku: `%${filter.sku.trim()}%` });
        }

        if (filter.isActive !== undefined) {
            query.andWhere('productVariant.isActive = :isActive', { isActive: filter.isActive });
        }

        query.orderBy('productVariant.id', 'ASC').skip(offset).take(limit);

        const [items, total] = await query.getManyAndCount();

        return { items, total, limit, offset };
    }

    public async update(id: string, productVariant: Partial<ProductVariant>): Promise<void> {
        await this.repository.update({ id }, productVariant);
    }
}
