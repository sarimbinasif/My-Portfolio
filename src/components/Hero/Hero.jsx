import styles from "./Hero.module.css";
import { getImageUrl } from "../../utils";

export const Hero = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Hi, I am Sarim</h1>
        <p className={styles.description}>
          Software Design Engineer at Teresol, building backend services for a
          major commercial bank. I work with Java, Spring Boot and Quarkus on
          REST APIs and SQL query optimization, across monolithic and
          microservices architectures.
        </p>
        <a href="mailto:sarimbinasif12345@gmail.com" className={styles.contactBtn}>
          Contact Me
        </a>
    
        <a href="https://drive.google.com/file/d/1muOmVZP4M6PLnaHXmZYnFiAN3TmgjZa2/view?usp=drive_link" className={styles.contactBtn}>
         View Resume
        </a>
      </div>
      <img
        src={getImageUrl("hero/myImage.png")}
        alt="Sarim Asif"
        className={styles.heroImg}
      />
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
    </section>
  );
};


