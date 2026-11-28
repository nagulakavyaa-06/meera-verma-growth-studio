
import React from 'react';
import { useState } from 'react';
import styles from './Footer.module.css';

export default function Footer() {
  const [panel, setPanel] = useState('');

  return (
    <footer className={styles.root}>
      <div className={styles.inner}>
        <p className={styles.brand}>
          MEERA VERMA <span>/</span> GROWTH STUDIO
        </p>

        <div className={styles.links}>
          <button
            type="button"
            onClick={() => setPanel(panel === 'privacy' ? '' : 'privacy')}
            aria-expanded={panel === 'privacy'}
          >
            Privacy
          </button>
          <span aria-hidden="true">|</span>
          <button
            type="button"
            onClick={() => setPanel(panel === 'contact' ? '' : 'contact')}
            aria-expanded={panel === 'contact'}
          >
            Contact
          </button>
        </div>
      </div>

      {panel && (
        <div className={styles.panel} role="region" aria-live="polite">
          <button
            type="button"
            className={styles.close}
            onClick={() => setPanel('')}
            aria-label="Close information"
          >
            ×
          </button>

          {panel === 'privacy' ? (
            <>
              <h2>Privacy</h2>
              <p>
                This demonstration form does not send or store the information
                you enter. Submitting it only displays an on-screen confirmation.
              </p>
            </>
          ) : (
            <>
              <h2>Contact</h2>
              <p>
                No public contact address was supplied for this project. Please
                use the original client-provided contact channel.
              </p>
            </>
          )}
        </div>
      )}

      <p className={styles.copyright}>
        © 2026 Meera Verma Growth Studio
      </p>
    </footer>
  );
}
