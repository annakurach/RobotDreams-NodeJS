import { ProductRepository } from '../repositories/product.repository';
import { Injectable } from '@nestjs/common';
import { Product } from '../entities/product.entity';
import { Paginated } from '../interfaces/paginated.interface';
import { FindProductFilter } from '../interfaces/find-product-filter.interface';

@Injectable()
export class ProductService {
    constructor(private readonly repository: ProductRepository) {}

    public async create(product: Partial<Product>): Promise<Product> {
        return await this.repository.save(product);
    }

    public async findById(id: string): Promise<Product> {
        const existing: Product | null = await this.repository.findById(id);

        if (!existing) {
            throw new Error('Product not found');
        }

        return existing;
    }

    public async update(id: string, product: Partial<Product>): Promise<Product> {
        const existing: Product | null = await this.repository.findById(id);

        if (!existing) {
            throw new Error('Product not found');
        }

        await this.repository.update(id, product);

        return this.findById(id);
    }

    public async delete(id: string): Promise<void> {
        const existing: Product | null = await this.repository.findById(id);

        if (!existing) {
            throw new Error('Product not found');
        }

        await this.repository.delete(id);
    }

    public async find(filter: FindProductFilter): Promise<Paginated<Product>> {
        return await this.repository.find(filter);
    }
}
