import { IsBoolean, IsInt, IsOptional, IsString, Min } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class FindProductVariantDto {
    @ApiPropertyOptional({ type: String, example: 'SKU_123' })
    @IsOptional()
    @IsString()
    sku?: string;

    @ApiPropertyOptional({ type: Boolean, example: true })
    @IsOptional()
    @IsBoolean()
    isActive?: boolean;

    @ApiPropertyOptional({ type: Number, example: 3 })
    @IsOptional()
    @IsInt()
    @Min(0)
    offset?: number;

    @ApiPropertyOptional({ type: Number, example: 3 })
    @IsOptional()
    @IsInt()
    @Min(1)
    limit?: number;
}
