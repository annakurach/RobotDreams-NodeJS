import { InjectRepository } from '@nestjs/typeorm';
import { Product } from '../entities/product.entity';
import { Injectable } from '@nestjs/common';
import { Brackets, Repository } from 'typeorm';
import { FindProductFilter } from '../interfaces/find-product-filter.interface';
import { Paginated } from '../interfaces/paginated.interface';

@Injectable()
export class ProductRepository {
    constructor(@InjectRepository(Product) private readonly repository: Repository<Product>) {}

    public async findById(id: string): Promise<Product | null> {
        return await this.repository.findOne({ where: { id } });
    }

    public async save(product: Partial<Product>): Promise<Product> {
        return await this.repository.save(product);
    }

    public async update(id: string, product: Partial<Product>): Promise<void> {
        await this.repository.update({ id }, product);
    }

    public async delete(id: string): Promise<void> {
        await this.repository.delete(id);
    }

    public async find(filter: FindProductFilter): Promise<Paginated<Product>> {
        const limit = Math.min(Math.max(filter.limit || 10, 1), 100);
        const offset = Math.max(filter.offset || 0, 0);

        const query = this.repository
            .createQueryBuilder('product')
            .leftJoinAndSelect('product.brand', 'brand')
            .leftJoinAndSelect('product.category', 'category');

        if (filter.q) {
            query.andWhere(
                new Brackets((qb) => {
                    qb.where('product.name LIKE :q', { q: `%${filter.q?.trim()}%` }).orWhere(
                        'product.description ILIKE :q',
                        {
                            q: `%${filter.q?.trim()}%`,
                        },
                    );
                }),
            );
        }

        if (filter.categoryId) {
            query.andWhere('product.categoryId = :categoryId', { categoryId: filter.categoryId });
        }

        if (filter.brandId) {
            query.andWhere('product.brandId = :brandId', { brandId: filter.brandId });
        }

        if (filter.petType) {
            query.andWhere('product.petType = :petType', { petType: filter.petType });
        }

        if (filter.status) {
            query.andWhere('product.status = :status', { status: filter.status });
        }

        query.orderBy('product.name', 'ASC').skip(offset).take(limit);

        const [items, total] = await query.getManyAndCount();

        return { items, total, limit, offset };
    }
}
