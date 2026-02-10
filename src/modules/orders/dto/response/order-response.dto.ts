import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { OrderStatus } from '../../enums/order-status.enum';
import { OrderItem } from '../../entities/order-item.entity';

export class OrderResponseDto {
    @ApiProperty({ type: String, example: '123e4567-e89b-12d3-a456-426655440000' })
    id: string;

    @ApiProperty({ type: String, example: '123e4567-e89b-12d3-a456-426655440000' })
    userId: string;

    @ApiProperty({ enum: OrderStatus, example: OrderStatus.PENDING })
    status: string;

    @ApiProperty({ type: String, example: '123.45' })
    itemsTotal: string;

    @ApiProperty({ type: String, example: '123.45' })
    shippingTotal: string;

    @ApiProperty({ type: String, example: '123.45' })
    orderTotal: string;

    @ApiPropertyOptional({ type: Object, example: { street: 'Myru Avenue', city: 'Chernihiv', postalCode: '14000' } })
    shippingAddress?: Record<string, any>;

    @ApiPropertyOptional({ type: String, example: 'My comment for the order' })
    comment?: string;

    @ApiProperty({ type: OrderItem, isArray: true })
    items: OrderItem[];
}
