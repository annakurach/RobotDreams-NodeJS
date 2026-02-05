import { OrderStatus } from '../enums/order-status.enum';

export interface FindOrderFilter {
    userId?: string;
    status?: OrderStatus;
    limit?: number;
    offset?: number;
}
