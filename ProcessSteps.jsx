
import React from 'react';
import styles from './ProcessSteps.module.css';

const steps = [
  'Choose the right program',
  'Share your goals',
  'Get your next-step plan'
];

export default function ProcessSteps() {
  return (
    <section
      id="process"
      className={styles.root}
      aria-labelledby="process-title"
    >
      <p className={styles.eyebrow}>HOW IT WORKS</p>

      <h2 id="process-title">Three steps to get started</h2>

      <ol className={styles.steps}>
        {steps.map((step, index) => (
          <li key={step}>
            <span>{`0${index + 1}`}</span>
            {step}
          </li>
        ))}
      </ol>
    </section>
  );
}
