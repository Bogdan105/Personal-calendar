import styles from './profile.module.css'

function Profile() {


    return (
        <article>
            {/* Аватар пользователя */}
            <img className={styles.userImage} src="" alt="" />
            {/* Имя пользователя */}
            <h2></h2>
            {/* Информация о пользователе */}
            <p>Росссия, Краснодар</p>
            <p>Родился 28 марта 2006 года</p>
            <p>Знак зодиака: Овен</p>
        </article>
    )
}

export default Profile