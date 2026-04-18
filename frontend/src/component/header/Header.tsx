import FeedNav from '../feedNav/FeedNav'
import styles from './Header.module.css'

export default function Header(){
    
    return(

        <div className={styles.conteiner}>
            <div className={styles.header}>
                <i className={`bi bi-list ${styles.icone}`}></i>
                <div className={styles.logo}>
                    Logo
                </div>
            </div>
            <FeedNav/>
        </div>
    )
}