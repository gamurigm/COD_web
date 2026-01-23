"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import styles from "./page.module.css";
import { supabase } from "@/lib/supabase";
import { FormEvent } from "react";

export default function Home() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ full_name: '', cedula: '', mail: '' });
  const [status, setStatus] = useState({ loading: false, message: '', type: '' });

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();
    setStatus({ loading: true, message: '', type: '' });

    try {
      const { error } = await supabase
        .from('profiles')
        .insert([formData]);

      if (error) throw error;

      setStatus({ loading: false, message: '¡Registro exitoso!', type: 'success' });
      setTimeout(() => {
        setIsModalOpen(false);
        setFormData({ full_name: '', cedula: '', mail: '' });
        setStatus({ loading: false, message: '', type: '' });
      }, 2000);
    } catch (error: any) {
      setStatus({ loading: false, message: 'Error: ' + error.message, type: 'error' });
    }
  };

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
          {/* cap1.png is the background, removing duplicate foreground image */}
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

        {/* User requested png at the bottom of first image */}
        <div className={styles.heroFooterImage}>
          <Image
            src="/images/fondoa-removebg.png"
            alt="Fondo Decorativo"
            width={1200}
            height={400}
            className={styles.footerImg}
          />
        </div>
      </section>

      {/* 
        Section 2: Registration
        Background: Soldiers/Action scene (cap2.jpeg)
      */}
      <section id="register" className={`${styles.section} ${styles.register}`}>
        <h2 className={styles.registerTitle}>REGÍSTRATE AHORA</h2>
        <div className={styles.buttonGroup}>
          <button onClick={() => setIsModalOpen(true)} className={styles.btn}>REGISTRO</button>
          <a href="#prizes" className={styles.btn}>PREMIOS</a>
          <a href="#hero" className={styles.btn}>REGLAS</a>
        </div>

        {/* Modal Registration Form */}
        {isModalOpen && (
          <div className={styles.modalOverlay}>
            <div className={styles.modalContent}>
              <button className={styles.closeBtn} onClick={() => setIsModalOpen(false)}>X</button>

              <h3 className={styles.modalTitle}>REGISTRO JUGADOR</h3>

              <form onSubmit={handleRegister} className={styles.registerForm}>
                <div className={styles.inputGroup}>
                  <label>Nombre Completo</label>
                  <input
                    type="text"
                    required
                    value={formData.full_name}
                    onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                    placeholder="Ej. Juan Pérez"
                  />
                </div>

                <div className={styles.inputGroup}>
                  <label>Cédula</label>
                  <input
                    type="text"
                    required
                    value={formData.cedula}
                    onChange={(e) => setFormData({ ...formData, cedula: e.target.value })}
                    placeholder="1712345678"
                  />
                </div>

                <div className={styles.inputGroup}>
                  <label>Correo Electrónico</label>
                  <input
                    type="email"
                    required
                    value={formData.mail}
                    onChange={(e) => setFormData({ ...formData, mail: e.target.value })}
                    placeholder="juan@ejemplo.com"
                  />
                </div>

                {status.message && (
                  <p className={status.type === 'error' ? styles.errorMsg : styles.successMsg}>
                    {status.message}
                  </p>
                )}

                <button type="submit" disabled={status.loading} className={styles.submitBtn}>
                  {status.loading ? 'ENVIANDO...' : 'REGISTRARSE'}
                </button>
              </form>
            </div>
          </div>
        )}
      </section>

      {/* 
        Section 3: Tournament Details
        Background: Primary Yellow (cap3.jpeg as poster or background)
      */}
      <section id="prizes" className={`${styles.section} ${styles.prizesContainer}`}>
        <Image
          src="/images/cap3.jpeg"
          alt="Call of Duty Mobile Tournament Rewards"
          width={800}
          height={1200}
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
