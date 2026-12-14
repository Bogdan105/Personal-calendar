export type Topic = {
    id: string,
    slug: string,
    title: string,
    icon: string | null
}

export type NewsItem = {
    id: number,
    title: string,
    description: string,
    url: string,
    sourceName: string,
    imageUrl: string,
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