import { cookies } from "next/headers";

export async function findPostPerfil(req: Request){
    const { searchParams } = new URL(req.url);
    const username = searchParams.get("username");
    const cookieStore = await cookies()

    console.log(username)
    let data;

    try{
        const response = await fetch(`http://localhost:4000/perfil/${username}/posts`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${cookieStore.get('access_token')?.value}`
            },
        })
        data = await response.json();
        return {sucesso: data.sucesso, posts:data.posts}

    }catch (error) {
        console.error("Erro na requisição:", error);
        return {sucesso: false, message:"Erro ao buscar os posts do perfil"}
    }
        
}