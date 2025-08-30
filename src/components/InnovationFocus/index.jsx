import React from "react";
import styles from "./styles.module.css";
import icon5 from "../../assets/images/icon5.png";
import icon6 from "../../assets/images/icon6.png";
import icon7 from "../../assets/images/icon7.png";
import icon8 from "../../assets/images/icon8.png";
import icon9 from "../../assets/images/icon9.png";
import icon10 from "../../assets/images/icon10.png";

const InnovationFocus = () => {
  const industries = [
    {
      icon: icon5,
      title: "Fintech",
      id: "fintech",
    },
    {
      icon: icon6,
      title: "IA y Big Data",
      id: "ia-bigdata",
    },
    {
      icon: icon7,
      title: "EdTech",
      id: "edtech",
    },
    {
      icon: icon8,
      title: "Agrotech",
      id: "agrotech",
    },
    {
      icon: icon9,
      title: "HealthTech",
      id: "healthtech",
    },
    {
      icon: icon10,
      title: "Energías limpias",
      id: "energias-limpias",
    },
  ];

  return (
    <section className={styles.innovationFocus}>
      <div className={styles.container}>
        <h2 className={styles.title}>
          Nos enfocamos donde la innovación
          <br />
          marca la diferencia
        </h2>

        <div className={styles.industriesGrid}>
          {industries.map((industry) => (
            <div
              key={industry.id}
              className={`${styles.industryCard} ${styles[industry.id]}`}
            >
              <div className={styles.iconContainer}>
                <img
                  src={industry.icon}
                  alt={industry.title}
                  className={styles.icon}
                />
              </div>
              <h3 className={styles.industryTitle}>{industry.title}</h3>
            </div>
          ))}
        </div>

        <p className={styles.description}>
          Buscamos startups con soluciones escalables que impacten
          <br />
          positivamente en su industria.
        </p>
      </div>
    </section>
  );
};

export default InnovationFocus;
