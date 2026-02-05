import { ApiProperty } from '@nestjs/swagger';

export class ProductVariantResponseDto {
    @ApiProperty({ type: String, example: '123e4567-e89b-12d3-a456-426655440000' })
    id: string;

    @ApiProperty({ type: String, example: '100.0' })
    price: string;

    @ApiProperty({ type: String, example: 'SKU_123' })
    sku: string;

    @ApiProperty({ type: Boolean, example: true })
    isActive: boolean;

    // @ApiProperty({ type: String, example: '123e4567-e89b-12d3-a456-426655440000' })
    // productId: string;

    @ApiProperty({ type: Object, example: { color: 'red' } })
    attributes?: Record<string, any>;
}
