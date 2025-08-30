import React, { useState } from "react";
import styles from "./styles.module.css";
import communityImage from "../../assets/images/manos-con-ordenador-portatil-y-mapa-del-mundo-virtual.jpg";
import capaSlider from "../../assets/images/capaSlider.png";

const CommunityNewsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí puedes agregar la lógica para enviar el email
    console.log("Email suscrito:", email);
    setEmail("");
  };

  return (
    <section className={styles.newsletter}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.textSection}>
            <h2 className={styles.title}>
              Sé parte de la
              <br />
              comunidad Guacarí
            </h2>
            <p className={styles.description}>
              Cada mes recibirás noticias, historias de
              <br />
              fundadores, eventos y oportunidades
              <br />
              exclusivas para emprendedores
              <br />
              colombianos.
            </p>

            <form onSubmit={handleSubmit} className={styles.subscriptionForm}>
              <input
                type="email"
                placeholder="Escribe tu email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={styles.emailInput}
                required
              />
              <button type="submit" className={styles.subscribeButton}>
                Suscribirme
              </button>
            </form>

            <p className={styles.tagline}>
              La mejor manera de estar siempre un
              <br />
              paso adelante en el ecosistema startup.
            </p>
          </div>

          <div className={styles.imageSection}>
            <div className={styles.imageContainer}>
              <img
                src={communityImage}
                alt="Comunidad digital conectada"
                className={styles.communityImage}
                loading="lazy"
              />
              <img src={capaSlider} alt="" className={styles.capaSlider} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunityNewsletter;
