import { UsersResponseDto } from './dto/response/users-response.dto';
import { CreateUserRequestDto } from './dto/request/create-user-request.dto';
import { UserRole } from './enums/user-role.enum';
import { User } from './user.entity';
import { UserInterface } from './interfaces/user.interface';
import { Paginated } from '../catalog/interfaces/paginated.interface';
import { PaginatedResponseDto } from '../../core/app/dto/response/paginated-response.dto';
import { FindUsersRequestDto } from './dto/request/find-users-request.dto';
import { FindByFilterInterface } from './interfaces/find-by-filter.interface';
import { UpdateUserRequestDto } from './dto/request/update-user-request.dto';

export class UsersMapper {
    public mapForCreating(dto: CreateUserRequestDto): UserInterface {
        return <UserInterface>{
            email: dto.email,
            firstName: dto.firstName,
            lastName: dto.lastName,
            password: dto.password,
            role: dto.role ?? UserRole.CUSTOMER,
            isActive: dto.isActive !== undefined ? dto.isActive : true,
        };
    }

    public mapForResponse(user: User): UsersResponseDto {
        return <UsersResponseDto>{
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            isActive: user.isActive,
            role: user.role,
        };
    }

    public mapForUpdating(dto: UpdateUserRequestDto): UserInterface {
        return <UserInterface>{
            firstName: dto.firstName,
            lastName: dto.lastName,
            isActive: dto.isActive,
            role: dto.role,
            password: dto.password,
        };
    }

    public mapForFiltering(dto: FindUsersRequestDto): FindByFilterInterface {
        return <FindByFilterInterface>{
            q: dto.q,
            isActive: dto.isActive,
            role: dto.role,
        };
    }

    public mapCollectionForResponse(users: Paginated<User>): PaginatedResponseDto<UsersResponseDto> {
        const items: UsersResponseDto[] = users.items.map((user: User): UsersResponseDto => this.mapForResponse(user));

        return <PaginatedResponseDto<UsersResponseDto>>{
            items,
            total: users.total,
            limit: users.limit,
            offset: users.offset,
        };
    }
}
