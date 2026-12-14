export type Topic = {
    id: number,
    title: string,
    slug: string,
    icon: string | null
}

export type NewsItem = {
    id: number,
    title: string,
    description: string,
    url: string,
    sourceName: string,
    imageUrl: string | null,
    topicIds: number[],
    publishedAt: string,
}

export type FeedResponse = {
    data: NewsItem[],
    currentPage: number,
    lastPage: number
}

export type UpdateTopicsPayload = {
    topics: [id: number, note: string | null]
}