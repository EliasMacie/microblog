import { NextRequest } from 'next/server'
import { GetUserId } from '../../getUserId';
import { cabecalho } from '@/component/lib/cookie';
import { cookies } from 'next/headers';

export async function repost(req: Request) {
    const id = await GetUserId(req);
    const { searchParams } = new URL(req.url);
    const post_id = searchParams.get("post_id");
    const cookieStore = await cookies()
    console.log(cookieStore.get('access_token'))
    let data;

    try {
        const response = await fetch(`http://localhost:4000/post/repost/${post_id}/${id}`, {
            method: 'PUT',
            headers: {
                // ...cab,
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${cookieStore.get('access_token')?.value}`
            },
        })

        if (!response.ok){
            console.error("Erro ao repost na fronteira post:", response.statusText);
        }

         data = await response.json();
    }catch (error) {
        console.error("Erro na requisição:", error);
        return {sucesso: false, massage: error}
    }

    return data;
}