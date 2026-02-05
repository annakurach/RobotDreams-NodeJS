import { PetType } from '../../enums/pet-type.enum';
import { ProductStatus } from '../../enums/product-status.entity';
import { ApiProperty } from '@nestjs/swagger';

export class ProductResponseDto {
    @ApiProperty({ type: String, example: '123e4567-e89b-12d3-a456-426655440000' })
    id: string;

    @ApiProperty({ type: String, example: 'Dog Food' })
    name: string;

    @ApiProperty({ type: String, example: 'Dog Food' })
    description: string;

    // @ApiProperty({ type: String, example: '123e4567-e89b-12d3-a456-426655440000' })
    // brandId: string;
    //
    // @ApiProperty({ type: String, example: '123e4567-e89b-12d3-a456-426655440000' })
    // categoryId: string;

    @ApiProperty({ enum: PetType, example: PetType.DOG })
    petType: PetType;

    @ApiProperty({ enum: ProductStatus, example: ProductStatus.ACTIVE })
    status: ProductStatus;
}
