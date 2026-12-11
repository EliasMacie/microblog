export type posts = {
    user_liked?: boolean;
    post_id: number;
    conteudo: string;
    perfil_id: number;
    username: string;
    nome: string;
    created_at: string;
    total_likes: number;
    total_comentario: number;
    total_repost: number;
    user_reposted?: boolean;
}