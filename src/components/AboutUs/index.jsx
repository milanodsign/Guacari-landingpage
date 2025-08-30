import React from "react";
import styles from "./styles.module.css";
import logo from "../../assets/images/logo.png";
import Gradient from "../Gradient";

const AboutUs = () => {
  return (
    <section className={styles.AboutUs}>
      {/* Logo and Description Section */}
      <div className={styles.container}>
        <div className={styles.logoSection}>
          <img src={logo} alt="Guacarí Capital Logo" />
        </div>
        <div className={styles.descriptionSection}>
          <p className={styles.description}>
            En Guacarí creemos firmemente que Colombia tiene el talento, la
            creatividad y la resiliencia para convertirse en un referente global
            de innovación.
          </p>
          <p className={styles.description}>
            Nuestro propósito va más allá de invertir capital: buscamos
            construir un ecosistema donde las ideas nacidas aquí crezcan,
            escalen y transformen industrias enteras.
          </p>
          <p className={styles.description}>
            Nuestra misión es financiar, formar y conectar a los emprendedores
            que están resolviendo los grandes retos de nuestro tiempo —desde la
            transformación digital hasta la sostenibilidad—, asegurando que sus
            proyectos impacten positivamente en la economía y en la vida de las
            personas, tanto en Colombia como en el resto del mundo.
          </p>
        </div>
      </div>

      {/* Vision and CTA Section */}
      <div className={styles.visionContainer}>
        <h2>
          Un país donde cada idea innovadora tenga las oportunidades, el
          respaldo y la red necesarios para alcanzar su máximo potencial sin
          fronteras.
        </h2>
        <button className={styles.ctaButton}>
          Conoce nuestro
          <br />
          compromiso
        </button>
      </div>
      <Gradient
        text1={"De la idea al mercado"}
        text2={"así te llevamos más lejos"}
      />
    </section>
  );
};

export default AboutUs;
