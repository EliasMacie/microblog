'use client'

import { useEffect, useState } from 'react';
import styles from './Comment.module.css'
import { useRouter } from 'next/navigation';
import { CommentNode } from '@/lib/buildCommentTree'
import { formatDate } from '@/lib/formatDate';

export default function Comment({
    comentario,
    isReply = false
}:{
    comentario: CommentNode,
    isReply?: boolean
}){

    const {
        post_id,
        conteudo,
        username,
        nome,
        total_likes,
        user_liked,
        created_at,
        children
    } = comentario;

    const [colorLike, setColorLike] = useState("#737373")
    const [iconeLike, setIconeLike] = useState("bi bi-heart")
    const [likes, setLikes] = useState("")

    const router = useRouter();

    useEffect(() => {
        if(total_likes > 999 && total_likes < 1000000){
            setLikes(total_likes / 1000 + "K");
        } else {
            setLikes(total_likes.toString());
        }

        if(user_liked){
            setColorLike("#ff0000");
            setIconeLike("bi bi-heart-fill");
        } else {
            setColorLike("#737373");
            setIconeLike("bi bi-heart");
        }
    },[total_likes, user_liked])

    const postDetails = () => {
        router.push(`/${username}/post/${post_id}`)
    }

    const temFilhos = children.length > 0;

    return(
        <div className={`${styles.thread} ${isReply ? styles.reply : styles.root}`}>

            {/* linha do comentário */}
            <div className={styles.row}>
                <div className={styles.perfil1}>
                    <div className={styles.userImage}></div>
                    {temFilhos && <div className={styles.linha}></div>}
                </div>

                <div className={styles.main}>
                    <div className={styles.header}>
                        <div className={styles.headerInfo}>
                            <div className={styles.userInfo}>
                                <p>{nome}</p>
                                <p style={{color:"#737373", fontSize:"14px"}}>@{username}</p>
                            </div>
                            <div className={styles.dot}></div>
                            <p className={styles.date} style={{color:"#737373"}}>
                                {formatDate(created_at)}
                            </p>
                        </div>
                        <i className="bi bi-three-dots" style={{color:"#737373", fontSize:"16px"}}></i>
                    </div>

                    <div className={styles.content} onClick={postDetails}>
                        {conteudo}
                    </div>

                    <div className={styles.mainStatus}>
                        <div style={{display:"flex", gap:"5px", alignItems:"center"}}>
                            <i className="bi bi-chat" style={{color:"#737373", fontSize:"16px"}}></i>
                            <p style={{fontSize:"16px", color:"#737373"}}>63</p>
                        </div>
                        <div style={{display:"flex", gap:"5px", alignItems:"center"}}>
                            <i className="bi bi-repeat" style={{color:"#737373", fontSize:"16px"}}></i>
                            <p style={{fontSize:"16px", color:"#737373"}}>1.2K</p>
                        </div>
                        <div style={{display:"flex", gap:"5px", alignItems:"center"}}>
                            <i className={iconeLike} style={{color:colorLike}}></i>
                            <p style={{fontSize:"16px", color:colorLike}}>{likes}</p>
                        </div>
                        <i className="bi bi-bookmark" style={{fontSize:"20px", color:"#737373"}}></i>
                    </div>
                </div>
            </div>

            {/* respostas */}
            {temFilhos && (
                <div className={styles.replies}>
                    {children.map(child => (
                        <Comment key={child.id} comentario={child} isReply />
                    ))}
                </div>
            )}
        </div>
    )
}