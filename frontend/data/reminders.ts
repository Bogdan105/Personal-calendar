type Reminder = {
    id: number,
    header: string,
    creationData: string,
    info: string
}
export const reminders: Reminder[] = [
    {
        id: 0,
        header: 'Заголовок 1',
        creationData: '18.03.2026',
        info: 'Я хотел сделать это'
    },
    {
        id: 1,
        header: 'Заголовок 2',
        creationData: '20.03.2026',
        info: 'Я хотел сделать что-то совершенно другое'
    }
]