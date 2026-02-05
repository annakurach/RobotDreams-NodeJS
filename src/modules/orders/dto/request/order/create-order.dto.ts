import { IsArray, IsInt, IsOptional, IsString, IsUUID, Min, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

class CreateOrderItemDto {
    @ApiProperty({ type: String, example: '123e4567-e89b-12d3-a456-426655440000' })
    @IsUUID()
    variantId: string;

    @ApiProperty({ type: Number, example: 1 })
    @IsInt()
    @Min(1)
    quantity: number;
}

export class CreateOrderDto {
    @ApiProperty({ type: String, example: '123e4567-e89b-12d3-a456-426655440000' })
    @IsUUID()
    userId: string;

    @ApiProperty({ type: [CreateOrderItemDto] })
    @IsArray()
    @ValidateNested({ each: true })
    @Type((): typeof CreateOrderItemDto => CreateOrderItemDto)
    items: CreateOrderItemDto[];

    @ApiPropertyOptional({ type: String, example: 'Myru Avenue, 31, 987' })
    @IsOptional()
    @IsString()
    shippingAddress?: string;

    @ApiPropertyOptional({ type: String, example: 'My comment for the order' })
    @IsOptional()
    @IsString()
    comment?: string;
}
