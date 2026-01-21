import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { configuration } from '../../config/configuration';
import { UsersModule } from '../../modules/users/users.module';
import { HealthModule } from '../health/health.module';

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
            load: [configuration],
        }),
        HealthModule,
        UsersModule,
    ],
})
export class AppModule {}
