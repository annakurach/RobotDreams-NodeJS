import { CategoryRepository } from '../repositories/category.repository';
import { Injectable } from '@nestjs/common';
import { Category } from '../entities/category.entity';
import { FindCategoriesFilter } from '../interfaces/find-categories-filter.interface';
import { Paginated } from '../interfaces/paginated.interface';

@Injectable()
export class CategoryService {
    constructor(private readonly repository: CategoryRepository) {}

    public async create(category: Partial<Category>): Promise<Category> {
        return await this.repository.save(category);
    }

    public async find(filter: FindCategoriesFilter): Promise<Paginated<Category>> {
        return await this.repository.find(filter);
    }

    public async findById(id: string): Promise<Category> {
        const category: Category | null = await this.repository.findById(id);

        if (!category) {
            throw new Error('Category not found');
        }

        return category;
    }

    public async update(id: string, category: Partial<Category>): Promise<Category> {
        const existingCategory: Category | null = await this.repository.findById(id);

        if (!existingCategory) {
            throw new Error('Category not found');
        }

        if (category.parentId === id) {
            throw new Error('Cannot set parent category to itself');
        }

        await this.repository.update(id, category);

        return this.findById(id);
    }

    public async delete(id: string): Promise<void> {
        const existing = await this.findById(id);

        if (!existing) {
            throw new Error('Category not found');
        }

        await this.repository.delete(id);
    }
}
