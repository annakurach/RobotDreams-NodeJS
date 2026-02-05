import { IsInt, IsOptional, Min } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class FindProductImageDto {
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
