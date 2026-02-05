import { CreateProductDto } from '../dto/request/product/create-product.dto';
import { Product } from '../entities/product.entity';
import { UpdateProductDto } from '../dto/request/product/update-product.dto';
import { FindProductDto } from '../dto/request/product/find-product.dto';
import { FindProductFilter } from '../interfaces/find-product-filter.interface';
import { ProductResponseDto } from '../dto/response/product-response.dto';
import { Paginated } from '../interfaces/paginated.interface';
import { PaginatedResponseDto } from '../../../core/app/dto/response/paginated-response.dto';
import { ProductStatus } from '../enums/product-status.entity';

export class ProductMapper {
    public mapForCreating(dto: CreateProductDto): Partial<Product> {
        return <Partial<Product>>{
            name: dto.name,
            description: dto.description,
            brandId: dto.brandId,
            categoryId: dto.categoryId,
            status: dto.status ?? ProductStatus.ACTIVE,
            petType: dto.petType,
        };
    }

    public mapForUpdating(dto: UpdateProductDto): Partial<Product> {
        return <Partial<Product>>{
            name: dto.name,
            description: dto.description,
            brandId: dto.brandId,
            categoryId: dto.categoryId,
            status: dto.status,
            petType: dto.petType,
        };
    }

    public mapForFiltering(dto: FindProductDto): FindProductFilter {
        return <FindProductFilter>{
            q: dto.q,
            limit: dto.limit,
            offset: dto.offset,
            brandId: dto.brandId,
            categoryId: dto.categoryId,
            status: dto.status,
            petType: dto.petType,
        };
    }

    public mapForResponse(product: Product): ProductResponseDto {
        return <ProductResponseDto>{
            id: product.id,
            name: product.name,
            description: product.description,
            brand: product.brand,
            category: product.category,
            status: product.status,
            petType: product.petType,
        };
    }

    public mapCollectionForResponse(products: Paginated<Product>): PaginatedResponseDto<ProductResponseDto> {
        const items: ProductResponseDto[] = products.items.map(
            (product: Product): ProductResponseDto => this.mapForResponse(product),
        );

        return <PaginatedResponseDto<ProductResponseDto>>{
            items,
            total: products.total,
            limit: products.limit,
            offset: products.offset,
        };
    }
}
