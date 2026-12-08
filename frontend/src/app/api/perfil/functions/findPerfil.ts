import { cookies } from "next/headers";

export async function findPerfil(req: Request){
    const { searchParams } = new URL(req.url);
    const username = searchParams.get("username");
    const cookieStore = await cookies()
    let data;

    try{
        const response = await fetch(`http://localhost:4000/perfil/${username}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${cookieStore.get('access_token')?.value}`
            },
        })
        data = await response.json();
        console.log(data)
        return {sucesso: data.sucesso, perfil:data.perfil}

    }catch (error) {
        console.error("Erro na requisição:", error);
        return {sucesso: false, message:"Erro ao buscar os dados do perfil"}
    }       
}