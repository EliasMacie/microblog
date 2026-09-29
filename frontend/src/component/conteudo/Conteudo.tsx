'use client';
import { useEffect, useState } from 'react';
import Card from '../post/Card';
import styles from './Conteudo.module.css'
import { formatDate } from "@/lib/formatDate"

type posts = {
    user_liked: boolean | undefined;
    post_id: number;
    conteudo: string;
    perfil_id: number;
    username: string;
    nome: string;
    created_at: string;
    total_likes: number;
}

export default function Conteudo(){
    const [posts, setPosts] = useState<posts[]>([]);

    const buscarPosts = async () => {
        try {
            const response = await fetch('/api/post/', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                }
            });
            if (!response.ok){
                console.error("Erro ao listar post no frontend:", response.statusText);
            }
            const data = await response.json();
            setPosts(data.posts);
        }catch(error){
            console.error("Erro ao buscar posts:", error);
        }
    }

    useEffect(() => {
        buscarPosts();
    }, [])

    return(
        <div className={styles.conteiner}>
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
                    created_at={formatDate(post.created_at)}
                />
            ))
            }
        </div>
    );
}