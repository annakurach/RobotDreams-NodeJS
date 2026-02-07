import {
    Body,
    ConflictException,
    Controller,
    Get,
    Headers,
    HttpCode,
    HttpStatus,
    NotFoundException,
    Param,
    Patch,
    Post,
    Query,
    Res,
} from '@nestjs/common';
import { OrderService } from '../services/order.service';
import { FindOrderFilterDto } from '../dto/request/order/find-order-filter.dto';
import { OrderMapper } from '../mappers/order.mapper';
import { PaginatedResponseDto } from '../../../core/app/dto/response/paginated-response.dto';
import { OrderResponseDto } from '../dto/response/order-response.dto';
import { ApiHeader, ApiOkResponse, ApiOperation, ApiParam } from '@nestjs/swagger';
import { ApiPaginatedResponse } from '../../../core/swagger/api-paginated-response';
import { UpdateOrderStatusDto } from '../dto/request/order/update-order-status.dto';
import { Order } from '../entities/order.entity';
import { CreateOrderDto } from '../dto/request/order/create-order.dto';
import * as express from 'express';
import { OrderNotFoundException } from '../exceptions/order-not-found.exception';
import { OrderConflictException } from '../exceptions/order-conflict.exception';

@Controller({
    version: '1',
    path: '/orders',
})
export class OrderController {
    constructor(
        private readonly service: OrderService,
        private readonly mapper: OrderMapper,
    ) {}

    @ApiOkResponse({ type: OrderResponseDto })
    @ApiOperation({
        summary: 'Create new order',
        description: 'Creating new order.',
    })
    @ApiHeader({
        name: 'Idempotency-Key',
        description: 'Idempotency-Key',
        required: true,
    })
    @Post()
    @HttpCode(HttpStatus.CREATED || HttpStatus.OK)
    public async create(
        @Body() dto: CreateOrderDto,
        @Headers('Idempotency-Key') idempotencyKey: string,
        @Res({ passthrough: true }) response: express.Response,
    ): Promise<OrderResponseDto> {
        try {
            const data = this.mapper.mapForCreating(dto);

            const result = await this.service.create(data, idempotencyKey);

            response.status(result.isDuplicate ? HttpStatus.OK : HttpStatus.CREATED);

            return this.mapper.mapForResponse(result.order);
        } catch (error) {
            if (error instanceof OrderConflictException) {
                throw new ConflictException(error.message);
            }

            throw error;
        }
    }

    @ApiPaginatedResponse(OrderResponseDto)
    @ApiOperation({
        summary: 'Get list of orders',
        description: 'Getting orders list.',
    })
    @Get()
    @HttpCode(HttpStatus.OK)
    public async list(@Query() dto: FindOrderFilterDto): Promise<PaginatedResponseDto<OrderResponseDto>> {
        const filter = this.mapper.mapForFiltering(dto);

        const orders = await this.service.find(filter);
        return this.mapper.mapCollectionForResponse(orders);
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
        try {
            const order = await this.service.findById(id);

            return this.mapper.mapForResponse(order);
        } catch (error) {
            if (error instanceof OrderNotFoundException) {
                throw new NotFoundException(error.message);
            }

            throw error;
        }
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
        try {
            const data: Partial<Order> = this.mapper.mapForUpdating(dto);
            const order: Order = await this.service.changeStatus(id, data);

            return this.mapper.mapForResponse(order);
        } catch (error) {
            if (error instanceof OrderNotFoundException) {
                throw new NotFoundException(error.message);
            }

            throw error;
        }
    }
}
