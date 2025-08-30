import React from "react";
import { Link } from "react-router-dom";
import styles from "./styles.module.css";
import favicon from "../../assets/images/favicon.png";

const LoginHeader = () => {
  return (
    <header className={styles.loginHeader}>
      <div className={styles.container}>
        <Link to="/" className={styles.logoLink}>
          <div className={styles.logoContainer}>
            <img src={favicon} alt="" className={styles.logo} />
          </div>
        </Link>

        <Link to="/" className={styles.backButton}>
          Ir al Inicio
        </Link>
      </div>
    </header>
  );
};

export default LoginHeader;
