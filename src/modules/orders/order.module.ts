import { Module } from '@nestjs/common';
import { OrderController } from './controllers/order.controller';
import { OrderRepository } from './repositories/order.repository';
import { OrderMapper } from './mappers/order.mapper';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrderItem } from './entities/order-item.entity';
import { Order } from './entities/order.entity';
import { OrderService } from './services/order.service';
import { OrderItemRepository } from './repositories/order-item.repository';
import { CatalogModule } from '../catalog/catalog.module';

@Module({
    imports: [TypeOrmModule.forFeature([Order, OrderItem]), CatalogModule],
    controllers: [OrderController],
    providers: [OrderRepository, OrderMapper, OrderService, OrderItemRepository],
})
export class OrderModule {}
