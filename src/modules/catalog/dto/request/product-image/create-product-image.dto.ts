import { IsInt, IsOptional, IsString, Min } from 'class-validator';

export class CreateProductImageDto {
    @IsString()
    url: string;

    @IsOptional()
    @IsInt()
    @Min(0)
    sort?: number;
}
