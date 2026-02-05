import { ApiProperty } from '@nestjs/swagger';
import { UserRole } from '../../enums/user-role.enum';

export class UsersResponseDto {
    @ApiProperty({ type: String, example: '5785ff2f3c1eaf576d8b456d' })
    public id: string;

    @ApiProperty({ type: String, example: 'Will' })
    public firstName: string;

    @ApiProperty({ type: String, example: 'Smith' })
    public lastName: string;

    @ApiProperty({ type: String, example: 'will_smith@global.com' })
    public email: string;

    @ApiProperty({ type: Boolean, example: true })
    public isActive: boolean;

    @ApiProperty({ type: String, enum: UserRole, example: UserRole.CUSTOMER })
    public role: UserRole;
}
