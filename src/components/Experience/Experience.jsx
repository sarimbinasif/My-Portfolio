import styles from "./Experience.module.css";
import experience from "../../data/experience.json";

export const Experience = () => {
  return (
    <section className={styles.container} id="experience">
      <h2 className={styles.title}>Experience</h2>
      {experience.map((job) => (
        <article key={`${job.organisation}-${job.startDate}`} className={styles.job}>
          <h3>{`${job.role}, ${job.organisation}`}</h3>
          <p>{`${job.startDate} - ${job.endDate} | ${job.domain} | ${job.location}`}</p>
          <ul>
            {job.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </article>
      ))}
    </section>
  );
};
