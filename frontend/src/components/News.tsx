import { useEffect, useState } from "react"
import { feathNews } from "../data/news"
import type { NewsItem } from "../types/api"
import styles from './News.module.css'



export function News() {
    const [news, setNews] = useState<NewsItem[] | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        let active = true;

        feathNews()
        .then((data) => {
            if (active) setNews(data)
        })
        .catch((err: Error) => {
            if (active) setError(err.message)
        })
        .finally(() => {
            if (active) setLoading(false)
        })
    return () => {
        active = false
    }
    }, []);

    if (loading) return <p>Загрузка новостей...</p>;
    if (error) return <p>Ошибка: {error}</p>;
    if (!news) return null;

    return (
        <article>
            <header>
                <h2>Новости</h2>
            </header>
            <ul className={styles.list}>
                {news.map((item) => (
                    <li key={item.id} className={styles.news}>
                        <img className={styles.newsImage} src={item.imageUrl} alt="" />
                        <h4 className={styles.headerItem}>{item.title}</h4>
                        <p className={styles.sourceName}>{item.sourceName}</p>
                        <p className={styles.publishedAt}>{item.publishedAt}</p>
                    </li>
                ))}
            </ul>
        </article>
    )
}