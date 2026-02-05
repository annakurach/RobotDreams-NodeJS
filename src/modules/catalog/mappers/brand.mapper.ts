import { CreateBrandDto } from '../dto/request/brand/create-brand.dto';
import { Brand } from '../entities/brand.entity';
import { UpdateBrandDto } from '../dto/request/brand/update-brand.dto';
import { FindBrandDto } from '../dto/request/brand/find-brand.dto';
import { FindBrandsFilter } from '../interfaces/find-brands-filter.interface';
import { BrandResponseDto } from '../dto/response/brand-response.dto';
import { PaginatedResponseDto } from '../../../core/app/dto/response/paginated-response.dto';
import { Paginated } from '../interfaces/paginated.interface';

export class BrandMapper {
    public mapForCreating(dto: CreateBrandDto): Partial<Brand> {
        return <Partial<Brand>>{
            name: dto.name,
            slug: dto.slug,
            description: dto.description,
            logoUrl: dto.logoUrl,
        };
    }

    public mapForUpdating(dto: UpdateBrandDto): Partial<Brand> {
        return <Partial<Brand>>{
            name: dto.name,
            slug: dto.slug,
            description: dto.description,
            logoUrl: dto.logoUrl,
        };
    }

    public mapForFiltering(dto: FindBrandDto): FindBrandsFilter {
        return <FindBrandsFilter>{
            q: dto.q,
            limit: dto.limit,
            offset: dto.offset,
        };
    }

    public mapForResponse(brand: Brand): BrandResponseDto {
        return <BrandResponseDto>{
            id: brand.id,
            name: brand.name,
            slug: brand.slug,
            description: brand.description,
            logoUrl: brand.logoUrl,
        };
    }

    public mapCollectionForResponse(brands: Paginated<Brand>): PaginatedResponseDto<BrandResponseDto> {
        const items: BrandResponseDto[] = brands.items.map(
            (brand: Brand): BrandResponseDto => this.mapForResponse(brand),
        );

        return <PaginatedResponseDto<BrandResponseDto>>{
            items,
            total: brands.total,
            limit: brands.limit,
            offset: brands.offset,
        };
    }
}
