import { ApiProperty } from '@nestjs/swagger';

export class PaginatedResponseDto<T> {
    @ApiProperty({ type: Number, example: 100, description: 'Total number of items' })
    total: number;

    @ApiProperty({ type: Number, example: 10 })
    limit: number;

    @ApiProperty({ type: Number, example: 0 })
    offset: number;

    @ApiProperty({ isArray: true, description: 'List of items' })
    items: T[];
}
