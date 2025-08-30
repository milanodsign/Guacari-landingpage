import React from "react";
import styles from "./styles.module.css";

const Gradient = ({ text1, text2 }) => {
  return (
    <div className={styles.gradientContainer}>
      <div className={styles.gradient}>{text1}</div>
      {text2 && <h1 className={styles.subtitle}>{text2}</h1>}
    </div>
  );
};

export default Gradient;
