import { ProductStatus } from '../../../enums/product-status.entity';
import { IsEnum, IsOptional, IsString, IsUUID } from 'class-validator';
import { PetType } from '../../../enums/pet-type.enum';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateProductDto {
    @ApiPropertyOptional({ type: String, example: 'Dog Food' })
    @IsOptional()
    @IsString()
    name?: string;

    @ApiPropertyOptional({ type: String, example: 'Dog Food description' })
    @IsOptional()
    @IsString()
    description?: string;

    @ApiPropertyOptional({ enum: ProductStatus, example: ProductStatus.ACTIVE })
    @IsOptional()
    @IsEnum(ProductStatus)
    status?: ProductStatus;

    @ApiPropertyOptional({ type: String, example: '123e4567-e89b-12d3-a456-426655440000' })
    @IsOptional()
    @IsUUID()
    categoryId?: string;

    @ApiPropertyOptional({ type: String, example: '123e4567-e89b-12d3-a456-426655440000' })
    @IsOptional()
    @IsUUID()
    brandId?: string;

    @ApiPropertyOptional({ enum: PetType, example: PetType.DOG })
    @IsOptional()
    @IsEnum(PetType)
    petType?: string;
}
