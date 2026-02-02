import { UsersResponseDto } from './dto/users-response.dto';
import { User } from './interfaces/user.interface';

export class UsersMapper {
    public map(user: User): UsersResponseDto {
        return <UsersResponseDto>{
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
        };
    }

    public mapCollection(users: User[]): UsersResponseDto[] {
        return users.map((user: User): UsersResponseDto => this.map(user));
    }
}
