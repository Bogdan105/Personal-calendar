import styles from './ProfilePreferenceToggle.module.css'
import { toggles } from '../data/toggle'
import { useEffect } from 'react'



export function ProfilePreferenceToggle() {

    return (
        <article className={styles.form}>
            <header>
                <h1>Выберите ваши интересы</h1>
            </header>
            <ul className={styles.listToggle}>
                {toggles.map((item) => (
                    <li>
                        <label htmlFor="">
                            <input type="checkbox" />
                            <span>{item.title}</span>
                        </label>
                    </li>
                ))}
                
            </ul>
        </article>
    )
}

export default ProfilePreferenceToggle