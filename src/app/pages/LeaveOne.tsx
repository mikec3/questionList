
import { InputQuestion } from "./InputQuestion";
import { submitQuestion } from "@/db/functions";

export const LeaveOne = async () => {

  const handleSubmit = () => {
    console.log('handle it');
  }
  // _Feel free to delete this element and its import_
  return (
    <InputQuestion submitQuestion={submitQuestion}/>
  )
};
