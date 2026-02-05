import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString, Min } from 'class-validator';

export class UpdateProductImageDto {
    @ApiPropertyOptional()
    @IsOptional()
    @IsInt()
    @Min(0)
    sort?: number;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    url?: string;
}
