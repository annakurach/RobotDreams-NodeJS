import { CreateCategoryDto } from '../dto/request/category/create-category.dto';
import { Category } from '../entities/category.entity';
import { UpdateCategoryDto } from '../dto/request/category/update-category.dto';
import { CategoryResponseDto } from '../dto/response/category-response.dto';
import { FindCategoriesFilter } from '../interfaces/find-categories-filter.interface';
import { FindCategoryDto } from '../dto/request/category/find-category.dto';
import { Paginated } from '../interfaces/paginated.interface';
import { PaginatedResponseDto } from '../../../core/app/dto/response/paginated-response.dto';

export class CategoryMapper {
    public mapForCreating(dto: CreateCategoryDto): Partial<Category> {
        return <Partial<Category>>{
            name: dto.name,
            slug: dto.slug,
            parentId: dto.parentId,
        };
    }

    public mapForUpdating(dto: UpdateCategoryDto): Partial<Category> {
        return <Partial<Category>>{
            name: dto.name,
            slug: dto.slug,
            parentId: dto.parentId,
        };
    }

    public mapForFiltering(dto: FindCategoryDto): FindCategoriesFilter {
        return <FindCategoriesFilter>{
            q: dto.q,
            parentId: dto.parentId,
            limit: dto.limit,
            offset: dto.offset,
        };
    }

    public mapForResponse(category: Category): CategoryResponseDto {
        return <CategoryResponseDto>{
            id: category.id,
            name: category.name,
            slug: category.slug,
            parent: category.parent,
            children: category.children,
        };
    }

    public mapCollectionForResponse(categories: Paginated<Category>): PaginatedResponseDto<CategoryResponseDto> {
        const items: CategoryResponseDto[] = categories.items.map(
            (category: Category): CategoryResponseDto => this.mapForResponse(category),
        );

        return <PaginatedResponseDto<CategoryResponseDto>>{
            items,
            total: categories.total,
            limit: categories.limit,
            offset: categories.offset,
        };
    }
}
