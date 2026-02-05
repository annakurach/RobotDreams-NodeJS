import { ApiProperty } from '@nestjs/swagger';

export class ProductImageResponseDto {
    @ApiProperty({ type: String, example: '123e4567-e89b-12d3-a456-426655440000' })
    id: string;

    @ApiProperty({ type: String, example: 'https://example.com/image.jpg' })
    url: string;

    // @ApiProperty({ type: String, example: '123e4567-e89b-12d3-a456-426655440000' })
    // productId: string;

    @ApiProperty({ type: Number, example: 0 })
    sort: number;
}
