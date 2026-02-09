import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1739090000000 implements MigrationInterface {
    name = "InitialSchema1739090000000";

    async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS "user_entity" (
                "id" SERIAL NOT NULL,
                "firstname" character varying NOT NULL,
                "lastname" character varying NOT NULL,
                "email" character varying UNIQUE NOT NULL,
                "passwordHash" character varying NOT NULL,
                "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
                "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
                CONSTRAINT "PK_user_entity" PRIMARY KEY ("id")
            )
        `);
    }

    async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE IF EXISTS "user_entity"`);
    }
}
