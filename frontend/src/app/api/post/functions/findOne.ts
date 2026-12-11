import { NextRequest } from 'next/server'
import { GetUserId } from '../../getUserId';
import { cabecalho } from '@/component/lib/cookie';
import { cookies } from 'next/headers';

export async function findOne(req: Request) {
    const {searchParams} = new URL(req.url);
    const post_id =  searchParams.get("post_id");
    const cookieStore = await cookies();
    let data;

    console.log("post id nos detalhes: ",post_id)

    try {
        const response = await fetch(`http://localhost:4000/post/detalhes/${post_id}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${cookieStore.get('access_token')?.value}`
            },
        })

        if (!response.ok){
            console.error("Erro ao listar post no frontend:", response.statusText);
        }

         data = await response.json();
         console.log(data)
         return { sucesso: true, post: data.post};
    }catch (error) {
        console.error("Erro na requisição ao buscar os posts no frontend:", error);
        return {sucesso: false, message: 'Erro ao listar os posts no frontend'};
    }
}