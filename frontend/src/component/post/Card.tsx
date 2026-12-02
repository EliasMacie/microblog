import { use, useEffect, useState } from 'react';
import styles from './Card.module.css'
import { useRouter } from 'next/navigation';

type props = {
    post_id: number;
    conteudo: string;
    perfil_id: number;
    username: string;
    nome: string;
    total_likes: number;
    created_at: string;
    user_liked?: boolean;
    total_comentario: number;
}



export default function Card({ post_id, conteudo, perfil_id, username, nome, total_likes, total_comentario,user_liked, created_at }:props){

    const [colorLike, setColorLike] = useState("")
    const [iconeLike, setIconeLike] = useState("bi bi-heart")
    const [likes, setLikes] = useState("")
    const router = useRouter();
    
    useEffect(() => {
        if (total_likes > 999 && total_likes < 1000000) {
            setLikes(total_likes / 1000 + "K");
        } else {
            setLikes(total_likes.toString());
        }
        if (user_liked) {
            setColorLike("#ff0000");
            setIconeLike("bi bi-heart-fill");
        }else{
            setColorLike("#737373");
            setIconeLike("bi bi-heart");
        }
    },[total_likes])

    const like = async () => {
        const response = await fetch(`/api/post?op=like&post_id=${post_id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            }
        });
        const data = await response.json();
        if (!data.sucesso){
            console.error("Error a dar like no front:", response.statusText);
        }
    }

    const postDetails = () => {
        alert("Detalhes do post")
        router.push(`/${username}/post/${post_id}`)
    }

    const goPerfil = () => {
        router.push(`/${username}/post/`)
    }

    return(
        <div className={styles.conteiner}>
            <div className={styles.perfil}>
                <div className={styles.userImage} onClick={goPerfil}></div>
            </div>
            <div className={styles.main}>
                <div className={styles.header}>
                    <div className={styles.headerInfo}>
                        <div className={styles.userInfo}>
                            <p>{nome}</p>
                            <p style={{color:"#737373", fontSize:"14px"}}>@{username}</p>
                        </div>
                        <div className={styles.dot}></div>
                        <p style={{color:"#737373"}}>{created_at}</p>
                    </div>
                    <i className="bi bi-three-dots" style={{color:"#737373"}} onClick={() => alert("Opções")}></i>
                </div>
                <div className={styles.content} onClick={postDetails}>
                    {conteudo}
                </div>
                <div className={styles.status}>
                    <div style={{display:"flex", gap:"5px", alignItems:"center"}}>
                    <i className="bi bi-chat" style={{color:"#737373", fontSize:"16px"}}></i>
                        <p style={{fontSize:"16px", color:"#737373"}}>{total_comentario}</p>
                    </div>
                    <div style={{display:"flex", gap:"5px", alignItems:"center", padding:"2px 5px", borderRadius:"5px"}}>
                        <i className="bi bi-repeat" style={{color:"#737373", fontSize:"16px"}}></i>
                        <p style={{fontSize:"16px", color:"#737373"}}>1.2K</p>
                    </div>
                    <div onClick={like} style={{display:"flex", gap:"5px", alignItems:"center"}}>
                        <i className={iconeLike} style={{color:`${colorLike}`, fontSize:"16px"}}></i>
                        <p style={{fontSize:"16px", color:`${colorLike}`}}>{likes}</p>
                    </div>
                    <div style={{display:"flex", gap:"5px", alignItems:"center"}}>
                        <i className="bi bi-reception-3" style={{ alignSelf:"flex-start", color:"#737373", fontSize:"16px"}}></i>
                        <p style={{fontSize:"16px", color:"#737373"}}>442K</p>
                    </div>
                    <i className="bi bi-bookmark" style={{fontSize:"20px", color:"#737373"}}></i>
                </div>
            </div>
        </div>
    )
}