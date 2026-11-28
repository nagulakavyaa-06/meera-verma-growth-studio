
import React from 'react';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.root} aria-labelledby="hero-title">
      <div className={styles.copy}>
        <p className={styles.eyebrow}>CAREER &amp; BUSINESS GROWTH</p>

        <h1 id="hero-title">
          Build confidence.
          <br />
          Move forward.
        </h1>

        <p className={styles.description}>
          Practical coaching and focused tools for professionals ready for
          their next chapter.
        </p>

        <a className={styles.cta} href="#services">
          Explore programs
        </a>
      </div>

      <img
        className={styles.image}
        src="/assets/hero_illustration.webp"
        alt="Illustration of a growth-planning dashboard showing progress and guidance"
        width="600"
        height="480"
        fetchpriority="high"
      />
    </section>
  );
}
