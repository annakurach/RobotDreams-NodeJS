import { IsDate, IsEnum, IsInt, IsOptional, IsUUID, Min } from 'class-validator';
import { OrderStatus } from '../../../enums/order-status.enum';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class FindOrderFilterDto {
    @ApiPropertyOptional({ enum: OrderStatus })
    @IsOptional()
    @IsEnum(OrderStatus)
    status?: OrderStatus;

    @ApiPropertyOptional({ type: String, example: '123e4567-e89b-12d3-a456-426655440000' })
    @IsOptional()
    @IsUUID()
    userId?: string;

    @ApiPropertyOptional({ type: Date, example: '2021-01-01T00:00:00.000Z' })
    @IsOptional()
    @Type(() => Date)
    @IsDate()
    dateFrom?: Date;

    @ApiPropertyOptional({ type: Date, example: '2021-01-01T00:00:00.000Z' })
    @IsOptional()
    @Type(() => Date)
    @IsDate()
    dateTo?: Date;

    @ApiPropertyOptional({ type: Number, example: 0 })
    @IsOptional()
    @IsInt()
    @Min(0)
    offset?: number;

    @ApiPropertyOptional({ type: Number, example: 10 })
    @IsOptional()
    @IsInt()
    @Min(1)
    limit?: number;
}
