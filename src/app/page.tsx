"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import styles from "./page.module.css";

export default function Home() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    // Target date: Dec 12, 2026 (assuming current context or upcoming year)
    const target = new Date("2026-12-12T23:59:59").getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = target - now;

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className={styles.main}>
      <nav className={styles.nav}>
        <Image
          src="/images/cap1.jpeg"
          alt="Nav Logo"
          width={100}
          height={60}
          className={styles.navLogo}
        />
        <div className={styles.navLinks}>
          <a href="#hero" className={styles.navLink}>Inicio</a>
          <a href="#register" className={styles.navLink}>Registro</a>
          <a href="#prizes" className={styles.navLink}>Premios</a>
        </div>
      </nav>

      {/* 
        Section 1: Hero
        Background: Ghost character (cap2.jpeg)
        Content: Logo (cap1.jpeg) and recruitment dates
      */}
      <section id="hero" className={`${styles.section} ${styles.hero}`}>
        <div className={styles.logoContainer}>
          <Image
            src="/images/cap1.jpeg"
            alt="Warzone COD Mobile Cup Logo"
            width={800}
            height={500}
            className={styles.logo}
            priority
          />
        </div>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>INSCRÍBETE DESDE</h1>
          <p className={styles.heroSubtitle}>HASTA EL 12 DE DICIEMBRE</p>

          <div className={styles.countdown}>
            <div className={styles.countdownItem}>
              <span className={styles.countdownValue}>{timeLeft.days}</span>
              <span className={styles.countdownLabel}>Días</span>
            </div>
            <div className={styles.countdownItem}>
              <span className={styles.countdownValue}>{timeLeft.hours}</span>
              <span className={styles.countdownLabel}>Horas</span>
            </div>
            <div className={styles.countdownItem}>
              <span className={styles.countdownValue}>{timeLeft.minutes}</span>
              <span className={styles.countdownLabel}>Min</span>
            </div>
            <div className={styles.countdownItem}>
              <span className={styles.countdownValue}>{timeLeft.seconds}</span>
              <span className={styles.countdownLabel}>Seg</span>
            </div>
          </div>
        </div>
      </section>

      {/* 
        Section 2: Registration
        Background: Soldiers/Action scene (cap3.jpeg)
        Content: Call to action and action buttons
      */}
      <section id="register" className={`${styles.section} ${styles.register}`}>
        <h2 className={styles.registerTitle}>REGÍSTRATE AHORA</h2>
        <div className={styles.buttonGroup}>
          <a href="#" className={styles.btn}>REGISTRO</a>
          <a href="#prizes" className={styles.btn}>PREMIOS</a>
          <a href="#hero" className={styles.btn}>REGLAS</a>
        </div>
      </section>

      {/* 
        Section 3: Tournament Details
        Background: Primary Yellow
        Content: Tournament Poster (cap4.jpeg)
      */}
      <section id="prizes" className={`${styles.section} ${styles.prizesContainer}`}>
        <Image
          src="/images/cap4.jpeg"
          alt="Call of Duty Mobile Tournament Rewards"
          width={600}
          height={1000}
          className={styles.prizesPoster}
        />
      </section>

      {/* Footer / Extra info */}
      <footer style={{
        padding: '2rem',
        backgroundColor: '#000',
        color: 'var(--primary)',
        textAlign: 'center',
        fontWeight: '700'
      }}>
        <p>&copy; 2026 WARZONE COD MOBILE CUP - TODOS LOS DERECHOS RESERVADOS</p>
      </footer>
    </main>
  );
}
