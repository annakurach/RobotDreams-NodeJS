import { PetType } from '../../../enums/pet-type.enum';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, IsUUID } from 'class-validator';
import { ProductStatus } from '../../../enums/product-status.entity';

export class CreateProductDto {
    @ApiProperty({ type: String, example: 'Dog Food' })
    @IsString()
    name: string;

    @ApiProperty({ type: String, example: '123e4567-e89b-12d3-a456-426655440000' })
    @IsUUID()
    brandId: string;

    @ApiProperty({ type: String, example: '123e4567-e89b-12d3-a456-426655440000' })
    @IsUUID()
    categoryId: string;

    @ApiProperty({ enum: PetType, example: PetType.DOG })
    @IsEnum(PetType)
    petType: PetType;

    @ApiPropertyOptional({ type: String, example: 'Dog Food description' })
    @IsOptional()
    @IsString()
    description?: string;

    @ApiPropertyOptional({ enum: ProductStatus, example: ProductStatus.ACTIVE })
    @IsOptional()
    @IsEnum(ProductStatus)
    status?: ProductStatus;
}
