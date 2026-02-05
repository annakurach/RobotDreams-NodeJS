import { ApiProperty } from '@nestjs/swagger';

export class CategoryResponseDto {
    @ApiProperty({ type: String, example: '123e4567-e89b-12d3-a456-426655440000' })
    id: string;

    @ApiProperty({ type: String, example: 'Cat' })
    name: string;

    @ApiProperty({ type: String, example: 'cat' })
    slug: string;

    // @ApiProperty({ type: String, example: '123e4567-e89b-12d3-a456-426655440000' })
    // parentId?: string;
}
