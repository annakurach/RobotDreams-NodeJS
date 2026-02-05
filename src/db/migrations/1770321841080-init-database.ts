import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitDatabase1770321841080 implements MigrationInterface {
    name = 'InitDatabase1770321841080';

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "categories"
                                 (
                                     "id"        uuid                   NOT NULL DEFAULT uuid_generate_v4(),
                                     "name"      character varying(100) NOT NULL,
                                     "slug"      character varying(100) NOT NULL,
                                     "parent_id" uuid,
                                     CONSTRAINT "PK_24dbc6126a28ff948da33e97d3b" PRIMARY KEY ("id")
                                 )`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_8b0be371d28245da6e4f4b6187" ON "categories" ("name") `);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_420d9f679d41281f282f5bc7d0" ON "categories" ("slug") `);
        await queryRunner.query(`CREATE INDEX "IDX_88cea2dc9c31951d06437879b4" ON "categories" ("parent_id") `);
        await queryRunner.query(`CREATE TABLE "brands"
                                 (
                                     "id"          uuid                   NOT NULL DEFAULT uuid_generate_v4(),
                                     "name"        character varying(100) NOT NULL,
                                     "slug"        character varying(100) NOT NULL,
                                     "description" text,
                                     "logo_url"    character varying(255),
                                     CONSTRAINT "PK_b0c437120b624da1034a81fc561" PRIMARY KEY ("id")
                                 )`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_96db6bbbaa6f23cad26871339b" ON "brands" ("name") `);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_b15428f362be2200922952dc26" ON "brands" ("slug") `);
        await queryRunner.query(`CREATE TABLE "product_images"
                                 (
                                     "id"         uuid    NOT NULL DEFAULT uuid_generate_v4(),
                                     "url"        text    NOT NULL,
                                     "sort"       integer NOT NULL DEFAULT '0',
                                     "product_id" uuid    NOT NULL,
                                     CONSTRAINT "PK_1974264ea7265989af8392f63a1" PRIMARY KEY ("id")
                                 )`);
        await queryRunner.query(`CREATE INDEX "IDX_4f166bb8c2bfcef2498d97b406" ON "product_images" ("product_id") `);
        await queryRunner.query(`CREATE TABLE "products"
                                 (
                                     "id"          uuid                             NOT NULL DEFAULT uuid_generate_v4(),
                                     "name"        character varying(255)           NOT NULL,
                                     "description" text,
                                     "petType"     "public"."products_pettype_enum" NOT NULL,
                                     "status"      "public"."products_status_enum"  NOT NULL,
                                     "category_id" uuid                             NOT NULL,
                                     "brand_id"    uuid                             NOT NULL,
                                     CONSTRAINT "PK_0806c755e0aca124e67c0cf6d7d" PRIMARY KEY ("id")
                                 )`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_4c9fb58de893725258746385e1" ON "products" ("name") `);
        await queryRunner.query(`CREATE INDEX "IDX_0796cc4d52c1a4ea5f99da10d5" ON "products" ("petType") `);
        await queryRunner.query(`CREATE INDEX "IDX_1846199852a695713b1f8f5e9a" ON "products" ("status") `);
        await queryRunner.query(`CREATE INDEX "IDX_9a5f6868c96e0069e699f33e12" ON "products" ("category_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_1530a6f15d3c79d1b70be98f2b" ON "products" ("brand_id") `);
        await queryRunner.query(`CREATE TABLE "product_variants"
                                 (
                                     "id"         uuid                  NOT NULL DEFAULT uuid_generate_v4(),
                                     "sku"        character varying(64) NOT NULL,
                                     "product_id" uuid                  NOT NULL,
                                     "price"      numeric(10, 2)        NOT NULL DEFAULT '0.00',
                                     "attributes" jsonb                 NOT NULL DEFAULT '{}',
                                     "is_active"  boolean               NOT NULL DEFAULT true,
                                     "stock"      integer               NOT NULL DEFAULT '0',
                                     CONSTRAINT "PK_281e3f2c55652d6a22c0aa59fd7" PRIMARY KEY ("id"),
                                     CONSTRAINT "CHK_product_variants_stock_nonnegative" CHECK ("stock" >= 0)
                                 )`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_46f236f21640f9da218a063a86" ON "product_variants" ("sku") `);
        await queryRunner.query(`CREATE INDEX "IDX_6343513e20e2deab45edfce131" ON "product_variants" ("product_id") `);
        await queryRunner.query(`CREATE TABLE "order_items"
                                 (
                                     "id"         uuid           NOT NULL DEFAULT uuid_generate_v4(),
                                     "order_id"   uuid           NOT NULL,
                                     "variant_id" uuid           NOT NULL,
                                     "quantity"   integer        NOT NULL,
                                     "unit_price" numeric(10, 2) NOT NULL,
                                     "line_total" numeric(10, 2) NOT NULL,
                                     CONSTRAINT "PK_005269d8574e6fac0493715c308" PRIMARY KEY ("id")
                                 )`);
        await queryRunner.query(`CREATE INDEX "IDX_145532db85752b29c57d2b7b1f" ON "order_items" ("order_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_db2d0ea722e16e0fe8ab3bce11" ON "order_items" ("variant_id") `);
        await queryRunner.query(`CREATE TABLE "orders"
                                 (
                                     "id"               uuid                          NOT NULL DEFAULT uuid_generate_v4(),
                                     "user_id"          uuid                          NOT NULL,
                                     "status"           "public"."orders_status_enum" NOT NULL,
                                     "items_total"      numeric(10, 2)                NOT NULL DEFAULT '0.00',
                                     "shipping_total"   numeric(10, 2)                NOT NULL DEFAULT '0.00',
                                     "order_total"      numeric(10, 2)                NOT NULL DEFAULT '0.00',
                                     "shipping_address" jsonb,
                                     "comment"          text,
                                     "created_at"       TIMESTAMP WITH TIME ZONE      NOT NULL DEFAULT now(),
                                     "updated_at"       TIMESTAMP WITH TIME ZONE      NOT NULL DEFAULT now(),
                                     CONSTRAINT "PK_710e2d4957aa5878dfe94e4ac2f" PRIMARY KEY ("id")
                                 )`);
        await queryRunner.query(`CREATE INDEX "IDX_775c9f06fc27ae3ff8fb26f2c4" ON "orders" ("status") `);
        await queryRunner.query(`CREATE TABLE "users"
                                 (
                                     "id"            uuid                       NOT NULL DEFAULT uuid_generate_v4(),
                                     "email"         character varying(255)     NOT NULL,
                                     "password_hash" character varying(255)     NOT NULL,
                                     "first_name"    character varying(255)     NOT NULL,
                                     "last_name"     character varying(255)     NOT NULL,
                                     "role"          "public"."users_role_enum" NOT NULL DEFAULT 'customer',
                                     "is_active"     boolean                    NOT NULL DEFAULT true,
                                     CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id")
                                 )`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_97672ac88f789774dd47f7c8be" ON "users" ("email") `);
        await queryRunner.query(`ALTER TABLE "categories"
            ADD CONSTRAINT "FK_88cea2dc9c31951d06437879b40" FOREIGN KEY ("parent_id") REFERENCES "categories" ("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "product_images"
            ADD CONSTRAINT "FK_4f166bb8c2bfcef2498d97b4068" FOREIGN KEY ("product_id") REFERENCES "products" ("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "products"
            ADD CONSTRAINT "FK_9a5f6868c96e0069e699f33e124" FOREIGN KEY ("category_id") REFERENCES "categories" ("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "products"
            ADD CONSTRAINT "FK_1530a6f15d3c79d1b70be98f2be" FOREIGN KEY ("brand_id") REFERENCES "brands" ("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "product_variants"
            ADD CONSTRAINT "FK_6343513e20e2deab45edfce1316" FOREIGN KEY ("product_id") REFERENCES "products" ("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "order_items"
            ADD CONSTRAINT "FK_145532db85752b29c57d2b7b1f1" FOREIGN KEY ("order_id") REFERENCES "orders" ("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "order_items"
            ADD CONSTRAINT "FK_db2d0ea722e16e0fe8ab3bce111" FOREIGN KEY ("variant_id") REFERENCES "product_variants" ("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "orders"
            ADD CONSTRAINT "FK_a922b820eeef29ac1c6800e826a" FOREIGN KEY ("user_id") REFERENCES "users" ("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "orders"
            DROP CONSTRAINT "FK_a922b820eeef29ac1c6800e826a"`);
        await queryRunner.query(`ALTER TABLE "order_items"
            DROP CONSTRAINT "FK_db2d0ea722e16e0fe8ab3bce111"`);
        await queryRunner.query(`ALTER TABLE "order_items"
            DROP CONSTRAINT "FK_145532db85752b29c57d2b7b1f1"`);
        await queryRunner.query(`ALTER TABLE "product_variants"
            DROP CONSTRAINT "FK_6343513e20e2deab45edfce1316"`);
        await queryRunner.query(`ALTER TABLE "products"
            DROP CONSTRAINT "FK_1530a6f15d3c79d1b70be98f2be"`);
        await queryRunner.query(`ALTER TABLE "products"
            DROP CONSTRAINT "FK_9a5f6868c96e0069e699f33e124"`);
        await queryRunner.query(`ALTER TABLE "product_images"
            DROP CONSTRAINT "FK_4f166bb8c2bfcef2498d97b4068"`);
        await queryRunner.query(`ALTER TABLE "categories"
            DROP CONSTRAINT "FK_88cea2dc9c31951d06437879b40"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_97672ac88f789774dd47f7c8be"`);
        await queryRunner.query(`DROP TABLE "users"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_775c9f06fc27ae3ff8fb26f2c4"`);
        await queryRunner.query(`DROP TABLE "orders"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_db2d0ea722e16e0fe8ab3bce11"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_145532db85752b29c57d2b7b1f"`);
        await queryRunner.query(`DROP TABLE "order_items"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_6343513e20e2deab45edfce131"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_46f236f21640f9da218a063a86"`);
        await queryRunner.query(`DROP TABLE "product_variants"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_1530a6f15d3c79d1b70be98f2b"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_9a5f6868c96e0069e699f33e12"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_1846199852a695713b1f8f5e9a"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_0796cc4d52c1a4ea5f99da10d5"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_4c9fb58de893725258746385e1"`);
        await queryRunner.query(`DROP TABLE "products"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_4f166bb8c2bfcef2498d97b406"`);
        await queryRunner.query(`DROP TABLE "product_images"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_b15428f362be2200922952dc26"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_96db6bbbaa6f23cad26871339b"`);
        await queryRunner.query(`DROP TABLE "brands"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_88cea2dc9c31951d06437879b4"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_420d9f679d41281f282f5bc7d0"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_8b0be371d28245da6e4f4b6187"`);
        await queryRunner.query(`DROP TABLE "categories"`);
    }
}
