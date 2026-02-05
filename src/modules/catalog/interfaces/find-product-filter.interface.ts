import { ProductStatus } from '../enums/product-status.entity';
import { PetType } from '../enums/pet-type.enum';

export interface FindProductFilter {
    q?: string;
    limit?: number;
    offset?: number;
    categoryId?: string;
    brandId?: string;
    petType?: PetType;
    status?: ProductStatus;
}
