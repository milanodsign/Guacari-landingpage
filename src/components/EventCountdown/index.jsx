import React, { useState, useEffect } from "react";
import styles from "./styles.module.css";

const EventCountdown = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 7,
    hours: 22,
    minutes: 53,
    seconds: 56,
  });

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;

        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else if (days > 0) {
          days--;
          hours = 23;
          minutes = 59;
          seconds = 59;
        }

        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className={styles.eventCountdown}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.textSection}>
            <h2 className={styles.title}>Vive la experiencia Guacarí</h2>
            <p className={styles.subtitle}>
              Participa en nuestro próximo evento
            </p>
          </div>

          <div className={styles.eventSection}>
            <div className={styles.eventCard}>
              <div className={styles.eventHeader}>
                <span className={styles.eventName}>Nombre evento</span>
                <span className={styles.eventDate}>Agosto 31, 9:00 am</span>
              </div>

              <div className={styles.countdownSection}>
                <p className={styles.countdownLabel}>Inicia en:</p>

                <div className={styles.countdown}>
                  <div className={styles.timeUnit}>
                    <span className={styles.timeNumber}>{timeLeft.days}</span>
                    <span className={styles.timeLabel}>días</span>
                  </div>
                  <div className={styles.timeUnit}>
                    <span className={styles.timeNumber}>{timeLeft.hours}</span>
                    <span className={styles.timeLabel}>horas</span>
                  </div>
                  <div className={styles.timeUnit}>
                    <span className={styles.timeNumber}>
                      {timeLeft.minutes}
                    </span>
                    <span className={styles.timeLabel}>min</span>
                  </div>
                  <div className={styles.timeUnit}>
                    <span className={styles.timeNumber}>
                      {timeLeft.seconds}
                    </span>
                    <span className={styles.timeLabel}>seg</span>
                  </div>
                </div>

                <p className={styles.ticketInfo}>
                  Obtén tu entrada antes de que se agoten
                </p>

                <button className={styles.assistButton}>Asistir</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventCountdown;
