import { type Migrations } from "rwsdk/db";
import { sql } from 'kysely'

export const migrations = {
  "001_create_questions_table": {
    async up(db) {
      return [
        await db.schema
          .createTable("questions")
          .addColumn("id", "integer", (col) => col.primaryKey().autoIncrement())
          .addColumn("questionText", "text")
          .addColumn("author", "text")
          .addColumn("upVotes", "integer", (col) => col.defaultTo(0))
          .addColumn("downVotes", "integer", (col) => col.notNull().defaultTo(0))
          .addColumn("netVotes", "integer", (col) => col.notNull().defaultTo(0))
          .addColumn("archived", "integer", (col) => col.notNull().notNull().defaultTo(0))
          .addColumn("createdAt", "text", (col) =>
            col.notNull().defaultTo(sql`CURRENT_TIMESTAMP`)
          )
          .execute()
      ]
    },
    async down(db) {
      await db.schema.dropTable('questions').ifExists().execute();
    },
  },
} satisfies Migrations;