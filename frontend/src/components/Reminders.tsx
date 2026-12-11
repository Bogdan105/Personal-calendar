import styles from './Reminders.module.css'
import { reminders } from '../data/reminders'

function MainPage() {
    
    const taskStatus = true
    return (
        <ul className={styles.list}>
            {reminders.map((item) => (
                <li className={styles.item}>
                    <header className={styles.header}>
                        <h3 className={styles.title}>{item.header}</h3>
                        <p className={`${styles.status} ${!taskStatus ? styles.isOverdue : styles.isRevelant}`}>{!taskStatus ? 'Просрочено' : 'Актуально'}</p>
                    </header>
                    <article className={styles.info}>
                        <span className={styles.date}>Интервал: </span>
                        <time className={styles.date} dateTime="2026-03-18">{item.creationData}</time>-<time className={styles.date} dateTime="2026-03-20">20.03.2026</time>
                        <p className={styles.term}>Срок: 2 дня</p>
                        <p className={styles.message}>{item.info}</p>
                    </article>
                </li>
                 
            ))}
        </ul>
    )
}
export default MainPage;