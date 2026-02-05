import { IsInt, IsOptional, IsString, IsUUID, Min } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class FindCategoryDto {
    @ApiPropertyOptional({ type: String, example: 'Cat' })
    @IsOptional()
    @IsString()
    q?: string;

    @ApiPropertyOptional({ type: String, example: '123e4567-e89b-12d3-a456-426655440000' })
    @IsOptional()
    @IsUUID()
    parentId?: string;

    @ApiPropertyOptional({ type: Number, example: 1 })
    @IsOptional()
    @IsInt()
    @Min(0)
    limit?: number;

    @ApiPropertyOptional({ type: Number, example: 3 })
    @IsOptional()
    @IsInt()
    @Min(1)
    offset?: number;
}
