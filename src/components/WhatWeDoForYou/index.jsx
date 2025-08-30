import React from "react";
import styles from "./styles.module.css";
import { MdArrowOutward } from "react-icons/md";
import icon1 from "../../assets/images/icon1.png";
import icon2 from "../../assets/images/icon2.png";
import icon3 from "../../assets/images/icon3.png";
import icon4 from "../../assets/images/icon4.png";
import Gradient from "../Gradient";

const WhatWeDoForYou = () => {
  const data = [
    {
      icon: icon1,
      title: "Inversión inteligente",
      description:
        "Capital diseñado para acelerar el crecimiento de startups con alto potencial, adaptado a sus necesidades y etapa de desarrollo.",
    },
    {
      icon: icon2,
      title: "Acompañamiento integral",
      description:
        "No solo te financiamos: te damos soporte legal, financiero y de marketing para que avances con seguridad y estrategia.",
    },
    {
      icon: icon3,
      title: "Red internacional",
      description:
        "Conectamos tu proyecto con mentores y aliados globales para que tu idea trascienda fronteras.",
    },
    {
      icon: icon4,
      title: "Plataforma ágil",
      description:
        "Un sistema de aplicación directo desde la web, pensado para que tu postulación sea clara, rápida y sin barreras innecesarias.",
    },
  ];
  return (
    <div className={styles.whatWeDoForYou}>
      <div className={styles.container}>
        {/* Left Section - Title and CTA */}
        <div className={styles.leftSection}>
          <h1>
            Lo que <br /> hacemos <br /> por ti
          </h1>
          <div className={styles.ctaSection}>
            <h2>
              Postula tu startup ahora <br /> y da el siguiente paso
            </h2>
            <span className={styles.iconChevronUp}>
              <MdArrowOutward color="var(--primary-color)" size={24} />
            </span>
          </div>
        </div>

        {/* Right Section - Items */}
        <div className={styles.rightSection}>
          {data.map((item, i) => (
            <div className={styles.item} key={i}>
              <div className={styles.iconContainer}>
                <img src={item.icon} alt={item.title} />
              </div>
              <div className={styles.contentContainer}>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Gradient
        text1={"Historias que inspiran"}
        text2={"fundadores respaldados"}
      />
    </div>
  );
};

export default WhatWeDoForYou;
