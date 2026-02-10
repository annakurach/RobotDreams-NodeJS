import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddIdempotencyKeyToOrder1770330961802 implements MigrationInterface {
    name = 'AddIdempotencyKeyToOrder1770330961802';

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "orders" ADD "idempotency_key" character varying`);
        await queryRunner.query(
            `CREATE UNIQUE INDEX "IDX_59d6b7756aeb6cbb43a093d15a" ON "orders" ("idempotency_key") `,
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "public"."IDX_59d6b7756aeb6cbb43a093d15a"`);
        await queryRunner.query(`ALTER TABLE "orders" DROP COLUMN "idempotency_key"`);
    }
}
