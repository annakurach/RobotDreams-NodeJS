import { IsBoolean, IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, Length } from 'class-validator';
import { UserRole } from '../../enums/user-role.enum';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateUserRequestDto {
    @ApiProperty({ type: String, example: 'will_smith@test.com' })
    @IsNotEmpty()
    @IsEmail()
    public readonly email: string;

    @ApiProperty({ type: String, example: 'hdtsg39*sij1' })
    @IsNotEmpty()
    @IsString()
    @Length(8, 20)
    public readonly password: string;

    @ApiProperty({ type: String, example: 'Will' })
    @IsNotEmpty()
    @IsString()
    public readonly firstName: string;

    @ApiProperty({ type: String, example: 'Smith' })
    @IsNotEmpty()
    @IsString()
    public readonly lastName: string;

    @ApiPropertyOptional({ type: String, enum: UserRole, example: UserRole.CUSTOMER })
    @IsOptional()
    @IsEnum(UserRole)
    public readonly role?: string;

    @ApiPropertyOptional({ type: Boolean, example: true })
    @IsOptional()
    @IsBoolean()
    public readonly isActive?: boolean;
}
