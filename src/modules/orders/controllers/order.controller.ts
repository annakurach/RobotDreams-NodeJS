import { Body, Controller, Get, HttpCode, HttpStatus, Param, Patch, Query } from '@nestjs/common';
import { OrderService } from '../services/order.service';
import { FindOrderFilterDto } from '../dto/request/order/find-order-filter.dto';
import { OrderMapper } from '../mappers/order.mapper';
import { PaginatedResponseDto } from '../../../core/app/dto/response/paginated-response.dto';
import { OrderResponseDto } from '../dto/response/order-response.dto';
import { ApiOkResponse, ApiOperation, ApiParam } from '@nestjs/swagger';
import { ApiPaginatedResponse } from '../../../core/swagger/api-paginated-response';
import { UpdateOrderStatusDto } from '../dto/request/order/update-order-status.dto';
import { Order } from '../entities/order.entity';

@Controller({
    version: '1',
    path: '/orders',
})
export class OrderController {
    constructor(
        private readonly service: OrderService,
        private readonly orderMapper: OrderMapper,
    ) {}

    @ApiPaginatedResponse(OrderResponseDto)
    @ApiOperation({
        summary: 'Get list of orders',
        description: 'Getting orders list.',
    })
    @Get()
    @HttpCode(HttpStatus.OK)
    public async list(@Query() dto: FindOrderFilterDto): Promise<PaginatedResponseDto<OrderResponseDto>> {
        const filter = this.orderMapper.mapForFiltering(dto);

        const orders = await this.service.find(filter);
        return this.orderMapper.mapCollectionForResponse(orders);
    }

    @ApiOkResponse({ type: OrderResponseDto })
    @ApiOperation({
        summary: 'Get order by id',
        description: 'Getting order by id.',
    })
    @ApiParam({ name: 'id', type: String, required: true, description: 'Order id' })
    @Get(':id')
    @HttpCode(HttpStatus.OK)
    public async getById(@Param('id') id: string): Promise<OrderResponseDto> {
        const order = await this.service.findById(id);
        return this.orderMapper.mapForResponse(order);
    }

    @ApiOkResponse({ type: OrderResponseDto })
    @ApiOperation({
        summary: 'Change order status',
        description: 'Changing order status.',
    })
    @ApiParam({ name: 'id', type: String, required: true, description: 'Order id' })
    @Patch(':id/status')
    @HttpCode(HttpStatus.OK)
    public async changeStatus(@Param('id') id: string, @Body() dto: UpdateOrderStatusDto): Promise<OrderResponseDto> {
        const data: Partial<Order> = this.orderMapper.mapForUpdating(dto);
        const order: Order = await this.service.changeStatus(id, data);

        return this.orderMapper.mapForResponse(order);
    }
}
