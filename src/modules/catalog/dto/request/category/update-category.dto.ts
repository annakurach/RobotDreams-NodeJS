import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsUUID, Length, Matches } from 'class-validator';

export class UpdateCategoryDto {
    @ApiPropertyOptional({ type: String, example: 'Cat' })
    @IsOptional()
    @IsString()
    @Length(3, 100)
    name?: string;

    @ApiPropertyOptional({ type: String, example: 'cat' })
    @IsOptional()
    @IsString()
    @Length(3, 100)
    @Matches(/^[a-z0-9-]+(?:-[a-z0-9]+)*$/)
    slug?: string;

    @ApiPropertyOptional({ type: String, example: '123e4567-e89b-12d3-a456-426655440000' })
    @IsOptional()
    @IsUUID()
    parentId?: string;
}
