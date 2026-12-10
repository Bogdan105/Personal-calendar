import styles from './Reminders.module.css'
import { reminders } from '../data/reminders'

function MainPage() {
    
    const taskStatus = true
    return (
        <ul className={styles.list}>
            <li className={styles.item}>
                <header className={styles.header}>
                    <h3 className={styles.title}>Заголовок</h3>
                    <p className={`${styles.status} ${!taskStatus ? styles.isOverdue : styles.isRevelant}`}>{!taskStatus ? 'Просрочено' : 'Актуально'}</p>
                </header>
                <article className={styles.info}>
                    <span>Интервал: </span>
                    <time dateTime="2026-03-18">18.03.2026</time>-<time dateTime="2026-03-20">20.03.2026</time>
                    <p>Срок: 2 дня</p>
                    <p>Нужно сделать это и это</p>
                    <input type="checkbox" />
                </article>
            </li>
        </ul>
    )
}
export default MainPage;