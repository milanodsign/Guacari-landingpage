import React from "react";
import { Link } from "react-router-dom";
import styles from "./styles.module.css";
import { FaInstagram, FaLinkedin, FaFacebook, FaYoutube } from "react-icons/fa";
import { MdLocationOn, MdEmail, MdPhone } from "react-icons/md";
import logoFooter from "../../assets/images/logoFooter.png";

const Footer = () => {
  const navigationLinks = [
    { name: "Inicio", href: "/" },
    { name: "Aplicar", href: "/aplica" },
    { name: "Historias", href: "/historias" },
    { name: "Blog", href: "/blog" },
    { name: "Contacto", href: "/contacto" },
  ];

  const socialLinks = [
    { icon: FaInstagram, name: "Guacarí", href: "#" },
    { icon: FaLinkedin, name: "Guacarí", href: "#" },
    { icon: FaFacebook, name: "Guacarí", href: "#" },
    { icon: FaYoutube, name: "Guacarí", href: "#" },
  ];

  const contactInfo = [
    { icon: MdLocationOn, text: "lorem ipsum dolor sit amet" },
    { icon: MdEmail, text: "correspondencia@gmail" },
    { icon: MdPhone, text: "78090038224" },
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerContent}>
          {/* Logo Section */}
          <div className={styles.logoSection}>
            <img
              src={logoFooter}
              alt="Guacarí Capital"
              className={styles.logo}
            />
          </div>

          {/* Navigation Links */}
          <div className={styles.navigationSection}>
            <nav className={styles.navigation}>
              {navigationLinks.map((link, index) => (
                <Link key={index} to={link.href} className={styles.navLink}>
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Social Media Links */}
          <div className={styles.socialSection}>
            <div className={styles.socialLinks}>
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className={styles.socialLink}
                  aria-label={`Síguenos en ${social.name}`}
                >
                  <social.icon className={styles.socialIcon} />
                  <span className={styles.socialName}>{social.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Contact Information */}
          <div className={styles.contactSection}>
            <div className={styles.contactInfo}>
              {contactInfo.map((contact, index) => (
                <div key={index} className={styles.contactItem}>
                  <contact.icon className={styles.contactIcon} />
                  <span className={styles.contactText}>{contact.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
