import { Injectable } from '@nestjs/common';
import { ProductVariantRepository } from '../repositories/product-variant.repository';
import { ProductVariant } from '../entities/product-variant.entity';
import { FindProductVariantFilter } from '../interfaces/find-product-variant-filter.interface';
import { Paginated } from '../interfaces/paginated.interface';

@Injectable()
export class ProductVariantService {
    constructor(private readonly repository: ProductVariantRepository) {}

    public async create(productVariant: Partial<ProductVariant>): Promise<ProductVariant> {
        return await this.repository.save(productVariant);
    }

    public async update(id: string, productVariant: Partial<ProductVariant>): Promise<ProductVariant> {
        const existing: ProductVariant | null = await this.repository.findById(id);

        if (!existing || productVariant.productId !== existing.productId) {
            throw new Error('Product variant not found');
        }

        await this.repository.update(id, productVariant);

        return this.findById(id, productVariant.productId);
    }

    public async delete(id: string, productId: string): Promise<void> {
        const existing: ProductVariant | null = await this.repository.findById(id);

        if (!existing || existing.productId !== productId) {
            throw new Error('Product variant not found');
        }

        await this.repository.delete(id);
    }

    public async findById(id: string, productId: string): Promise<ProductVariant> {
        const existing = await this.repository.findById(id);

        if (!existing || existing.productId !== productId) {
            throw new Error('Product variant not found');
        }

        return existing;
    }

    public async find(filter: FindProductVariantFilter): Promise<Paginated<ProductVariant>> {
        return await this.repository.find(filter);
    }
}
