import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { UsersMapper } from './users.mapper';

@Module({
    providers: [UsersService, UsersMapper],
    exports: [UsersService],
    controllers: [UsersController],
})
export class UsersModule {}
