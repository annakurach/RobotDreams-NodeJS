import { IsBoolean, IsEmail, IsEnum, IsOptional, IsString, Length } from 'class-validator';
import { UserRole } from '../../enums/user-role.enum';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateUserRequestDto {
    @ApiPropertyOptional({ type: String, example: 'will_smith@test.com' })
    @IsOptional()
    @IsEmail()
    public readonly email?: string;

    @ApiPropertyOptional({ type: String, example: 'hdtsg39*sij1' })
    @IsOptional()
    @IsString()
    @Length(8, 20)
    public readonly password?: string;

    @ApiPropertyOptional({ type: String, example: 'Will' })
    @IsOptional()
    @IsString()
    public readonly firstName?: string;

    @ApiPropertyOptional({ type: String, example: 'Smith' })
    @IsOptional()
    @IsString()
    public readonly lastName?: string;

    @ApiPropertyOptional({ type: String, enum: UserRole, example: UserRole.CUSTOMER })
    @IsOptional()
    @IsEnum(UserRole)
    public readonly role?: string;

    @ApiPropertyOptional({ type: Boolean, example: true })
    @IsOptional()
    @IsBoolean()
    public readonly isActive?: boolean;
}
