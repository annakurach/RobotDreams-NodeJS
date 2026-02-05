import { Module } from '@nestjs/common';
import { UsersService } from './services/users.service';
import { UsersController } from './users.controller';
import { UsersMapper } from './users.mapper';
import { UsersRepository } from './users.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity';
import { PasswordHasherService } from './services/password-hasher.service';

@Module({
    imports: [TypeOrmModule.forFeature([User])],
    providers: [UsersService, UsersMapper, UsersRepository, PasswordHasherService],
    exports: [UsersService],
    controllers: [UsersController],
})
export class UsersModule {}
