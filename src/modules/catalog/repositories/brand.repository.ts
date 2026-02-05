import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Brackets, Repository } from 'typeorm';
import { Brand } from '../entities/brand.entity';
import { Paginated } from '../interfaces/paginated.interface';
import { Category } from '../entities/category.entity';
import { FindBrandsFilter } from '../interfaces/find-brands-filter.interface';

@Injectable()
export class BrandRepository {
    constructor(@InjectRepository(Brand) private readonly repository: Repository<Brand>) {}

    public async findById(id: string): Promise<Brand | null> {
        return await this.repository.findOne({ where: { id } });
    }

    public async save(brand: Partial<Brand>): Promise<Brand> {
        return await this.repository.save(brand);
    }

    public async update(id: string, brand: Partial<Brand>): Promise<void> {
        await this.repository.update({ id }, brand);
    }

    public async delete(id: string): Promise<void> {
        await this.repository.delete(id);
    }

    public async find(filter: FindBrandsFilter): Promise<Paginated<Category>> {
        const limit = Math.min(Math.max(filter.limit || 10, 1), 100);
        const offset = Math.max(filter.offset || 0, 0);

        const query = this.repository.createQueryBuilder('brand');

        if (filter.q) {
            query.andWhere(
                new Brackets((qb) => {
                    qb.where('brand.name LIKE :q', { q: `%${filter.q?.trim()}%` }).orWhere('brand.slug ILIKE :q', {
                        q: `%${filter.q?.trim()}%`,
                    });
                }),
            );
        }

        query.orderBy('brand.name', 'ASC').skip(offset).take(limit);

        const [items, total] = await query.getManyAndCount();

        return { items, total, limit, offset };
    }
}
