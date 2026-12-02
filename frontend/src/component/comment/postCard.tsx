
'use client'
import { useEffect, useState } from 'react';
import styles from './PostCard.module.css';
import Comment from '@/component/comment/Comment';
import { formatDate } from '@/lib/formatDate';
import { useRouter } from 'next/navigation';
import { 
    buildCommentTree,
    CommentNode
} from '@/lib/buildCommentTree'
import { error } from 'console';
import { useQuery } from '@tanstack/react-query';

// type CommentNode = {
//     id: number;
//     conteudo: string;
//     created_at: string;
//     perfil_id: number;
//     post_id: number;
//     pai_id: number | null;

//     username: string;
//     nome: string;
//     total_likes: number;
//     user_liked?: boolean;

//     children: CommentNode[];
// }
type posts = {
    user_liked: boolean | undefined;
    post_id: number;
    conteudo: string;
    perfil_id: number;
    username: string;
    nome: string;
    created_at: string;
    total_likes: number;
    total_comentario: number;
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
    const router =  useRouter();
    const [colorLike, setColorLike] = useState("")
    const [iconeLike, setIconeLike] = useState("bi bi-heart")
    const [likes, setLikes] = useState("")

    const { data: post, isLoading, isError } = useQuery<posts>({
        queryKey: ['post', post_id],
        queryFn: async () => {
            const res = await fetch(`/api/post?post_id=${post_id}`);
            if (!res.ok) throw new Error(`Erro ao buscar o post: ${res.statusText}`);
            const data = await res.json();
            return data.posts[0]; // ou data.post, conforme sua API
        },
    });

    if (isLoading) return <p>Carregando...</p>;
    if (isError || !post) return <p>Post não encontrado.</p>;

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

                setComments(tree);
            }
        } catch( error ) {
            console.error(error);
        }
    }

    
    useEffect (() => {
        getComments();
    }, [])

    const goHome = () => {
        router.push('../../../home')
    }
    const goPerfil = () => {
        router.push(`/${username}/post/`)
    }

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

    useEffect(() => {
        if (post.total_likes > 999 && post.total_likes < 1000000) {
            setLikes(post.total_likes / 1000 + "K");
        } else {
            setLikes(post.total_likes.toString());
        }
        if (post.user_liked) {
            setColorLike("#ff0000");
            setIconeLike("bi bi-heart-fill");
        }else{
            setColorLike("#737373");
            setIconeLike("bi bi-heart");
        }
    },[post.total_likes])

    // key={post.post_id}
    //                 post_id={post.post_id}
    //                 conteudo={post.conteudo}
    //                 perfil_id={post.perfil_id}
    //                 username={post.username}
    //                 nome={post.nome}
    //                 user_liked={post.user_liked}
    //                 total_likes={post.total_likes}
    //                 total_comentario={post.total_comentario}
    //                 created_at={formatDate(post.created_at)}

    return (
        <>
        <div className={styles.conteiner}>
            <div className={styles.header}>
                <i className='bi bi-arrow-left' style={{fontSize:"24px"}} onClick={goHome}></i>
                <p>Post</p>
            </div>
            <div className={styles.main}>
                <div className={styles.mainHeader}>
                    <div style={{display:"flex", gap:"10px"}}>
                        <div className={styles.userImage} onClick={goPerfil}></div>
                        <div className={styles.userInfo}>
                            <p>{post.nome}</p>
                            <small style={{color:"#737373"}}>@{post.username}</small>
                        </div>
                    </div>
                    <div style={{display:"flex", gap:"10px"}}>
                        <p className={styles.follow} style={{}}>Seguir</p>
                        <i className={'bi bi-three-dots'} style={{fontSize:"16px"}}></i>
                    </div>
                </div>
                <div className={styles.mainContent}>
                    {post.conteudo}
                </div>
                <div className={styles.mainInfo}>
                    <p>4:13 AM · </p> <p>May 16,</p> <p>2026 ·</p> <p><small style={{color:"black", fontWeight:"bold"}}>160.4K</small> Views</p>
                </div>
                <div className={styles.mainStatus}>
                    <div style={{display:"flex", gap:"5px", alignItems:"center"}}>
                        <i className="bi bi-chat" style={{color:"#737373", fontSize:"16px"}}></i>
                        <p style={{fontSize:"16px", color:"#737373"}}>{post.total_comentario}</p>
                    </div>
                    <div style={{display:"flex", gap:"5px", alignItems:"center", padding:"2px 5px", borderRadius:"5px"}}>
                        <i className="bi bi-repeat" style={{color:"#737373", fontSize:"16px"}} ></i>
                        <p style={{fontSize:"16px", color:"#737373"}}>0</p>
                    </div>
                    <div onClick={like} style={{display:"flex", gap:"5px", alignItems:"center"}}>
                        <i className={iconeLike} style={{color:`${colorLike}`, fontSize:"16px"}}></i>
                        <p style={{fontSize:"16px", color:`${colorLike}`}}>{likes}</p>
                    </div>
                    <div style={{display:"flex", gap:"5px", alignItems:"center", padding:"2px 5px", borderRadius:"5px"}}>
                        <i className="bi bi-share" style={{color:"#737373", fontSize:"16px"}}></i>
                        <p style={{fontSize:"16px", color:"#737373"}}>0</p>
                    </div>
                    <i className="bi bi-bookmark" style={{fontSize:"20px", color:"#737373"}}></i>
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
                        comentario={{
                            ...comment,
                        }}
                    />
                ))}
            </div>
        </div>
        </>
    )
}