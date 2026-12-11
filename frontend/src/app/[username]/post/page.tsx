'use client'
import { useEffect, useState } from 'react';
import styles from './perfil.module.css'
import { useParams, useRouter } from 'next/navigation';
import Card from '@/component/post/Card';
import { posts } from '@/lib/postType';
import { perfil } from '@/lib/perfilType';
import { Cagliostro } from 'next/font/google';
import { formatDate } from '@/lib/formatDate';
import { verificarPerfil } from '@/app/api/perfil/functions/verificarPerfil';
import { getApelido } from '@/lib/getApelido';


export default function Post(){
    const router = useRouter()
    const [ativo, setAtivo] = useState('posts')
    const [perfil, setPerfil] = useState<perfil>();
    const [posts, setPosts] = useState<posts[]>([])
    const [own, setOwn] = useState(false)

    const params = useParams<{ username: string }>();
    const username = params.username;

    const goHome = () => {
        router.push('../home')
    }

    const fetchPerfil = async () => {
        try{
            const response = await fetch(`/api/perfil?op=perfil&username=${username}`,{
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            
            if(response.ok){
                const data = await response.json();
                setPerfil(data.perfil[0]);
            }
        }catch(error){
            console.error("Erro ao fazer a requisição dos dados do perfio", error)
        }
    }

    const verificarPerfil = async () => {
        try{
            const response = await fetch(`/api/perfil?op=verificar&username=${username}`,{
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            
            if(response.ok){
                const data = await response.json();
                console.log("Resposta da API:", data);
                setOwn(data.result);
            }
        }catch(error){
            console.error("Erro ao fazer a requisição dos dados do perfio", error)
        }
    }

    const fetchPostPerfil = async () => {
        try{
            const response = await fetch(`/api/perfil?op=${ativo}&username=${username}`,{
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            
            if(response.ok){
                const data = await response.json();
                setPosts(data.posts)
            }
        }catch(error){
            console.error("Erro ao fazer a requisição")
        }
    }
    
    useEffect(() => {
        fetchPostPerfil();
    }, [ativo]);
    useEffect(() => {
        fetchPerfil();
        verificarPerfil()
    }, []);

    return(
        <div className={styles.conteiner}>
            <div className={styles.perfil}>
                <div className={styles.header}>
                    <div className={styles.back} onClick={goHome}>
                        <i className="bi bi-arrow-left" style={{fontSize: "24px"}}></i>
                    </div>
                    <div className={styles.info}>
                        <div className={styles.perfilName}>{getApelido(perfil?.nome?? "")}</div>
                        <div className={styles.numPost}>{perfil?.num_post} posts</div>
                    </div>
                    <div className={styles.search}>
                        <i className="bi bi-search" style={{fontSize: "24px"}}></i>
                    </div>
                </div>
                <div className={styles.banner}></div>
                <div className={styles.perfilImage}></div>
                <div className={styles.follow}>
                    {own? 
                        (<div className={styles.editButton}><i className='bi bi-pencil' style={{fontSize:"16px"}}></i><p style={{fontSize:"16px"}}>Editar</p></div>)
                        :
                        (<div className={styles.followButton}><i className='bi bi-plus' style={{fontSize:"16px"}}></i><p style={{fontSize:"16px"}}>Seguir</p></div>)
                    }
                    <div className={styles.maisOpcoes}><i className='bi bi-three-dots'></i></div>
                </div>
                <div className={styles.name}>
                    <p style={{fontSize:"20px", fontWeight:"bold"}}>{perfil?.nome}</p>
                    <small style={{fontSize:"16px", color:"#737373", marginTop:"3px"}}>@{perfil?.username}</small>
                    <div className={styles.status}>
                        <small style={{fontSize:"14px", color:"#737373"}}><span style={{color:"black"}}>{perfil?.total_seguidores}</span> seguidores</small>
                        <small style={{fontSize:"14px", color:"#737373"}}><span style={{color:"black"}}>{perfil?.total_seguindo}</span> seguindo</small>
                    </div>
                </div>
                <p className={styles.bio}>
                    {perfil?.bio}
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
            <div className={styles.cards}>
                {posts.map((post) => (
                    <Card 
                        key={post.post_id}
                        post_id={post.post_id}
                        conteudo={post.conteudo}
                        perfil_id={post.perfil_id}
                        username={post.username}
                        nome={post.nome}
                        user_liked={post.user_liked}
                        total_likes={post.total_likes}
                        total_comentario={post.total_comentario}
                        total_repost={post.total_repost}
                        user_reposted={post.user_reposted}
                        created_at={formatDate(post.created_at)}
                    />
                ))}
            </div>
            
        </div>
    )
}