
export type CommentData = {
    id: number;
    conteudo: string;
    created_at: string;
    perfil_id: number;
    post_id: number;
    pai_id: number | null;
    username: string,
	nome: string,
    total_likes: number,
	user_liked: number,
    visualizacoes: number | null,
};

export type CommentNode = CommentData & {
    children: CommentNode[];
};

export function buildCommentTree(
    comments: CommentData[]
): CommentNode[] {
    const map = new Map<number, CommentNode>();
    const roots: CommentNode[] = [];

    // Criar um nó para cada comentário
    for (const comment of comments) {
        map.set(comment.id, {
            ...comment,
            children: [],
        });
    }

    // Ligar cada comentário ao respetivo pai
    for (const node of map.values()) {
        if (node.pai_id === null) {
            roots.push(node);
        } else {
            const parent = map.get(node.pai_id);

            if (parent) {
                parent.children.push(node);
            } else {
                roots.push(node);
            }
        }
    }

    return roots;
}
