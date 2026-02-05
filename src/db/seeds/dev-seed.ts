import dataSource from '../data-source';

import { User } from '../../modules/users/user.entity';
import { Brand } from '../../modules/catalog/entities/brand.entity';
import { Category } from '../../modules/catalog/entities/category.entity';
import { Product } from '../../modules/catalog/entities/product.entity';
import { ProductVariant } from '../../modules/catalog/entities/product-variant.entity';
import { ProductImage } from '../../modules/catalog/entities/product-image.entity';
import { Order } from '../../modules/orders/entities/order.entity';
import { OrderItem } from '../../modules/orders/entities/order-item.entity';

import { UserRole } from '../../modules/users/enums/user-role.enum';
import { PetType } from '../../modules/catalog/enums/pet-type.enum';
import { ProductStatus } from '../../modules/catalog/enums/product-status.entity';
import { OrderStatus } from '../../modules/orders/enums/order-status.enum';

function money(n: number): string {
    return n.toFixed(2);
}

async function truncateAll(): Promise<void> {
    await dataSource.query(`
        TRUNCATE TABLE
            "order_items",
            "orders",
            "product_images",
            "product_variants",
            "products",
            "categories",
            "brands",
            "users"
        RESTART IDENTITY CASCADE;
    `);
}

export async function runDevSeed(): Promise<void> {
    await dataSource.initialize();

    try {
        await truncateAll();

        const userRepo = dataSource.getRepository(User);
        const brandRepo = dataSource.getRepository(Brand);
        const categoryRepo = dataSource.getRepository(Category);
        const productRepo = dataSource.getRepository(Product);
        const variantRepo = dataSource.getRepository(ProductVariant);
        const imageRepo = dataSource.getRepository(ProductImage);
        const orderRepo = dataSource.getRepository(Order);
        const orderItemRepo = dataSource.getRepository(OrderItem);

        const admin = await userRepo.save(
            userRepo.create({
                email: 'admin@example.com',
                passwordHash: '5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8',
                firstName: 'Admin',
                lastName: 'User',
                role: UserRole.ADMIN,
                isActive: true,
            }),
        );

        const customer = await userRepo.save(
            userRepo.create({
                email: 'customer@example.com',
                passwordHash: '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92',
                firstName: 'Jane',
                lastName: 'Doe',
                role: UserRole.CUSTOMER,
                isActive: true,
            }),
        );

        const pawFuel = await brandRepo.save(
            brandRepo.create({
                name: 'PawFuel',
                slug: 'pawfuel',
                description: 'Everyday pet nutrition brand',
                logoUrl: 'https://example.com/assets/brands/pawfuel.png',
            }),
        );

        const aquaVibe = await brandRepo.save(
            brandRepo.create({
                name: 'AquaVibe',
                slug: 'aquavibe',
                description: 'Food and supplies for fish',
                logoUrl: 'https://example.com/assets/brands/aquavibe.png',
            }),
        );

        const catFood = await categoryRepo.save(categoryRepo.create({ name: 'Cat Food', slug: 'cat-food' }));
        const dogFood = await categoryRepo.save(categoryRepo.create({ name: 'Dog Food', slug: 'dog-food' }));

        const wetCatFood = await categoryRepo.save(
            categoryRepo.create({
                name: 'Wet Cat Food',
                slug: 'wet-cat-food',
                parentId: catFood.id,
            }),
        );

        const dryDogFood = await categoryRepo.save(
            categoryRepo.create({
                name: 'Dry Dog Food',
                slug: 'dry-dog-food',
                parentId: dogFood.id,
            }),
        );

        const tuna = await productRepo.save(
            productRepo.create({
                name: 'PawFuel Tuna Delight 85g',
                description: 'Wet cat food with tuna',
                petType: PetType.CAT,
                status: ProductStatus.ACTIVE,
                categoryId: wetCatFood.id,
                brandId: pawFuel.id,
            }),
        );

        const beef = await productRepo.save(
            productRepo.create({
                name: 'PawFuel Beef Crunch 2kg',
                description: 'Dry dog food with beef',
                petType: PetType.DOG,
                status: ProductStatus.ACTIVE,
                categoryId: dryDogFood.id,
                brandId: pawFuel.id,
            }),
        );

        const flakes = await productRepo.save(
            productRepo.create({
                name: 'AquaVibe Flakes 250ml',
                description: 'Universal fish flakes',
                petType: PetType.FISH,
                status: ProductStatus.ACTIVE,
                categoryId: dryDogFood.id,
                brandId: aquaVibe.id,
            }),
        );

        const vTuna = await variantRepo.save(
            variantRepo.create({
                sku: 'PF-CAT-TUNA-85G',
                productId: tuna.id,
                price: money(2.49),
                attributes: { size: '85g', flavor: 'tuna' },
                isActive: true,
            }),
        );

        const vBeef = await variantRepo.save(
            variantRepo.create({
                sku: 'PF-DOG-BEEF-2KG',
                productId: beef.id,
                price: money(19.99),
                attributes: { size: '2kg', flavor: 'beef' },
                isActive: true,
            }),
        );

        await variantRepo.save(
            variantRepo.create({
                sku: 'AV-FISH-FLAKES-250ML',
                productId: flakes.id,
                price: money(6.5),
                attributes: { volume: '250ml', type: 'flakes' },
                isActive: true,
            }),
        );

        await imageRepo.save(
            imageRepo.create([
                { productId: tuna.id, url: 'https://example.com/assets/products/pf-cat-tuna-85g-1.jpg', sort: 0 },
                { productId: tuna.id, url: 'https://example.com/assets/products/pf-cat-tuna-85g-2.jpg', sort: 1 },
                { productId: beef.id, url: 'https://example.com/assets/products/pf-dog-beef-2kg-1.jpg', sort: 0 },
            ]),
        );

        const order = await orderRepo.save(
            orderRepo.create({
                userId: customer.id,
                status: OrderStatus.PENDING,
                itemsTotal: money(0),
                shippingTotal: money(0),
                orderTotal: money(0),
                shippingAddress: { city: 'Kyiv', street: 'Example street', house: '10', zip: '01001' },
                comment: 'Local dev seed order',
            }),
        );

        const items = await orderItemRepo.save(
            orderItemRepo.create([
                {
                    orderId: order.id,
                    variantId: vTuna.id,
                    quantity: 2,
                    unitPrice: vTuna.price,
                    lineTotal: money(Number(vTuna.price) * 2),
                },
                {
                    orderId: order.id,
                    variantId: vBeef.id,
                    quantity: 1,
                    unitPrice: vBeef.price,
                    lineTotal: money(Number(vBeef.price) * 1),
                },
            ]),
        );

        const itemsTotal = items.reduce((s, it) => s + Number(it.lineTotal), 0);
        const shippingTotal = 5;
        await orderRepo.update(
            { id: order.id },
            {
                itemsTotal: money(itemsTotal),
                shippingTotal: money(shippingTotal),
                orderTotal: money(itemsTotal + shippingTotal),
            },
        );

        void admin;
    } finally {
        await dataSource.destroy();
    }
}

if (require.main === module) {
    runDevSeed()
        .then(() => {
            console.log('Dev seed finished (reset + insert).');
        })
        .catch((e) => {
            console.error('Dev seed failed:', e);
            process.exitCode = 1;
        });
}
