
import React from 'react';
import { useRef, useState } from 'react';
import styles from './RegistrationForm.module.css';

const initialValues = {
  name: '',
  email: '',
  program: '',
  consent: false
};

const programs = [
  'Career Clarity',
  'Career Growth',
  'Business Foundations'
];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function RegistrationForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const refs = {
    name: useRef(null),
    email: useRef(null),
    program: useRef(null),
    consent: useRef(null)
  };

  const update = (event) => {
    const { name, value, checked, type } = event.target;

    setValues((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value
    }));

    setErrors((current) => ({
      ...current,
      [name]: ''
    }));

    setSubmitted(false);
  };

  const validate = () => {
    const next = {};

    if (values.name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).';
    }

    if (!emailPattern.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }

    if (!programs.includes(values.program)) {
      next.program = 'Please choose a program.';
    }

    if (!values.consent) {
      next.consent = 'Please provide consent before submitting.';
    }

    return next;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = validate();
    setErrors(nextErrors);

    const firstInvalid = Object.keys(nextErrors)[0];

    if (firstInvalid) {
      refs[firstInvalid].current?.focus();
      return;
    }

    setSubmitted(true);
    setValues(initialValues);
    setErrors({});
  };

  return (
    <section
      id="register"
      className={styles.root}
      aria-labelledby="register-title"
    >
      <p className={styles.eyebrow}>REGISTER YOUR INTEREST</p>

      <h2 id="register-title">Take the first step today</h2>

      <p className={styles.intro}>
        Join the interest list and get an on-screen confirmation.
      </p>

      {submitted && (
        <p className={styles.success} role="status" aria-live="polite">
          Thank you for your interest. Your details were not sent or saved;
          this is a local confirmation only.
        </p>
      )}

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.fields}>
          <div className={styles.field}>
            <label htmlFor="full-name">Full name</label>
            <input
              ref={refs.name}
              id="full-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your full name"
              value={values.name}
              onChange={update}
              required
              minLength={2}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'name-error' : undefined}
            />
            {errors.name && (
              <span className={styles.error} id="name-error">
                {errors.name}
              </span>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="email">Email address</label>
            <input
              ref={refs.email}
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={values.email}
              onChange={update}
              required
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            {errors.email && (
              <span className={styles.error} id="email-error">
                {errors.email}
              </span>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="program">Program</label>
            <select
              ref={refs.program}
              id="program"
              name="program"
              value={values.program}
              onChange={update}
              required
              aria-invalid={Boolean(errors.program)}
              aria-describedby={errors.program ? 'program-error' : undefined}
            >
              <option value="">Choose a program</option>
              {programs.map((program) => (
                <option key={program} value={program}>
                  {program}
                </option>
              ))}
            </select>
            {errors.program && (
              <span className={styles.error} id="program-error">
                {errors.program}
              </span>
            )}
          </div>
        </div>

        <div className={styles.actions}>
          <div className={styles.consentWrap}>
            <label className={styles.consent} htmlFor="consent">
              <input
                ref={refs.consent}
                id="consent"
                name="consent"
                type="checkbox"
                checked={values.consent}
                onChange={update}
                required
                aria-invalid={Boolean(errors.consent)}
                aria-describedby={errors.consent ? 'consent-error' : undefined}
              />
              I consent to being contacted
            </label>

            {errors.consent && (
              <span className={styles.error} id="consent-error">
                {errors.consent}
              </span>
            )}
          </div>

          <button className={styles.submit} type="submit">
            Submit interest
          </button>
        </div>
      </form>
    </section>
  );
}
