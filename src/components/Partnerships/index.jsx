import React from "react";
import styles from "./styles.module.css";

const Partnerships = () => {
  // Cards vacías para las alianzas
  const partnerships = [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }];

  return (
    <section className={styles.partnerships}>
      <div className={styles.container}>
        <h2 className={styles.title}>
          Nuestras alianzas fortalecen el{" "}
          <span className={styles.highlight}>alcance</span> y las{" "}
          <span className={styles.highlight}>oportunidades</span> para las{" "}
          <span className={styles.highlight}>startups</span> que apoyamos.
        </h2>

        <div className={styles.partnershipsGrid}>
          {partnerships.map((partnership) => (
            <div key={partnership.id} className={styles.partnershipCard}>
              <div className={styles.logoContainer}>
                {/* Card vacía - lista para agregar logos más adelante */}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.indicators}>
          <div className={styles.indicator}></div>
          <div className={styles.indicator}></div>
          <div className={styles.indicator}></div>
          <div className={`${styles.indicator} ${styles.active}`}></div>
        </div>
      </div>
    </section>
  );
};

export default Partnerships;
