import { FindOrderFilter } from '../interfaces/find-order-filter.interface';
import { FindOrderFilterDto } from '../dto/request/order/find-order-filter.dto';
import { Order } from '../entities/order.entity';
import { OrderResponseDto } from '../dto/response/order-response.dto';
import { Paginated } from '../../catalog/interfaces/paginated.interface';
import { PaginatedResponseDto } from '../../../core/app/dto/response/paginated-response.dto';
import { UpdateOrderStatusDto } from '../dto/request/order/update-order-status.dto';
import { CreateOrderDto } from '../dto/request/order/create-order.dto';
import { CreateOrder } from '../interfaces/create-order.interface';

export class OrderMapper {
    public mapForCreating(dto: CreateOrderDto): CreateOrder {
        return <CreateOrder>{
            userId: dto.userId,
            items: dto.items,
            shippingAddress: dto.shippingAddress,
            comment: dto.comment,
        };
    }

    public mapForUpdating(dto: UpdateOrderStatusDto): Partial<Order> {
        return <Partial<Order>>{
            status: dto.status,
        };
    }

    public mapForFiltering(dto: FindOrderFilterDto): FindOrderFilter {
        return <FindOrderFilter>{
            userId: dto.userId,
            status: dto.status,
            dateFrom: dto.dateFrom,
            dateTo: dto.dateTo,
            limit: dto.limit,
            offset: dto.offset,
        };
    }

    public mapForResponse(order: Order): OrderResponseDto {
        return <OrderResponseDto>{
            id: order.id,
            userId: order.userId,
            status: order.status,
            items: order.items,
            shippingAddress: order.shippingAddress,
            itemsTotal: order.itemsTotal,
            shippingTotal: order.shippingTotal,
            orderTotal: order.orderTotal,
        };
    }

    public mapCollectionForResponse(orders: Paginated<Order>): PaginatedResponseDto<OrderResponseDto> {
        const items: OrderResponseDto[] = orders.items.map(
            (order: Order): OrderResponseDto => this.mapForResponse(order),
        );

        return <PaginatedResponseDto<OrderResponseDto>>{
            items,
            total: orders.total,
            limit: orders.limit,
            offset: orders.offset,
        };
    }
}
