import { UserRole } from '../../enums/user-role.enum';
import { IsBoolean, IsEnum, IsOptional, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class FindUsersRequestDto {
    @ApiPropertyOptional({ type: String, example: 'will_smith@test.com' })
    @IsOptional()
    @IsString()
    public q?: string;

    @ApiPropertyOptional({ type: Boolean, example: true })
    @IsOptional()
    @IsBoolean()
    public isActive?: boolean;

    @ApiPropertyOptional({ type: String, enum: UserRole, example: UserRole.CUSTOMER })
    @IsOptional()
    @IsEnum(UserRole)
    public role?: UserRole;
}
