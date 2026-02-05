import {
    Body,
    Controller,
    Delete,
    Get,
    HttpCode,
    HttpStatus,
    NotFoundException,
    Param,
    Patch,
    Post,
    Query,
} from '@nestjs/common';
import { ProductService } from '../services/product.service';
import { ProductMapper } from '../mappers/product.mapper';
import { Product } from '../entities/product.entity';
import { ProductResponseDto } from '../dto/response/product-response.dto';
import { ApiOkResponse, ApiOperation, ApiParam } from '@nestjs/swagger';
import { Paginated } from '../interfaces/paginated.interface';
import { PaginatedResponseDto } from '../../../core/app/dto/response/paginated-response.dto';
import { FindProductDto } from '../dto/request/product/find-product.dto';
import { CreateProductDto } from '../dto/request/product/create-product.dto';
import { ApiPaginatedResponse } from '../../../core/swagger/api-paginated-response';

@Controller({
    version: '1',
    path: '/products',
})
export class ProductController {
    constructor(
        private readonly service: ProductService,
        private readonly mapper: ProductMapper,
    ) {}

    @ApiOkResponse({ type: ProductResponseDto })
    @ApiOperation({
        summary: 'Create new product',
        description: 'Creating new product.',
    })
    @Post()
    @HttpCode(HttpStatus.CREATED)
    public async create(@Body() dto: CreateProductDto): Promise<ProductResponseDto> {
        const data: Partial<Product> = this.mapper.mapForCreating(dto);
        const product: Product = await this.service.create(data);

        return this.mapper.mapForResponse(product);
    }

    @ApiOkResponse({ type: ProductResponseDto })
    @ApiOperation({
        summary: 'Get product by id',
        description: 'Getting product by id.',
    })
    @ApiParam({ name: 'id', type: String, required: true, description: 'Product id' })
    @Get(':id')
    @HttpCode(HttpStatus.OK)
    public async findById(@Param('id') id: string): Promise<ProductResponseDto> {
        try {
            const product: Product = await this.service.findById(id);

            return this.mapper.mapForResponse(product);
        } catch (error) {
            if (error instanceof Error) {
                throw new NotFoundException(error.message);
            }
            throw error;
        }
    }

    @ApiPaginatedResponse(ProductResponseDto)
    @ApiOperation({
        summary: 'Get list of products',
        description: 'Getting products list.',
    })
    @Get()
    @HttpCode(HttpStatus.OK)
    public async find(@Query() dto: FindProductDto): Promise<PaginatedResponseDto<ProductResponseDto>> {
        const filter = this.mapper.mapForFiltering(dto);
        const products: Paginated<Product> = await this.service.find(filter);

        return this.mapper.mapCollectionForResponse(products);
    }

    @ApiOkResponse({ type: ProductResponseDto })
    @ApiOperation({
        summary: 'Update product by id',
        description: 'Updating product by id.',
    })
    @ApiParam({ name: 'id', type: String, required: true, description: 'Product id' })
    @Patch(':id')
    @HttpCode(HttpStatus.OK)
    public async update(@Param('id') id: string, dto: CreateProductDto): Promise<ProductResponseDto> {
        try {
            const data: Partial<Product> = this.mapper.mapForUpdating(dto);
            const product: Product = await this.service.update(id, data);

            return this.mapper.mapForResponse(product);
        } catch (error) {
            if (error instanceof Error) {
                throw new NotFoundException(error.message);
            }
            throw error;
        }
    }

    @ApiOperation({
        summary: 'Delete product by id',
        description: 'Deleting product by id.',
    })
    @ApiParam({ name: 'id', type: String, required: true, description: 'Product id' })
    @HttpCode(HttpStatus.NO_CONTENT)
    @Delete()
    public async delete(@Param('id') id: string): Promise<void> {
        try {
            await this.service.delete(id);
        } catch (error) {
            if (error instanceof Error) {
                throw new NotFoundException(error.message);
            }
            throw error;
        }
    }
}
