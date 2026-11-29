import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

import { fillTracks } from '../seed/fillTracks'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_home_page_tracks_icon" AS ENUM('engineering', 'economics', 'science');
  CREATE TABLE "home_page_tracks_exams" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "home_page_tracks_exams_locales" (
  	"subject" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "home_page_tracks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_home_page_tracks_icon" DEFAULT 'engineering' NOT NULL
  );
  
  CREATE TABLE "home_page_tracks_locales" (
  	"name" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  ALTER TABLE "home_page_tracks_exams" ADD CONSTRAINT "home_page_tracks_exams_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page_tracks"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_page_tracks_exams_locales" ADD CONSTRAINT "home_page_tracks_exams_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page_tracks_exams"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_page_tracks" ADD CONSTRAINT "home_page_tracks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_page_tracks_locales" ADD CONSTRAINT "home_page_tracks_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page_tracks"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "home_page_tracks_exams_order_idx" ON "home_page_tracks_exams" USING btree ("_order");
  CREATE INDEX "home_page_tracks_exams_parent_id_idx" ON "home_page_tracks_exams" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "home_page_tracks_exams_locales_locale_parent_id_unique" ON "home_page_tracks_exams_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "home_page_tracks_exams_locales_parent_id_idx" ON "home_page_tracks_exams_locales" USING btree ("_parent_id");
  CREATE INDEX "home_page_tracks_order_idx" ON "home_page_tracks" USING btree ("_order");
  CREATE INDEX "home_page_tracks_parent_id_idx" ON "home_page_tracks" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "home_page_tracks_locales_locale_parent_id_unique" ON "home_page_tracks_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "home_page_tracks_locales_parent_id_idx" ON "home_page_tracks_locales" USING btree ("_parent_id");`)

  // Existing sites get the Engineering and Economics tracks filled in. A brand-new
  // database has no Home page yet; the seed script adds the tracks there.
  const home = await payload.findGlobal({ slug: 'home-page', depth: 0, req })
  if (home.hero?.title) await fillTracks(payload, req)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "home_page_tracks_exams" CASCADE;
  DROP TABLE "home_page_tracks_exams_locales" CASCADE;
  DROP TABLE "home_page_tracks" CASCADE;
  DROP TABLE "home_page_tracks_locales" CASCADE;
  DROP TYPE "public"."enum_home_page_tracks_icon";`)
}
