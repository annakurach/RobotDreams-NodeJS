import { UsersService } from './services/users.service';
import { UsersResponseDto } from './dto/response/users-response.dto';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Query } from '@nestjs/common';
import { UsersMapper } from './users.mapper';
import { User } from './user.entity';
import { CreateUserRequestDto } from './dto/request/create-user-request.dto';
import { UserInterface } from './interfaces/user.interface';
import { FindUsersRequestDto } from './dto/request/find-users-request.dto';
import { Paginated } from '../catalog/interfaces/paginated.interface';
import { PaginatedResponseDto } from '../../core/app/dto/response/paginated-response.dto';
import { ApiPaginatedResponse } from '../../core/swagger/api-paginated-response';
import { UpdateUserRequestDto } from './dto/request/update-user-request.dto';

@ApiTags('Users')
@Controller({
    version: '1',
    path: '/users',
})
export class UsersController {
    constructor(
        private readonly service: UsersService,
        private readonly mapper: UsersMapper,
    ) {}

    @ApiOkResponse({ type: UsersResponseDto })
    @ApiOperation({
        summary: 'Create new user',
        description: 'Creating new user.',
    })
    @Post()
    @HttpCode(HttpStatus.CREATED)
    public async create(@Body() request: CreateUserRequestDto): Promise<UsersResponseDto> {
        const data: UserInterface = this.mapper.mapForCreating(request);
        const user: User = await this.service.create(data);

        return this.mapper.mapForResponse(user);
    }

    @ApiPaginatedResponse(UsersResponseDto)
    @ApiOperation({
        summary: 'Get list of users',
        description: 'Getting users list.',
    })
    @Get()
    @HttpCode(HttpStatus.OK)
    public async list(@Query() dto: FindUsersRequestDto): Promise<PaginatedResponseDto<UsersResponseDto>> {
        const filter = this.mapper.mapForFiltering(dto);
        const users: Paginated<User> = await this.service.list(filter);

        return this.mapper.mapCollectionForResponse(users);
    }

    @ApiOkResponse({ type: UsersResponseDto })
    @ApiOperation({
        summary: 'Get user by id',
        description: 'Getting user by id.',
    })
    @Get(':id')
    @HttpCode(HttpStatus.OK)
    public async getById(@Param('id') id: string): Promise<UsersResponseDto> {
        const user: User = await this.service.findById(id);

        return this.mapper.mapForResponse(user);
    }

    @ApiOkResponse({ type: UsersResponseDto })
    @ApiOperation({
        summary: 'Update user by id',
        description: 'Updating user by id.',
    })
    @Patch(':id')
    @HttpCode(HttpStatus.OK)
    public async update(@Param('id') id: string, @Body() request: UpdateUserRequestDto): Promise<UsersResponseDto> {
        const data = this.mapper.mapForUpdating(request);
        const user: User = await this.service.update(id, data);

        return this.mapper.mapForResponse(user);
    }

    @ApiOperation({
        summary: 'Delete user by id',
        description: 'Deleting user by id.',
    })
    @HttpCode(HttpStatus.NO_CONTENT)
    @Delete(':id')
    public async delete(@Param('id') id: string): Promise<void> {
        await this.service.delete(id);
    }
}
