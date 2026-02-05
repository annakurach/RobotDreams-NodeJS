import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiParam } from '@nestjs/swagger';
import { BrandService } from '../services/brand.service';
import { BrandMapper } from '../mappers/brand.mapper';
import { CreateBrandDto } from '../dto/request/brand/create-brand.dto';
import { BrandResponseDto } from '../dto/response/brand-response.dto';
import { Brand } from '../entities/brand.entity';
import { FindBrandDto } from '../dto/request/brand/find-brand.dto';
import { FindBrandsFilter } from '../interfaces/find-brands-filter.interface';
import { Paginated } from '../interfaces/paginated.interface';
import { UpdateBrandDto } from '../dto/request/brand/update-brand.dto';
import { PaginatedResponseDto } from '../../../core/app/dto/response/paginated-response.dto';
import { ApiPaginatedResponse } from '../../../core/swagger/api-paginated-response';

@Controller({
    version: '1',
    path: '/brands',
})
export class BrandController {
    constructor(
        private readonly service: BrandService,
        private readonly mapper: BrandMapper,
    ) {}

    @ApiOkResponse({ type: BrandResponseDto })
    @ApiOperation({
        summary: 'Create new brand',
        description: 'Creating new brand.',
    })
    @Post()
    @HttpCode(HttpStatus.CREATED)
    public async create(@Body() dto: CreateBrandDto): Promise<BrandResponseDto> {
        const data: Partial<Brand> = this.mapper.mapForCreating(dto);
        const brand: Brand = await this.service.create(data);

        return this.mapper.mapForResponse(brand);
    }

    @ApiOkResponse({ type: BrandResponseDto })
    @ApiOperation({
        summary: 'Get brand by id',
        description: 'Getting brand by id.',
    })
    @ApiParam({ name: 'id', type: String, required: true, description: 'Brand id' })
    @Get(':id')
    @HttpCode(HttpStatus.OK)
    public async findById(@Param('id') id: string): Promise<BrandResponseDto> {
        const category: Brand = await this.service.findById(id);

        return this.mapper.mapForResponse(category);
    }

    @ApiPaginatedResponse(BrandResponseDto)
    @ApiOperation({
        summary: 'Get list of brands',
        description: 'Getting brands list.',
    })
    @Get()
    @HttpCode(HttpStatus.OK)
    public async list(@Query() dto: FindBrandDto): Promise<PaginatedResponseDto<BrandResponseDto>> {
        const filter: FindBrandsFilter = this.mapper.mapForFiltering(dto);
        const categories: Paginated<Brand> = await this.service.find(filter);

        return this.mapper.mapCollectionForResponse(categories);
    }

    @ApiOkResponse({ type: BrandResponseDto })
    @ApiOperation({
        summary: 'Update brand by id',
        description: 'Updating brand by id.',
    })
    @ApiParam({ name: 'id', type: String, required: true, description: 'Brand id' })
    @Patch(':id')
    @HttpCode(HttpStatus.OK)
    public async update(@Param('id') id: string, @Body() dto: UpdateBrandDto): Promise<BrandResponseDto> {
        const data: Partial<Brand> = this.mapper.mapForUpdating(dto);
        const category = await this.service.update(id, data);

        return this.mapper.mapForResponse(category);
    }

    @ApiOperation({
        summary: 'Delete brand by id',
        description: 'Deleting brand by id.',
    })
    @ApiParam({ name: 'id', type: String, required: true, description: 'Brand id' })
    @HttpCode(HttpStatus.NO_CONTENT)
    @Delete(':id')
    public async delete(@Param('id') id: string): Promise<void> {
        await this.service.delete(id);
    }
}
