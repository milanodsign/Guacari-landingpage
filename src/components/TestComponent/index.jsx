import React from "react";
import styles from "./styles.module.css";

const TestComponent = () => {
  console.log("Styles object:", styles);

  return (
    <div className={styles.testContainer}>
      <h1 className={styles.testTitle}>Test Component</h1>
      <p className={styles.testText}>
        Si ves este texto en rojo, los CSS modules funcionan
      </p>
    </div>
  );
};

export default TestComponent;
