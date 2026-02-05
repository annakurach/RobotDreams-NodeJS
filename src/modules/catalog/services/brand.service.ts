import { Injectable } from '@nestjs/common';
import { BrandRepository } from '../repositories/brand.repository';
import { Paginated } from '../interfaces/paginated.interface';
import { Brand } from '../entities/brand.entity';
import { FindBrandsFilter } from '../interfaces/find-brands-filter.interface';

@Injectable()
export class BrandService {
    constructor(private readonly repository: BrandRepository) {}

    public async create(brand: Partial<Brand>): Promise<Brand> {
        return await this.repository.save(brand);
    }

    public async find(filter: FindBrandsFilter): Promise<Paginated<Brand>> {
        return await this.repository.find(filter);
    }

    public async findById(id: string): Promise<Brand> {
        const existing: Brand | null = await this.repository.findById(id);

        if (!existing) {
            throw new Error('Brand not found');
        }

        return existing;
    }

    public async update(id: string, category: Partial<Brand>): Promise<Brand> {
        const existing: Brand | null = await this.repository.findById(id);

        if (!existing) {
            throw new Error('Brand not found');
        }

        await this.repository.update(id, category);

        return this.findById(id);
    }

    public async delete(id: string): Promise<void> {
        const existing = await this.findById(id);

        if (!existing) {
            throw new Error('Brand not found');
        }

        await this.repository.delete(id);
    }
}
