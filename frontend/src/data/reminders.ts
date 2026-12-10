type Reminder = {
    id: number,
    header: string,
    creationData: string,
    info: string
}
export const reminders: Reminder[] = [
    {
        id: 0,
        header: 'Приготовить кушать',
        creationData: '18.03.2026',
        info: 'Я хотел сделать это'
    },
    {
        id: 1,
        header: 'Прибраться в комнате',
        creationData: '20.03.2026',
        info: 'Я хотел сделать что-то совершенно другое'
    }
]