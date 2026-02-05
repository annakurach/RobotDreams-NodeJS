import { Paginated } from '../interfaces/paginated.interface';
import { PaginatedResponseDto } from '../../../core/app/dto/response/paginated-response.dto';
import { CreateProductImageDto } from '../dto/request/product-image/create-product-image.dto';
import { ProductImage } from '../entities/product-image.entity';
import { FindProductImageDto } from '../dto/request/product-image/find-product-image.dto';
import { FindProductImageFilter } from '../interfaces/find-product-image-filter.interface';
import { UpdateProductImageDto } from '../dto/request/product-image/update-product-image-dto';
import { ProductImageResponseDto } from '../dto/response/product-image-response.dto';

export class ProductImageMapper {
    public mapForCreating(dto: CreateProductImageDto): Partial<ProductImage> {
        return <Partial<ProductImage>>{
            sort: dto.sort ?? 0,
            url: dto.url,
        };
    }

    public mapForUpdating(dto: UpdateProductImageDto): Partial<ProductImage> {
        return <Partial<ProductImage>>{
            sort: dto.sort,
            url: dto.url,
        };
    }

    public mapForFiltering(dto: FindProductImageDto): FindProductImageFilter {
        return <FindProductImageFilter>{
            limit: dto.limit,
            offset: dto.offset,
        };
    }

    public mapForResponse(productImage: ProductImage): ProductImageResponseDto {
        return <ProductImageResponseDto>{
            id: productImage.id,
            product: productImage.product,
            sort: productImage.sort,
            url: productImage.url,
        };
    }

    public mapCollectionForResponse(
        productImages: Paginated<ProductImage>,
    ): PaginatedResponseDto<ProductImageResponseDto> {
        const items: ProductImageResponseDto[] = productImages.items.map(
            (productImage: ProductImage): ProductImageResponseDto => this.mapForResponse(productImage),
        );

        return <PaginatedResponseDto<ProductImageResponseDto>>{
            items,
            total: productImages.total,
            limit: productImages.limit,
            offset: productImages.offset,
        };
    }
}
