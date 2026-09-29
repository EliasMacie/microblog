export async function findCommentPost(req: Request){
    const { searchParams } = new URL(req.url)
    const post_id = searchParams.get("post_id")

    console.log("buscando comentarios do post_id:", post_id);
    try {
        const result = await fetch(`http://localhost:4000/comment/post/${post_id}`);

        console.log(result.status);

        const data = await result.json();

        console.log("Nest respondeu:", data);

        return {
            sucesso: data.sucesso,
            comments: data.comments
        };
    } catch(error){
        console.error("Erro ao buscar comentários no frontend:", error);
        return {sucesso: false, message: 'Erro ao buscar comentários no frontend'};
    }
}