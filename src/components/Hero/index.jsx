import React from "react";
import styles from "./styles.module.css";

const Hero = () => {
  return (
    <div className={styles.hero}>
      <h1>
        Donde nace la <span>tecnología colombiana.</span>
      </h1>
      <h2>
        Somos el primer fondo de capital de riesgo en Colombia que invierte,
        acompaña y conecta startups tecnológicas con el mundo.
      </h2>
      <div className={styles.btnContainer}>
        <button className={styles.btnBlack}>Aplica a Guacarí</button>
        <button className={styles.btnSecond}>
          Conoce cómo <br /> te impulsamos
        </button>
      </div>
    </div>
  );
};

export default Hero;
