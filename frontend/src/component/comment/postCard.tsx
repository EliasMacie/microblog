
'use client'
import { useEffect, useState } from 'react';
import styles from './PostCard.module.css';
import Comment from '@/component/comment/Comment';
import { formatDate } from '@/lib/formatDate';
import { buildCommentTree } from '@/lib/buildCommentTree'

type CommentNode = {
    id: number;
    conteudo: string;
    created_at: string;
    perfil_id: number;
    post_id: number;
    pai_id: number | null;

    username: string;
    nome: string;
    total_likes: number;
    user_liked?: boolean;

    children: CommentNode[];
}

export default function PostCard({
    params,
}: {
    params: {
        username: string;
        post_id: string;
    };
}) {
    const { username, post_id } = params;
    const [comments, setComments] = useState<CommentNode[]>([]);

    const getComments = async () => {
        try{
            const response = await fetch(`/api/comment?post_id=${post_id}`, {
                method: 'GET',
                headers: {
                    'Content-type': 'application/json',
                },
            })

            if(response.ok) {
                console.log('busca feita com sucesso no fim do front')
                const data = await response.json();

                const tree = buildCommentTree(data.comments);

                setComments(data.comments);
            }
        } catch( error ) {
            console.error(error);
        }
    }

    

    useEffect (() => {
        getComments();
    }, [])

    return (
        <div className={styles.conteiner}>
            <div className={styles.header}></div>
            <div className={styles.main}>
                <div className={styles.mainHeader}>
                    <div style={{display:"flex", gap:"10px"}}>
                        <div className={styles.userImage}></div>
                        <div className={styles.userInfo}>
                            <p>duda</p>
                            <p>@{username}</p>
                        </div>
                    </div>
                    <div style={{display:"flex", gap:"10px"}}>
                        <p className={styles.follow} style={{}}>follow</p>
                        <i className={'bi bi-three-dots'}></i>
                    </div>
                </div>
                <div className={styles.mainContent}>
                    minha mae surtou pq ela quer colocar family link no meu celular e eu dei risada e falei q nao (tenho 18 anos) {post_id}
                </div>
                <div className={styles.mainInfo}>
                    <p>4:13 AM · </p> <p>May 16,</p> <p>2026 ·</p> <p><small style={{color:"black", fontWeight:"bold"}}>160.4K</small> Views</p>
                </div>
                <div className={styles.mainStatus}>
                    <div style={{display:"flex", gap:"5px", alignItems:"center"}}>
                        <i className="bi bi-chat" style={{color:"#737373"}}></i>
                        <p style={{fontSize:"12px", color:"#737373"}}>63</p>
                    </div>
                    <div style={{display:"flex", gap:"5px", alignItems:"center", padding:"2px 5px", borderRadius:"5px"}}>
                        <i className="bi bi-repeat" style={{color:"#737373"}}></i>
                        <p style={{fontSize:"12px", color:"#737373"}}>1.2K</p>
                    </div>
                    <div style={{display:"flex", gap:"5px", alignItems:"center"}}>
                        <i className={'bi bi-heart'} style={{color:``}}></i>
                        <p style={{fontSize:"12px"}}>1k</p>
                    </div>
                    <div style={{display:"flex", gap:"5px", alignItems:"center", padding:"2px 5px", borderRadius:"5px"}}>
                        <i className="bi bi-share" style={{color:"#737373"}}></i>
                        <p style={{fontSize:"12px", color:"#737373"}}>1.2K</p>
                    </div>
                    <i className="bi bi-bookmark" style={{fontSize:"21px", color:"#737373"}}></i>
                </div>
            </div>
            <div className={styles.filter}>
                <select name="" id="" style={{border:"none", margin:"0px", background:"none", height:"100%", width:"70px", padding:""}}>
                    <option value="">Relevant</option>
                    <option value="">Recent</option>
                </select>
            </div>
            <div className={styles.comment}>
                {comments.map((comment) => (
                    <Comment

                        key={comment.id}

                        comment={{
                            ...comment,

                            username:"tomas124",

                            nome:"tomas mateus",

                            total_likes:1,

                            created_at:formatDate(comment.created_at)

                        }}

                    />
                ))}
            </div>
        </div>
    )
}