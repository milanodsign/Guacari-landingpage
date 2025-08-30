import React from "react";
import styles from "./styles.module.css";
import img1 from "../../assets/images/4002.jpg";
import img2 from "../../assets/images/19524.jpg";
import img3 from "../../assets/images/2149346604.jpg";
import { MdArrowOutward } from "react-icons/md";

const EducationalResources = () => {
  const resources = [
    {
      id: 1,
      title: "Qué es un fondo de capital de riesgo y cómo aprovecharlo",
      image: img1,
    },
    {
      id: 2,
      title: "5 errores que debes evitar al buscar inversión",
      image: img2,
    },
    {
      id: 3,
      title: "Cómo preparar tu pitch para convencer a un VC",
      image: img3,
    },
  ];

  return (
    <section className={styles.educationalResources}>
      <div className={styles.container}>
        <div className={styles.textRow}>
          <div className={styles.titleSection}>
            <h2 className={styles.title}>
              Conocimiento que impulsa tu negocio
            </h2>
          </div>
          <div className={styles.descriptionSection}>
            <p className={styles.subtitle}>
              Accede a recursos exclusivos sobre inversión, crecimiento y
              escalabilidad para startups.
            </p>
            <p className={styles.highlight}>
              Porque para llegar lejos, primero hay que entender el camino.
            </p>
          </div>
        </div>

        <div className={styles.resourcesGrid}>
          {resources.map((resource) => (
            <div key={resource.id} className={styles.resourceCard}>
              <div className={styles.imageContainer}>
                <img
                  src={resource.image}
                  alt={resource.title}
                  className={styles.resourceImage}
                  loading="lazy"
                />
                <div className={styles.overlay}>
                  <h3 className={styles.resourceTitle}>{resource.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.ctaSection}>
          <button className={styles.ctaButton}>
            <span className={styles.ctaText}>
              Explora nuestros
              <br />
              recursos educativos
            </span>
            <div className={styles.iconContainer}>
              <MdArrowOutward color="var(--text-color)" size={30} />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default EducationalResources;
