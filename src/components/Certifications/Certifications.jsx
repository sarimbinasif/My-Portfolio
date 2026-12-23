import styles from "./Certifications.module.css";
import certifications from "../../data/certifications.json";
import { getImageUrl } from "../../utils";

export const Certifications = () => {
  return (
    <section className={styles.container} id="certifications">
      <h2 className={styles.title}>Certifications</h2>
      <div className={styles.content}>
        <img
          src={getImageUrl("certifications/bgImage.png")}
          alt=""
          className={styles.aboutImage}
        />
        <ul className={styles.aboutItems}>
          {certifications.map(({ title, issuer, date, imageSrc }) => (
            <li key={title} className={styles.aboutItem}>
              <img src={getImageUrl(imageSrc)} alt="" />
              <div className={styles.aboutItemText}>
                <h3>{title}</h3>
                <p>{issuer ? `${issuer}, ${date}` : date}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
