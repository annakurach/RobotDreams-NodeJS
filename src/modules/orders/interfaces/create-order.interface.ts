export interface CreateOrder {
    userId: string;
    items: { variantId: string; quantity: number }[];
    shippingAddress?: Record<string, any>;
    comment?: string;
}
