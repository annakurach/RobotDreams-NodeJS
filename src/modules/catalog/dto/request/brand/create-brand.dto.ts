import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsUrl, Length, Matches } from 'class-validator';

export class CreateBrandDto {
    @ApiProperty({ type: String, example: 'Grandorf' })
    @IsString()
    @Length(3, 100)
    name: string;

    @ApiProperty({ type: String, example: 'grandorf' })
    @IsString()
    @Length(3, 100)
    @Matches(/^[a-z0-9-]+(?:-[a-z0-9]+)*$/)
    slug: string;

    @ApiPropertyOptional({
        type: String,
        example: 'Discover now Grandorf, holistic and hypoallergenic food for cats & dogs',
    })
    @IsOptional()
    @IsString()
    description?: string;

    @ApiPropertyOptional({ type: String, example: 'https://example.com/logo.png' })
    @IsOptional()
    @IsUrl()
    logoUrl?: string;
}
