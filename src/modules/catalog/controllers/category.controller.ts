import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Query } from '@nestjs/common';
import { CategoryService } from '../services/category.service';
import { CreateCategoryDto } from '../dto/request/category/create-category.dto';
import { CategoryMapper } from '../mappers/category.mapper';
import { ApiOkResponse, ApiOperation, ApiParam } from '@nestjs/swagger';
import { Category } from '../entities/category.entity';
import { Paginated } from '../interfaces/paginated.interface';
import { FindCategoryDto } from '../dto/request/category/find-category.dto';
import { FindCategoriesFilter } from '../interfaces/find-categories-filter.interface';
import { CategoryResponseDto } from '../dto/response/category-response.dto';
import { UpdateCategoryDto } from '../dto/request/category/update-category.dto';
import { PaginatedResponseDto } from '../../../core/app/dto/response/paginated-response.dto';
import { ApiPaginatedResponse } from '../../../core/swagger/api-paginated-response';

@Controller({
    version: '1',
    path: '/categories',
})
export class CategoryController {
    constructor(
        private readonly service: CategoryService,
        private readonly mapper: CategoryMapper,
    ) {}

    @ApiOkResponse({ type: CategoryService })
    @ApiOperation({
        summary: 'Create new category',
        description: 'Creating new category.',
    })
    @Post()
    @HttpCode(HttpStatus.CREATED)
    public async create(@Body() dto: CreateCategoryDto): Promise<CategoryResponseDto> {
        const data: Partial<Category> = this.mapper.mapForCreating(dto);
        const category: Category = await this.service.create(data);

        return this.mapper.mapForResponse(category);
    }

    @ApiOkResponse({ type: CategoryResponseDto })
    @ApiOperation({
        summary: 'Get category by id',
        description: 'Getting category by id.',
    })
    @ApiParam({ name: 'id', type: String, required: true, description: 'Category id' })
    @Get(':id')
    @HttpCode(HttpStatus.OK)
    public async findById(@Param('id') id: string): Promise<CategoryResponseDto> {
        const category: Category = await this.service.findById(id);

        return this.mapper.mapForResponse(category);
    }

    @ApiPaginatedResponse(CategoryResponseDto)
    @ApiOperation({
        summary: 'Get list of categories',
        description: 'Getting categories list.',
    })
    @Get()
    @HttpCode(HttpStatus.OK)
    public async list(@Query() dto: FindCategoryDto): Promise<PaginatedResponseDto<CategoryResponseDto>> {
        const filter: FindCategoriesFilter = this.mapper.mapForFiltering(dto);
        const categories: Paginated<Category> = await this.service.find(filter);

        return this.mapper.mapCollectionForResponse(categories);
    }

    @ApiOkResponse({ type: CategoryResponseDto })
    @ApiOperation({
        summary: 'Update category by id',
        description: 'Updating category by id.',
    })
    @ApiParam({ name: 'id', type: String, required: true, description: 'Category id' })
    @Patch(':id')
    @HttpCode(HttpStatus.OK)
    public async update(@Param('id') id: string, @Body() dto: UpdateCategoryDto): Promise<CategoryResponseDto> {
        const data: Partial<Category> = this.mapper.mapForUpdating(dto);
        const category = await this.service.update(id, data);

        return this.mapper.mapForResponse(category);
    }

    @ApiOperation({
        summary: 'Delete category by id',
        description: 'Deleting category by id.',
    })
    @ApiParam({ name: 'id', type: String, required: true, description: 'Category id' })
    @HttpCode(HttpStatus.NO_CONTENT)
    @Delete(':id')
    public async delete(@Param('id') id: string): Promise<void> {
        await this.service.delete(id);
    }
}
