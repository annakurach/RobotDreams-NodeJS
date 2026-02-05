import { ApiProperty } from '@nestjs/swagger';

export class BrandResponseDto {
    @ApiProperty({ type: String, example: '123e4567-e89b-12d3-a456-426655440000' })
    id: string;

    @ApiProperty({ type: String, example: 'Grandorf' })
    name: string;

    @ApiProperty({ type: String, example: 'grandorf' })
    slug: string;

    @ApiProperty({ type: String, example: 'https://example.com/logo.png' })
    logoUrl?: string;

    @ApiProperty({ type: String, example: 'Discover now Grandorf, holistic and hypoallergenic food for cats & dogs' })
    description?: string;
}
