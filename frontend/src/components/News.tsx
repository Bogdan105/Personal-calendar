import { newsList } from "../data/news"
import styles from './News.module.css'



export function News() {


    return (
        <article>
            <header>
                <h2>Новости</h2>
            </header>
            <ul className={styles.list}>
                {newsList.map((news) => (
                    <li className={styles.news}>
                        <img className={styles.newsImage} src={news.imageUrl} alt="" />
                        <h4 className={styles.headerItem}>{news.title}</h4>
                        <p className={styles.sourceName}>{news.sourceName}</p>
                        <p className={styles.publishedAt}>{news.publishedAt}</p>
                    </li>
                ))}
            </ul>
        </article>
    )
}