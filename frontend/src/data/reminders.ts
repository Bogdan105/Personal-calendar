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
        info: 'Необходимо приготовить кушать, курица, макароны'
    },
    {
        id: 1,
        header: 'Прибраться в комнате',
        creationData: '20.03.2026',
        info: 'Прибраться в комнате отца и на кухне'
    }
]