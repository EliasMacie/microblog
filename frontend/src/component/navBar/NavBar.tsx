'use client'
import Link from "next/link";
import styles from "./NavBar.module.css"
import { useState } from "react";

export default function NavBar(){
    const [ativo, setAtivo] = useState('home')
    return(
        <>
            <nav className={styles.navBar}>
                <ul className={styles.navList}>
                    <li className={styles.navItem}><Link href={'./'} className={styles.navLink}><i className={ativo === 'home'? "bi bi-house" : "bi bi-house-fill"} style={{fontSize:"24px"}}></i></Link></li>
                    <li className={styles.navItem}><Link href={'./'} className={styles.navLink}><i className={ativo === 'home'? "bi bi-search" : "bi bi-search"} style={{fontSize:"24px"}}></i></Link></li>
                    <li className={styles.navItem}><Link href={'./'} className={styles.navLink}><i className={ativo === 'home'? "bi bi-plus-circle" : "bi plus-circle-fill"} style={{fontSize:"24px"}}></i></Link></li>
                    <li className={styles.navItem}><Link href={'./'} className={styles.navLink}><i className={ativo === 'home'? "bi bi-heart" : "bi bi-heart-fill"} style={{fontSize:"24px"}}></i></Link></li>
                    <li className={styles.navItem}><Link href={'./'} className={styles.navLink}><i className={ativo === 'home'? "bi bi-bell" : "bi bi-bell-fill"} style={{fontSize:"24px"}}></i></Link></li>
                </ul>
            </nav>
        </>
    )
}