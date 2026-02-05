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
import { ProductImageService } from '../services/product-image.service';
import { ProductImageMapper } from '../mappers/product-image.mapper';
import { CreateProductImageDto } from '../dto/request/product-image/create-product-image.dto';
import { ProductImage } from '../entities/product-image.entity';
import { Paginated } from '../interfaces/paginated.interface';
import { ApiOkResponse, ApiOperation, ApiParam } from '@nestjs/swagger';
import { ProductImageResponseDto } from '../dto/response/product-image-response.dto';
import { FindProductImageDto } from '../dto/request/product-image/find-product-image.dto';
import { FindProductImageFilter } from '../interfaces/find-product-image-filter.interface';
import { PaginatedResponseDto } from '../../../core/app/dto/response/paginated-response.dto';
import { ApiPaginatedResponse } from '../../../core/swagger/api-paginated-response';

@Controller({
    version: '1',
    path: '/products/:productId/images',
})
export class ProductImageController {
    constructor(
        private readonly service: ProductImageService,
        private readonly mapper: ProductImageMapper,
    ) {}

    @ApiOkResponse({ type: ProductImageResponseDto })
    @ApiOperation({
        summary: 'Create new product image',
        description: 'Creating new product image.',
    })
    @Post()
    @HttpCode(HttpStatus.CREATED)
    public async create(
        @Param('productId') productId: string,
        @Body() dto: CreateProductImageDto,
    ): Promise<ProductImageResponseDto> {
        const data: Partial<ProductImage> = this.mapper.mapForCreating(dto);
        const productImage: ProductImage = await this.service.create({ ...data, productId });

        return this.mapper.mapForResponse(productImage);
    }

    @ApiOkResponse({ type: ProductImageResponseDto })
    @ApiOperation({
        summary: 'Get product image by id',
        description: 'Getting product image by id',
    })
    @ApiParam({ name: 'id', type: String, required: true, description: 'Product image id' })
    @Get(':id')
    @HttpCode(HttpStatus.OK)
    public async findById(
        @Param('productId') productId: string,
        @Param(':id') id: string,
    ): Promise<ProductImageResponseDto> {
        try {
            const productImage: ProductImage = await this.service.findById(id, productId);

            return this.mapper.mapForResponse(productImage);
        } catch (error) {
            if (error instanceof Error) {
                throw new NotFoundException(error.message);
            }

            throw error;
        }
    }

    @ApiPaginatedResponse(ProductImageResponseDto)
    @ApiOperation({
        summary: 'Get list of product images',
        description: 'Getting product images list.',
    })
    @Get()
    @HttpCode(HttpStatus.OK)
    public async find(
        @Param('productId') productId: string,
        @Query() dto: FindProductImageDto,
    ): Promise<PaginatedResponseDto<ProductImageResponseDto>> {
        const filter: FindProductImageFilter = this.mapper.mapForFiltering(dto);
        const productImages: Paginated<ProductImage> = await this.service.find({ ...filter, productId });

        return this.mapper.mapCollectionForResponse(productImages);
    }

    @ApiOkResponse({ type: ProductImageResponseDto })
    @ApiOperation({
        summary: 'Update product image by id',
        description: 'Updating product image by id.',
    })
    @ApiParam({ name: 'id', type: String, required: true, description: 'Product image id' })
    @Patch(':id')
    @HttpCode(HttpStatus.OK)
    public async update(
        @Param('productId') productId: string,
        @Param('id') id: string,
        @Body() dto: CreateProductImageDto,
    ): Promise<ProductImageResponseDto> {
        const data: Partial<ProductImage> = this.mapper.mapForUpdating(dto);
        const productImage: ProductImage = await this.service.update(id, { ...data, productId });

        return this.mapper.mapForResponse(productImage);
    }

    @ApiOperation({
        summary: 'Delete product image by id',
        description: 'Deleting product image by id.',
    })
    @ApiParam({ name: 'id', type: String, required: true, description: 'Product image id' })
    @HttpCode(HttpStatus.NO_CONTENT)
    @Delete(':id')
    public async delete(@Param('productId') productId: string, @Param('id') id: string): Promise<void> {
        try {
            await this.service.delete(id, productId);
        } catch (error) {
            if (error instanceof Error) {
                throw new NotFoundException(error.message);
            }

            throw error;
        }
    }
}
