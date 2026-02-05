import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString, Min } from 'class-validator';

export class FindBrandDto {
    @ApiPropertyOptional({ type: String, example: 'Grandorf' })
    @IsOptional()
    @IsString()
    q?: string;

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
