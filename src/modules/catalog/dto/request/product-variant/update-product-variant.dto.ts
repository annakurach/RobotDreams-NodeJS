import { IsBoolean, IsObject, IsOptional, IsString, Length, Matches } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateProductVariantDto {
    @ApiPropertyOptional({ type: String, example: '100.0' })
    @IsOptional()
    @IsString()
    @Matches(/^\d+(\.\d{1,2})?$/)
    price?: number;

    @ApiPropertyOptional({ type: String, example: 'SKU_123' })
    @IsOptional()
    @IsString()
    @Length(2, 64)
    @Matches(/^[A-Z0-9_-]+$/i)
    sku?: string;

    @ApiPropertyOptional({ type: Object, example: { color: 'red' } })
    @IsOptional()
    @IsObject()
    attributes?: Record<string, any>;

    @ApiPropertyOptional({ type: Boolean, example: true })
    @IsOptional()
    @IsBoolean()
    isActive?: boolean;
}
