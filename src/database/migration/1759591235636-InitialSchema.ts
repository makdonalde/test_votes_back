import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1759591235636 implements MigrationInterface {
    name = 'InitialSchema1759591235636'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "idea" ("id" SERIAL NOT NULL, "title" character varying NOT NULL, "description" text NOT NULL, "votes_count" integer NOT NULL DEFAULT '0', "created_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_5096f543c484b349f5234da9d97" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "vote" ("id" SERIAL NOT NULL, "idea_id" integer NOT NULL, "ip_address" character varying NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "ideaId" integer, CONSTRAINT "UQ_9c11f96e91e5c04a39c0317eefb" UNIQUE ("idea_id", "ip_address"), CONSTRAINT "PK_2d5932d46afe39c8176f9d4be72" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "vote" ADD CONSTRAINT "FK_419bcc6e476efcfe8bea5806955" FOREIGN KEY ("ideaId") REFERENCES "idea"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "vote" DROP CONSTRAINT "FK_419bcc6e476efcfe8bea5806955"`);
        await queryRunner.query(`DROP TABLE "vote"`);
        await queryRunner.query(`DROP TABLE "idea"`);
    }

}
