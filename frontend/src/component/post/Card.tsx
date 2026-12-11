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
    user_reposted?: boolean;
    total_comentario: number;
    total_repost:number;
}



export default function Card({ post_id, conteudo, perfil_id, username, nome, total_likes, total_comentario, total_repost, user_liked, user_reposted, created_at }:props){

    const [colorLike, setColorLike] = useState("");
    const [iconeLike, setIconeLike] = useState("bi bi-heart");
    const [likes, setLikes] = useState("");
    const [colorRepost, SetColorRepost] = useState("");
    const [reposts, setReposts] = useState("")
    // const [iconeRepost, setIconeRepost] = useState("bi bi-heart")
    const router = useRouter();

    const [peso, setPeso] = useState("16px")
    
    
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

    useEffect(() => {
        if (total_repost > 999 && total_repost < 1000000) {
            setReposts(total_repost / 1000 + "K");
        } else {
            setReposts(total_repost.toString());
        }
        if (user_reposted) {
            SetColorRepost("green");
        }else{
            SetColorRepost("#737373");
        }
    },[total_repost])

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

    const repost = async () => {
        const reponse = await fetch(`/api/post?op=repost&post_id=${post_id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            }
        });

        const data = await reponse.json()

        if(!data.sucesso){
            console.error("Erro a fazer o reposte no front: ", reponse.statusText)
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
                            <p className={styles.nome}>{nome}</p>
                            <p className={styles.username}>@{username}</p>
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
                        <p style={{fontSize:"14px", color:"#737373"}}>{total_comentario}</p>
                    </div>
                    <div onClick={repost} style={{display:"flex", gap:"5px", alignItems:"center", padding:"2px 5px", borderRadius:"5px"}}>
                        <i className="bi bi-repeat" style={{color:`${colorRepost}`, fontSize:"16px"}}></i>
                        <p style={{fontSize:"14px", color:`${colorRepost}`}}>{reposts}</p>
                    </div>
                    <div onClick={like} style={{display:"flex", gap:"5px", alignItems:"center"}}>
                        <i className={iconeLike} style={{color:`${colorLike}`, fontSize:"16px"}}></i>
                        <p style={{fontSize:"14px", color:`${colorLike}`}}>{likes}</p>
                    </div>
                    <div style={{display:"flex", gap:"5px", alignItems:"center"}}>
                        <i className="bi bi-reception-3" style={{ alignSelf:"flex-start", color:"#737373", fontSize:"16px"}}></i>
                        <p style={{fontSize:"14px", color:"#737373"}}>442K</p>
                    </div>
                    <i className="bi bi-bookmark" style={{fontSize:"20px", color:"#737373"}}></i>
                </div>
            </div>
        </div>
    )
}