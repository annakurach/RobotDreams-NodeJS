import { Injectable } from '@nestjs/common';
import { ProductImageRepository } from '../repositories/product-image.repository';
import { ProductImage } from '../entities/product-image.entity';
import { FindProductImageFilter } from '../interfaces/find-product-image-filter.interface';
import { Paginated } from '../interfaces/paginated.interface';

@Injectable()
export class ProductImageService {
    constructor(private readonly repository: ProductImageRepository) {}

    public async create(productImage: Partial<ProductImage>): Promise<ProductImage> {
        return this.repository.save(productImage);
    }

    public async delete(id: string, productId: string): Promise<void> {
        const existing = await this.repository.findById(id);

        if (!existing || existing.productId !== productId) {
            throw new Error('Product image not found');
        }

        return this.repository.delete(id);
    }

    public async findById(id: string, productId: string): Promise<ProductImage> {
        const existing: ProductImage | null = await this.repository.findById(id);

        if (!existing || existing.productId !== productId) {
            throw new Error(`Product image not found`);
        }

        return existing;
    }

    public async find(filter: FindProductImageFilter): Promise<Paginated<ProductImage>> {
        return this.repository.find(filter);
    }

    public async update(id: string, productImage: Partial<ProductImage>): Promise<ProductImage> {
        const existing = await this.repository.findById(id);

        if (!existing || productImage.productId !== existing.productId) {
            throw new Error('Product image not found');
        }

        await this.repository.update(id, productImage);

        return await this.findById(id, productImage.productId);
    }
}
