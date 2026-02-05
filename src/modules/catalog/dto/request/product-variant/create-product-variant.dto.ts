import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsObject, IsOptional, IsString, Length, Matches } from 'class-validator';

export class CreateProductVariantDto {
    @ApiProperty({ type: String, example: '100.0' })
    @IsString()
    @Matches(/^\d+(\.\d{1,2})?$/)
    price: string;

    @ApiProperty({ type: String, example: 'SKU_123' })
    @IsString()
    @Length(2, 64)
    @Matches(/^[A-Z0-9_-]+$/i)
    sku: string;

    @ApiPropertyOptional({ type: Object, example: { color: 'red' } })
    @IsOptional()
    @IsObject()
    attributes?: Record<string, any>;

    @ApiPropertyOptional({ type: Boolean, example: true })
    @IsOptional()
    @IsBoolean()
    isActive?: boolean;
}
