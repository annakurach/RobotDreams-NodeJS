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
import { ProductVariantService } from '../services/product-variant.service';
import { ProductVariantMapper } from '../mappers/product-variant.mapper';
import { CreateProductVariantDto } from '../dto/request/product-variant/create-product-variant.dto';
import { ProductVariantResponseDto } from '../dto/response/product-variant-response.dto';
import { ProductVariant } from '../entities/product-variant.entity';
import { UpdateProductVariantDto } from '../dto/request/product-variant/update-product-variant.dto';
import { FindProductVariantDto } from '../dto/request/product-variant/find-product-variant.dto';
import { PaginatedResponseDto } from '../../../core/app/dto/response/paginated-response.dto';
import { Paginated } from '../interfaces/paginated.interface';
import { FindProductVariantFilter } from '../interfaces/find-product-variant-filter.interface';
import { ApiOkResponse, ApiOperation, ApiParam } from '@nestjs/swagger';
import { ApiPaginatedResponse } from '../../../core/swagger/api-paginated-response';

@Controller({
    version: '1',
    path: '/products/:productId/variants',
})
export class ProductVariantController {
    constructor(
        private readonly service: ProductVariantService,
        private readonly mapper: ProductVariantMapper,
    ) {}

    @ApiOkResponse({ type: ProductVariantResponseDto })
    @ApiOperation({
        summary: 'Create new product variant',
        description: 'Creating new product variant.',
    })
    @Post()
    @HttpCode(HttpStatus.CREATED)
    public async create(
        @Param('productId') productId: string,
        @Body() dto: CreateProductVariantDto,
    ): Promise<ProductVariantResponseDto> {
        const data: Partial<ProductVariant> = this.mapper.mapForCreating(dto);
        const productVariant: ProductVariant = await this.service.create({ ...data, productId });

        return this.mapper.mapForResponse(productVariant);
    }

    @ApiOkResponse({ type: ProductVariantResponseDto })
    @ApiOperation({
        summary: 'Get product variant by id',
        description: 'Getting product variant by id.',
    })
    @ApiParam({ name: 'id', type: String, required: true, description: 'Product variant id' })
    @Get(':id')
    @HttpCode(HttpStatus.OK)
    public async findById(
        @Param('productId') productId: string,
        @Param('id') id: string,
    ): Promise<ProductVariantResponseDto> {
        try {
            const productVariant: ProductVariant = await this.service.findById(id, productId);

            return this.mapper.mapForResponse(productVariant);
        } catch (error) {
            if (error instanceof Error) {
                throw new NotFoundException(error.message);
            }
            throw error;
        }
    }

    @ApiPaginatedResponse(ProductVariantResponseDto)
    @ApiOperation({
        summary: 'Get list of product variants',
        description: 'Getting product variants list.',
    })
    @Get()
    @HttpCode(HttpStatus.OK)
    public async find(
        @Param('productId') productId: string,
        @Query() dto: FindProductVariantDto,
    ): Promise<PaginatedResponseDto<ProductVariantResponseDto>> {
        const filter: FindProductVariantFilter = this.mapper.mapForFiltering(dto);
        const productVariants: Paginated<ProductVariant> = await this.service.find({ ...filter, productId });

        return this.mapper.mapCollectionForResponse(productVariants);
    }

    @ApiOkResponse({ type: ProductVariantResponseDto })
    @ApiOperation({
        summary: 'Update product variant by id',
        description: 'Updating product variant by id.',
    })
    @ApiParam({ name: 'id', type: String, required: true, description: 'Product variant id' })
    @Patch(':id')
    @HttpCode(HttpStatus.OK)
    public async update(
        @Param('productId') productId: string,
        @Param('id') id: string,
        @Body() dto: UpdateProductVariantDto,
    ): Promise<ProductVariantResponseDto> {
        try {
            const data: Partial<ProductVariant> = this.mapper.mapForUpdating(dto);
            const productVariant: ProductVariant = await this.service.update(id, { ...data, productId });

            return this.mapper.mapForResponse(productVariant);
        } catch (error) {
            if (error instanceof Error) {
                throw new NotFoundException(error.message);
            }
            throw error;
        }
    }

    @ApiOperation({
        summary: 'Delete product variant by id',
        description: 'Deleting product variant by id.',
    })
    @ApiParam({ name: 'id', type: String, required: true, description: 'Product variant id' })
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
