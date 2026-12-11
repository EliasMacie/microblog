import { cookies } from "next/headers";
import { GetUserId } from "../../getUserId";

export async function verificarPerfil(req:Request) {
    const userId = await GetUserId(req)
    const { searchParams } = new URL(req.url);
    const username = searchParams.get("username");
    const cookieStore = await cookies()
    let data;

    try{
        const response = await fetch(`http://localhost:4000/perfil/verificar`,{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${cookieStore.get('access_token')?.value}`
            },
            body: JSON.stringify({
                username,
                userId
            })
        })
        data = await response.json();
        console.log(data)
        return {sucesso: true, result: data.result}
        
    }catch(error){
        console.error("error ao verficar o proprietario do perfil", error)
        return {sucesso: false, message: "erro ao verficar o proprietario do perfil"}
    }
}