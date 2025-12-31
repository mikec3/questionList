
import { getQuestions } from "@/db/functions";
import { Feed } from "./Feed";

export const Home = async () => {
  const results = await getQuestions();
  console.log(results);
  // _Feel free to delete this element and its import_
  return (
    <Feed questionList = {results}/>
  )
};
