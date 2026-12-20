import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_refinance_calculator" ADD COLUMN "default_down_payment" numeric DEFAULT 0;
  ALTER TABLE "_pages_v_blocks_refinance_calculator" ADD COLUMN "default_down_payment" numeric DEFAULT 0;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_refinance_calculator" DROP COLUMN "default_down_payment";
  ALTER TABLE "_pages_v_blocks_refinance_calculator" DROP COLUMN "default_down_payment";`)
}
