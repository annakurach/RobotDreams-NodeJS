import { CreateProductVariantDto } from '../dto/request/product-variant/create-product-variant.dto';
import { ProductVariant } from '../entities/product-variant.entity';
import { UpdateProductVariantDto } from '../dto/request/product-variant/update-product-variant.dto';
import { FindProductVariantDto } from '../dto/request/product-variant/find-product-variant.dto';
import { FindProductVariantFilter } from '../interfaces/find-product-variant-filter.interface';
import { ProductVariantResponseDto } from '../dto/response/product-variant-response.dto';
import { Paginated } from '../interfaces/paginated.interface';
import { PaginatedResponseDto } from '../../../core/app/dto/response/paginated-response.dto';

export class ProductVariantMapper {
    public mapForCreating(dto: CreateProductVariantDto): Partial<ProductVariant> {
        return <Partial<ProductVariant>>{
            price: dto.price,
            sku: dto.sku,
            attributes: dto.attributes,
            isActive: dto.isActive ?? true,
        };
    }

    public mapForUpdating(dto: UpdateProductVariantDto): Partial<ProductVariant> {
        return <Partial<ProductVariant>>{
            price: dto.price,
            sku: dto.sku,
            isActive: dto.isActive,
            attributes: dto.attributes,
        };
    }

    public mapForFiltering(dto: FindProductVariantDto): FindProductVariantFilter {
        return <FindProductVariantFilter>{
            sku: dto.sku,
            isActive: dto.isActive,
            limit: dto.limit,
            offset: dto.offset,
        };
    }

    public mapForResponse(productVariant: ProductVariant): ProductVariantResponseDto {
        return <ProductVariantResponseDto>{
            id: productVariant.id,
            price: productVariant.price,
            sku: productVariant.sku,
            isActive: productVariant.isActive,
            attributes: productVariant.attributes,
            product: productVariant.product,
        };
    }

    public mapCollectionForResponse(
        productVariants: Paginated<ProductVariant>,
    ): PaginatedResponseDto<ProductVariantResponseDto> {
        const items: ProductVariantResponseDto[] = productVariants.items.map(
            (productImage: ProductVariant): ProductVariantResponseDto => this.mapForResponse(productImage),
        );

        return <PaginatedResponseDto<ProductVariantResponseDto>>{
            items,
            total: productVariants.total,
            limit: productVariants.limit,
            offset: productVariants.offset,
        };
    }
}
