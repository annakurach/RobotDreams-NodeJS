import { IsOptional, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { PetType } from '../../../enums/pet-type.enum';
import { ProductStatus } from '../../../enums/product-status.entity';

export class FindProductDto {
    @ApiPropertyOptional({ type: String, example: 'Dog Food' })
    @IsOptional()
    @IsString()
    q?: string;

    @ApiPropertyOptional({ type: Number, example: 10 })
    @IsOptional()
    limit?: number;

    @ApiPropertyOptional({ type: Number, example: 3 })
    @IsOptional()
    offset?: number;

    @ApiPropertyOptional({ type: String, example: '123e4567-e89b-12d3-a456-426655440000' })
    @IsOptional()
    categoryId?: string;

    @ApiPropertyOptional({ type: String, example: '123e4567-e89b-12d3-a456-426655440000' })
    @IsOptional()
    brandId?: string;

    @ApiPropertyOptional({ enum: PetType, example: PetType.DOG })
    @IsOptional()
    petType?: string;

    @ApiPropertyOptional({ enum: ProductStatus, example: ProductStatus.ACTIVE })
    @IsOptional()
    status?: string;
}
