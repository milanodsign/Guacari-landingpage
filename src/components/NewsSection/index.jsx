import React from "react";
import styles from "./styles.module.css";
import {
  MdArrowForward,
  MdVisibility,
  MdComment,
  MdShare,
} from "react-icons/md";
import imgCard from "../../assets/images/17975.jpg";
import capaCard from "../../assets/images/capaSecondary.png";

const NewsSection = () => {
  const newsArticles = [
    {
      id: 1,
      date: "21 de agosto de 2025",
      title: "La inversión en tecnología en Latinoamérica crece un 30%",
      image: imgCard, // Reemplaza con la ruta real
      views: "1.5M",
      comments: "35K",
      shares: "35K",
    },
    {
      id: 2,
      date: "21 de agosto de 2025",
      title: "Guía para startups que buscan su primera ronda de inversión",
      image: imgCard, // Reemplaza con la ruta real
      views: "1.5M",
      comments: "35K",
      shares: "36K",
    },
    {
      id: 3,
      date: "21 de agosto de 2025",
      title: "Caso de éxito: de Bogotá a Silicon Valley con Guacarí",
      image: imgCard, // Reemplaza con la ruta real
      views: "1.5M",
      comments: "35K",
      shares: "35K",
    },
  ];

  return (
    <section className={styles.newsSection}>
      <div className={styles.container}>
        <h2 className={styles.title}>
          Lo último en el ecosistema emprendedor contenido:
        </h2>

        <div className={styles.newsGrid}>
          {newsArticles.map((article) => (
            <div key={article.id} className={styles.newsCard}>
              <img src={capaCard} alt="" className={styles.capaSecondary} />
              <div className={styles.imageContainer}>
                <div className={styles.imagePlaceholder}>
                  <img
                    src={article.image}
                    alt={article.title}
                    className={styles.newsImage}
                  />
                </div>
              </div>

              <div className={styles.cardContent}>
                <span className={styles.date}>{article.date}</span>
                <h3 className={styles.articleTitle}>{article.title}</h3>

                <div className={styles.stats}>
                  <div className={styles.stat}>
                    <MdVisibility className={styles.statIcon} />
                    <span className={styles.statValue}>{article.views}</span>
                  </div>
                  <div className={styles.stat}>
                    <MdComment className={styles.statIcon} />
                    <span className={styles.statValue}>{article.comments}</span>
                  </div>
                  <div className={styles.stat}>
                    <MdShare className={styles.statIcon} />
                    <span className={styles.statValue}>{article.shares}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.viewAllSection}>
          <button className={styles.viewAllButton}>
            <span>Ver todas las noticias</span>
            <MdArrowForward size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
