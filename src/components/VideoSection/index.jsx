import React, { useState } from "react";
import styles from "./styles.module.css";
import { MdPlayArrow, MdPause, MdArrowOutward } from "react-icons/md";
import logovideoContainer from "../../assets/images/logoVideoContainer.png";

const VideoSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    // Aquí se agregará la lógica del video cuando esté disponible
  };

  return (
    <section className={styles.videoSection}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.logoContainer}>
            <img
              src={logovideoContainer}
              alt="Guacarí Capital"
              className={styles.logo}
            />
          </div>

          <h2 className={styles.title}>
            más que inversión, un compromiso con el futuro de Colombia.
          </h2>

          <p className={styles.description}>
            Creemos en el talento local y trabajamos para que las grandes ideas
            se desarrollen y crezcan aquí, sin tener que irse del país. Nuestro
            objetivo no es solo generar rentabilidad, sino construir un
            ecosistema fuerte y sostenible.
          </p>

          <div className={styles.ctaSection}>
            <span className={styles.ctaBrand}>
              Aplica a
              <br />
              Guacarí hoy
            </span>
            <div className={styles.iconContainer}>
              <MdArrowOutward color="var(--text-color)" size={30} />
            </div>
          </div>

          <div className={styles.videoContainer}>
            <div className={styles.videoPlayer}>
              <div className={styles.videoPlaceholder}>
                <button
                  className={styles.playButton}
                  onClick={handlePlayPause}
                  aria-label={isPlaying ? "Pausar video" : "Reproducir video"}
                >
                  {isPlaying ? (
                    <MdPause size={40} />
                  ) : (
                    <MdPlayArrow size={40} />
                  )}
                </button>
              </div>

              {/* Video element - oculto hasta que tengamos el video real */}
              <video
                className={styles.video}
                controls={false}
                style={{ display: "none" }}
              >
                {/* <source src="path/to/video.mp4" type="video/mp4" /> */}
                Tu navegador no soporta el elemento de video.
              </video>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
