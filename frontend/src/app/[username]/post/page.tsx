'use client'
import { useState } from 'react';
import styles from './perfil.module.css'
import { useRouter } from 'next/navigation';


export default function Post(){
    const router = useRouter()
    const [ativo, setAtivo] = useState('posts') 
    const goHome = () => {
        router.push('../home')
    }

    return(
        <div className={styles.conteiner}>
            <div className={styles.perfil}>
                <div className={styles.header}>
                    <div className={styles.back} onClick={goHome}>
                        <i className="bi bi-arrow-left" style={{fontSize: "24px"}}></i>
                    </div>
                    <div className={styles.info}>
                        <div className={styles.perfilName}>Carlos Thomas</div>
                        <div className={styles.numPost}>3 post</div>
                    </div>
                    <div className={styles.search}>
                        <i className="bi bi-search" style={{fontSize: "24px"}}></i>
                    </div>
                </div>
                <div className={styles.banner}></div>
                <div className={styles.perfilImage}></div>
                <div className={styles.follow}>
                    <div className={styles.followButton}><i className='bi bi-plus' style={{fontSize:"16px"}}></i><p style={{fontSize:"14px"}}>Seguir</p></div>
                    <div className={styles.maisOpcoes}><i className='bi bi-three-dots'></i></div>
                </div>
                <div className={styles.name}>
                    <p style={{fontSize:"20px"}}>Carlos Thomas</p>
                    <small style={{fontSize:"14px", color:"#737373"}}>@carlos2023</small>
                    <div className={styles.status}>
                        <small style={{fontSize:"14px", color:"#737373"}}><span style={{color:"black"}}>50k</span> seguidores</small>
                        <small style={{fontSize:"14px", color:"#737373"}}><span style={{color:"black"}}>12</span> seguindo</small>
                    </div>
                </div>
                <p className={styles.bio}>
                    oi, eu sou carlos, e esse é o meu perfil.
                    Bem vindo ao meu mundo
                </p>
                <nav>
                    <ul className={styles.nav}>
                        <li className={styles.navItem}><button className={ativo === 'posts'? styles.ativo : styles.navLink} onClick={(e) => (setAtivo("posts"))}>posts</button></li>
                        <li className={styles.navItem}><button className={ativo === 'comentarios'? styles.ativo : styles.navLink} onClick={(e) => (setAtivo("comentarios"))}>comentarios</button></li>
                        <li className={styles.navItem}><button className={ativo === 'reposts'? styles.ativo : styles.navLink} onClick={(e) => (setAtivo("reposts"))}>reposts</button></li>
                        <li className={styles.navItem}><button className={ativo === 'likes'? styles.ativo : styles.navLink} onClick={(e) => (setAtivo("likes"))}>likes</button></li>
                    </ul>
                </nav>
            </div>
        </div>
    )
}