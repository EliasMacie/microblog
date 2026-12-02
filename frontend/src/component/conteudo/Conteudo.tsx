'use client';
import { useEffect, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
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
    total_comentario: number;
}

const buscarPosts = async () => {
    try {
        const response = await fetch('/api/post/', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            }
        });
        if (!response.ok){
            throw new Error(`Erro ao listar post no frontend:, ${response.statusText}`)
        }
        const data = await response.json();
        return data.posts
    }catch(error){
        console.error("Erro ao buscar posts:", error);
    }
}

export default function Conteudo(){
    const qc = useQueryClient();

    const { data: posts = [], isLoading, isError } = useQuery({
        queryKey: ['posts'],
        queryFn: async () => {
            const lista = await buscarPosts();
            lista.forEach((p: posts) => qc.setQueryData(['post', String(p.post_id)], p));
            return lista;
        }
    })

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
                    total_comentario={post.total_comentario}
                    created_at={formatDate(post.created_at)}
                />
            ))
            }
        </div>
    );
}