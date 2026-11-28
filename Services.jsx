
import React from 'react';
import styles from './Services.module.css';

const services = [
  {
    title: 'Clarity',
    description: 'Define your next steps with a clear plan.',
    icon: '/assets/icon_clarity.svg'
  },
  {
    title: 'Guidance',
    description: 'Build skills with focused expert support.',
    icon: '/assets/icon_guidance.svg'
  },
  {
    title: 'Momentum',
    description: 'Track progress and keep moving forward.',
    icon: '/assets/icon_momentum.svg'
  }
];

export default function Services() {
  return (
    <section
      id="services"
      className={styles.root}
      aria-labelledby="services-title"
    >
      <p className={styles.eyebrow}>WHAT YOU WILL GAIN</p>

      <h2 id="services-title">Support that moves you</h2>

      <div className={styles.cards}>
        {services.map((service, index) => (
          <article className={styles.card} key={service.title}>
            <span className={styles.number}>{`0${index + 1}`}</span>

            <img src={service.icon} alt="" aria-hidden="true" />

            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
