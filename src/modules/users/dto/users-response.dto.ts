import { ApiProperty } from '@nestjs/swagger';

export class UsersResponseDto {
    @ApiProperty({ type: String, example: '5785ff2f3c1eaf576d8b456d' })
    public id: string;

    @ApiProperty({ type: String, example: 'Will' })
    public firstName: string;

    @ApiProperty({ type: String, example: 'Smith' })
    public lastName: string;
}
