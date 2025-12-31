import { db } from "@/db/db"

export default async () => {
  console.log("… Seeding questionList DB")
  await db.deleteFrom("questions").execute()

  await db
    .insertInto("questions")
    .values([
      { questionText: "What are you waiting for?" , author: "Mike C" },
    ])
    .execute()

  console.log("✔ Finished seeding questionList DB 🌱")
}