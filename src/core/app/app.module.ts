import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { configuration } from '../../config/configuration';
import { UsersModule } from '../../modules/users/users.module';
import { HealthModule } from '../health/health.module';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { User } from '../../modules/users/user.entity';
import { CatalogModule } from '../../modules/catalog/catalog.module';
import { OrderModule } from '../../modules/orders/order.module';

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
            load: [configuration],
        }),
        TypeOrmModule.forRootAsync({
            inject: [ConfigService],
            useFactory: (configService: ConfigService): TypeOrmModuleOptions => ({
                type: configService.get<'postgres' | 'mysql'>('database.type', 'postgres'),
                host: configService.get<string>('database.host', ''),
                port: Number(configService.get<string>('database.port')),
                database: configService.get<string>('database.name', ''),
                username: configService.get<string>('database.user', ''),
                password: configService.get<string>('database.password'),

                autoLoadEntities: true,
                synchronize: false,

                entities: [User],
            }),
        }),
        HealthModule,
        UsersModule,
        CatalogModule,
        OrderModule,
    ],
})
export class AppModule {}
