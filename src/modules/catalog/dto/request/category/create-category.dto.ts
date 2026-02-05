import { IsOptional, IsString, IsUUID, Length, Matches } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCategoryDto {
    @ApiProperty({ type: String, example: 'Cat' })
    @IsString()
    @Length(3, 100)
    name: string;

    @ApiProperty({ type: String, example: 'cat' })
    @IsString()
    @Length(3, 100)
    @Matches(/^[a-z0-9-]+(?:-[a-z0-9]+)*$/)
    slug: string;

    @ApiPropertyOptional({ type: String, example: '123e4567-e89b-12d3-a456-426655440000' })
    @IsOptional()
    @IsUUID()
    parentId?: string;
}
