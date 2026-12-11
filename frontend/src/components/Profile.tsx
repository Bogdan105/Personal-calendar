import styles from './profile.module.css'

function Profile() {


    return (
        <article className={styles.profile}>
            <header className={styles.header}>
                <img className={styles.userImage} src="" alt="" />
                <h2 className={styles.userName}>Богдан Лабарешных</h2>
            </header>
            <ul className={styles.infoList}>
                <li className={styles.infoItem}>
                    <span className={styles.label}>Место жительства:</span>
                    <span>Россия, Краснодар</span>
                </li>
                <li className={styles.infoItem}>
                    <span className={styles.label}>Дата рождения:</span>
                    <span>28 марта 2006 года</span>
                </li>
                <li className={styles.infoItem}>
                    <span className={styles.label}>Знак зодиака:</span>
                    <span>Овен</span>
                </li>
            </ul>
        </article>
    )
}

export default Profile