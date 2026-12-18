import  styles  from './Registration.module.css'



export function Registration() {



    return (
        <article className={styles.formContainer}>
            <form className={styles.forma} action="">
                <header>
                    <h2>Регистрация</h2>
                </header>
                <div className={styles.inputContainer}>
                    <label htmlFor="name">Имя</label>
                    <input id="name" type="text" />
                </div>
                <div className={styles.inputContainer}>
                    <label htmlFor="surname">Фамилия</label>
                    <input id="surname" type="text" />
                </div>
                <div className={styles.inputContainer}>
                    <label htmlFor="email">Эл. почта</label>
                    <input id="email" type="text" />
                </div>
                <div className={styles.inputContainer}>
                    <label htmlFor="date">Дата рождения</label>
                    <input id="date" type="text" />
                </div>
                <div className={styles.inputContainer}>
                    <label htmlFor="password">Пароль</label>
                    <input id="password" type="password" />
                </div>
                <button className={styles.regButton}>Зарегистрироваться</button>
                <p>Есть аккаунт? <a href="">Войти</a></p>
            </form>
        </article>
        
    )
}

export default Registration