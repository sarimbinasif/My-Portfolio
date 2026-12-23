import styles from "./SE.module.css"
import skills from "../../data/skills.json"
import { getImageUrl } from "../../utils"
import history from "../../data/history.json"

export const SE = () => {
    return (
        <section className={styles.container} id="skillsandeducation">
            <h2  className={styles.title}>Skills & Education</h2>
            <div  className={styles.content}>
                <div  className={styles.skills}>
                    {skills.map(({ category, items }) => (
                        <div key={category}>
                            <h3>{category}</h3>
                            <ul className={styles.skillList}>
                                {items.map((item) => (
                                    <li key={item} className={styles.skill}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                <ul  className={styles.history}>
                    {
                        history.map((historyItem, id) => {
                            return <li key={id}  className={styles.historyItem}>
                                <img
                                    src={getImageUrl(historyItem.imageSrc)}
                                    alt={`${historyItem.organisation} Logo`}></img>

                                <div className={styles.historyItemDetails}>
                                    <h3>{`${historyItem.role}, ${historyItem.organisation}`}</h3>
                                    <p>{`${historyItem.startDate} - ${historyItem.endDate}`}</p>
                                    <ul>
                                        {historyItem.experiences.map((experience, id) => {
                                            return <li key={id}>{experience}</li>;
                                        })}
                                    </ul>
                                </div>

                            </li>
                        })
                    }
                </ul>
            </div>
           
        </section>
    )
}