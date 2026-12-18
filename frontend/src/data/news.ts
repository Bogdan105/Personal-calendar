import type { NewsItem } from "../types/api";


const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

export const newsList: NewsItem[] = [
    {
        id: 0,
        title: 'Кот залез на дерево',
        description: 'В городе Краснодар на улице Шевченко возле школы номер 56 кот залез на дерево, ученики вызвали службу спасения и МЧС спустило пушистого засранца',
        url: 'https://ggwp.com',
        sourceName: 'GGWP',
        imageUrl: 'https://alpakospb.ru/wp-content/uploads/2022/02/kak-snyat-kota-s-dereva-osobennosti-procedury_2.jpg',
        topicIds: [1],
        publishedAt: '18.12.2026',
    },
    {
        id: 1,
        title: 'В китае прошла презентация Лады Азимут',
        description: 'В Китайском городе хуйнань прошла презентация самых доисторических китайских технологий XX века - это новая Лада Азимут',
        url: 'https://suckCock.ggwp',
        sourceName: 'ChinaGeys',
        imageUrl: 'https://stpnn.ru/wp-content/uploads/2021/10/000-17.webp',
        topicIds: [5],
        publishedAt: '20.12.2026',
    }
]

export async function feathNews(): Promise<NewsItem[]> {
    if (USE_MOCK) {
        await new Promise((resolve) => setTimeout(resolve, 400))
        return newsList
    }

    const res = await fetch('/data/me')
    if (!res.ok) throw new Error('Не удалось получить новости')
    return res.json()

}