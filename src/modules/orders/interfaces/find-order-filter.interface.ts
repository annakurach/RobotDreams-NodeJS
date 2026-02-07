import { OrderStatus } from '../enums/order-status.enum';

export interface FindOrderFilter {
    userId?: string;
    status?: OrderStatus;
    dateFrom?: Date;
    dateTo?: Date;
    limit?: number;
    offset?: number;
}
