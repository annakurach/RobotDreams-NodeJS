import { UsersService } from './users.service';
import { UsersResponseDto } from './dto/users-response.dto';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Controller, Get, HttpCode, HttpStatus } from '@nestjs/common';
import { UsersMapper } from './users.mapper';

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

    @ApiOkResponse({ type: UsersResponseDto, isArray: true })
    @ApiOperation({
        summary: 'Get list of users',
        description: 'Getting users list.',
    })
    @Get()
    @HttpCode(HttpStatus.OK)
    public list() {
        const users = this.service.list();

        return this.mapper.mapCollection(users);
    }
}
