'use server';

import { db } from "@/db/db";
import { jsonObjectFrom } from "kysely/helpers/sqlite";

export async function getQuestions() {
  return await db
    .selectFrom("questions")
    .selectAll()
    .execute();
}

export async function submitQuestion(qText, author) {
    console.log('submit question');
    console.log(qText);
    console.log(author);
    const result = await db
    .insertInto('questions')
    .values({
        questionText: qText,
        author: author
    })
    .execute();
    console.log(result);
}