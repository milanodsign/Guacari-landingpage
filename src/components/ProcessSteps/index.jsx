import React from "react";
import styles from "./styles.module.css";
import { MdArrowOutward } from "react-icons/md";

const ProcessSteps = () => {
  const steps = [
    {
      title: "Aplica en nuestra plataforma",
      description: "Completa un formulario sencillo y seguro.",
      arrow: "→",
    },
    {
      title: "Presenta tu proyecto al comité de inversión",
      description: "Evaluamos tu propuesta con expertos en tu industria.",
      arrow: "→",
    },
    {
      title: "Recibe capital y acompañamiento",
      description:
        "Te asignamos recursos y un equipo de soporte especializado.",
      arrow: "→",
    },
    {
      title: "Escala hacia nuevos mercados",
      description: "Abrimos puertas para tu expansión local e internacional.",
      arrow: "→",
    },
  ];

  return (
    <section className={styles.processSteps}>
      <div className={styles.container}>
        <div className={styles.stepsContainer}>
          <span className={styles.lineSteps}></span>
          {steps.map((step, index) => (
            <div key={index} className={styles.step}>
              <div className={styles.stepContent}>
                <div className={styles.bullet}></div>
                <div className={styles.stepText}>
                  <h3 className={styles.stepTitle}>
                    {step.title}{" "}
                    <span className={styles.arrow}>{step.arrow}</span>
                  </h3>
                  <p className={styles.stepDescription}>{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.ctaContainer}>
          <div className={styles.ctaContent}>
            <h3 className={styles.ctaTitle}>
              Aplica ahora y<br />
              haz despegar
              <br />
              tu startup
            </h3>
            <button className={styles.ctaButton}>
              <MdArrowOutward size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSteps;
