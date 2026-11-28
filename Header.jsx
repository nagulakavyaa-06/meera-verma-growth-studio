
import React from 'react';
import { useEffect, useRef, useState } from 'react';
import styles from './Header.module.css';

const links = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'How it works' },
  { href: '#register', label: 'Join now', cta: true }
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header className={styles.root}>
      <div className={styles.inner}>
        <a
          className={styles.brand}
          href="#home"
          aria-label="Meera Verma Growth Studio home"
          onClick={closeMenu}
        >
          <img src="/assets/logo.svg" alt="Meera Verma Growth Studio" />
        </a>

        <button
          ref={toggleRef}
          className={styles.menuToggle}
          type="button"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span aria-hidden="true">{open ? '×' : '☰'}</span>
        </button>

        <nav
          ref={menuRef}
          id="primary-navigation"
          className={`${styles.nav} ${open ? styles.navOpen : ''}`}
          aria-label="Primary navigation"
        >
          {links.map(({ href, label, cta }) => (
            <a
              key={href}
              className={cta ? styles.navCta : undefined}
              href={href}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
