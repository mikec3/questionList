'use client';

import { useState } from "react";
import styles from "./Welcome.module.css";

export const Feed = (props) => {

    console.log(props.questionList);
    console.log(props.questionList.length);

    const submitQuestion = async (questionText, author) => {
        console.log(questionText);
        console.log(author);
    }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Questions to Connect</h1>
        <p className={styles.subtitle}>
          Ask one, leave one.
        </p>
      </header>
      <main>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Ask</h2>
            {props.questionList.map((q) => (
                <div key={q.id}>
                <p >{q.questionText}</p>
                <p>
                    — {q.author}
                </p>
                
                </div>
             ))}

        </section>
                <section className={styles.section}>
          <a href="/input" className={styles.link}><h2 className={styles.sectionTitle}>Leave one</h2></a>

        </section>
      </main>
    </div>
  );
};
