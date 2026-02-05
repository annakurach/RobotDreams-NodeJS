import { InjectRepository } from '@nestjs/typeorm';
import { Category } from '../entities/category.entity';
import { Brackets, Repository } from 'typeorm';
import { FindCategoriesFilter } from '../interfaces/find-categories-filter.interface';
import { Paginated } from '../interfaces/paginated.interface';
import { Injectable } from '@nestjs/common';

@Injectable()
export class CategoryRepository {
    constructor(@InjectRepository(Category) private readonly repository: Repository<Category>) {}

    public async findById(id: string): Promise<Category | null> {
        return await this.repository.findOne({ where: { id }, relations: ['parent', 'children'] });
    }

    public async save(category: Partial<Category>): Promise<Category> {
        return await this.repository.save(category);
    }

    public async update(id: string, category: Partial<Category>): Promise<void> {
        await this.repository.update({ id }, category);
    }

    public async delete(id: string): Promise<void> {
        await this.repository.delete(id);
    }

    public async find(filter: FindCategoriesFilter): Promise<Paginated<Category>> {
        const limit = Math.min(Math.max(filter.limit || 10, 1), 100);
        const offset = Math.max(filter.offset || 0, 0);

        const query = this.repository
            .createQueryBuilder('category')
            .leftJoinAndSelect('category.parent', 'parent')
            .leftJoinAndSelect('category.children', 'children');

        if (filter.q) {
            query.andWhere(
                new Brackets((qb) => {
                    qb.where('category.name LIKE :q', { q: `%${filter.q?.trim()}%` }).orWhere(
                        'category.slug ILIKE :q',
                        { q: `%${filter.q?.trim()}%` },
                    );
                }),
            );
        }

        if (filter.parentId) {
            query.andWhere('category.parentId = :parentId', { parentId: filter.parentId });
        }

        query.orderBy('category.name', 'ASC').skip(offset).take(limit);

        const [items, total] = await query.getManyAndCount();

        return { items, total, limit, offset };
    }
}
