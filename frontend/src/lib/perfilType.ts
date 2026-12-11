export interface perfil {
    id: number;
    nome: string;
    username: string;
    num_post:number;
    bio: string | null;
    foto_perfil: string | null;
    capa_perfil: string | null;
    total_seguidores: number;
    total_seguindo: number;
    privado: number;
}