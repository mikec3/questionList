'use client';

import styles from "./Welcome.module.css";

export const InputQuestion = (props) => {


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log(e.target.input.value)
    const result = await props.submitQuestion(e.target.input.value, e.target.authorInput.value);
    console.log(result);
    window.location.href = '/';
  }

  return (
        <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Questions to Connect</h1>
        <p className={styles.subtitle}>
          Leave one
        </p>
      </header>
      <main>
        <section className={styles.section}>
          <form className={styles.inputForm}
            onSubmit={handleSubmit}>
            <p> Question</p>
            <input className={styles.questionInput} name='input'></input>
            <p> Author</p>
            <input className={styles.questionInput} name='authorInput'></input>
            <button className={styles.inputButton}>Submit</button>
          </form>

        </section>
      </main>
    </div>
  )
};
