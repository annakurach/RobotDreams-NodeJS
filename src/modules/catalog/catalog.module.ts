import { TypeOrmModule } from '@nestjs/typeorm';
import { Module } from '@nestjs/common';
import { Category } from './entities/category.entity';
import { Brand } from './entities/brand.entity';
import { CategoryRepository } from './repositories/category.repository';
import { BrandRepository } from './repositories/brand.repository';
import { CategoryService } from './services/category.service';
import { BrandService } from './services/brand.service';
import { CategoryMapper } from './mappers/category.mapper';
import { BrandMapper } from './mappers/brand.mapper';
import { CategoryController } from './controllers/category.controller';
import { BrandController } from './controllers/brand.controller';
import { ProductImageController } from './controllers/product-image.controller';
import { ProductImageService } from './services/product-image.service';
import { ProductImageRepository } from './repositories/product-image.repository';
import { ProductImageMapper } from './mappers/product-image.mapper';
import { ProductImage } from './entities/product-image.entity';
import { Product } from './entities/product.entity';
import { ProductVariant } from './entities/product-variant.entity';
import { ProductVariantRepository } from './repositories/product-variant.repository';
import { ProductVariantService } from './services/product-variant.service';
import { ProductVariantMapper } from './mappers/product-variant.mapper';
import { ProductVariantController } from './controllers/product-variant.controller';
import { ProductController } from './controllers/product.controller';
import { ProductService } from './services/product.service';
import { ProductRepository } from './repositories/product.repository';
import { ProductMapper } from './mappers/product.mapper';

@Module({
    imports: [TypeOrmModule.forFeature([Category, Brand, ProductImage, Product, ProductVariant])],
    providers: [
        CategoryRepository,
        CategoryService,
        CategoryMapper,
        BrandRepository,
        BrandService,
        BrandMapper,
        ProductImageRepository,
        ProductImageService,
        ProductImageMapper,
        ProductVariantRepository,
        ProductVariantService,
        ProductVariantMapper,
        ProductRepository,
        ProductService,
        ProductMapper,
    ],
    controllers: [
        CategoryController,
        BrandController,
        ProductImageController,
        ProductVariantController,
        ProductController,
    ],
    exports: [ProductVariantRepository],
})
export class CatalogModule {}
