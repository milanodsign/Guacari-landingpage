import React from "react";
import styles from "./styles.module.css";
import Abraham from "../../assets/images/2149271087.jpg";
import capaNav from "../../assets/images/capaSlider.png";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const SliderMiddle = () => {
  return (
    <div className={styles.sliderMiddle}>
      <div className={styles.slideContainer}>
        <div className={styles.itemContainer}>
          <span className={styles.leyend}>
            <span className={styles.circle}></span>
            <span className={styles.caption}>
              <h2>
                Abraham
                <br />
                Casas
              </h2>
              <h3>CEO - Cofunder</h3>
            </span>
          </span>
          <img src={Abraham} alt="Abraham Casas" className={styles.img} />
        </div>
        <div className={styles.navigation}>
          <div className={styles.contBtn}>
            <button>
              <FaArrowLeft size={30} />
            </button>
            <button>
              <FaArrowRight size={30} />
            </button>
          </div>
          <img src={capaNav} alt="" />
        </div>
      </div>
      <div className={styles.textContainer}>
        <h3>
          Pasamos de una idea en papel a exportar tecnología en menos de 2 años.
        </h3>
        <p>
          Cada historia es un ejemplo del impacto real de nuestra inversión y
          acompañamiento.
        </p>
      </div>
    </div>
  );
};

export default SliderMiddle;
