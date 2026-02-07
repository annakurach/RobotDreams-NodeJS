import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ProductVariant } from '../entities/product-variant.entity';
import { EntityManager, In, Repository } from 'typeorm';
import { Paginated } from '../interfaces/paginated.interface';
import { FindProductVariantFilter } from '../interfaces/find-product-variant-filter.interface';
import { BaseRepository } from '../../../core/repository/base.repository';

@Injectable()
export class ProductVariantRepository extends BaseRepository<ProductVariant> {
    constructor(@InjectRepository(ProductVariant) repository: Repository<ProductVariant>) {
        super(ProductVariant, repository);
    }

    public async save(productVariant: Partial<ProductVariant>, manager?: EntityManager): Promise<ProductVariant> {
        return await this.repo(manager).save(productVariant);
    }

    public async delete(id: string, manager?: EntityManager): Promise<void> {
        await this.repo(manager).delete(id);
    }

    public async findById(id: string, manager?: EntityManager): Promise<ProductVariant | null> {
        return await this.repo(manager).findOne({ where: { id } });
    }

    public async findByIds(ids: string[], manager?: EntityManager): Promise<ProductVariant[]> {
        return await this.repo(manager).find({ where: { id: In(ids) } });
    }

    public async find(filter: FindProductVariantFilter, manager?: EntityManager): Promise<Paginated<ProductVariant>> {
        const limit = Math.min(Math.max(filter.limit || 10, 1), 100);
        const offset = Math.max(filter.offset || 0, 0);

        const query = this.repo(manager)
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

    public async update(id: string, productVariant: Partial<ProductVariant>, manager?: EntityManager): Promise<void> {
        await this.repo(manager).update({ id }, productVariant);
    }

    public async findForUpdateByIds(ids: string[], manager: EntityManager): Promise<ProductVariant[]> {
        return this.repo(manager)
            .createQueryBuilder('v')
            .setLock('pessimistic_write')
            .where('v.id IN (:...ids)', { ids })
            .getMany();
    }

    public async decreaseStockOrFail(variantId: string, quantity: number, manager: EntityManager): Promise<boolean> {
        const res = await this.repo(manager)
            .createQueryBuilder()
            .update(ProductVariant)
            .set({ stock: () => `"stock" - ${quantity}` })
            .where('id = :id', { id: variantId })
            .andWhere('"stock" >= :quantity', { quantity })
            .execute();

        return (res.affected ?? 0) === 1;
    }
}
