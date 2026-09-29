type CommentNode = {
    id: number;
    conteudo: string;
    created_at: string;
    perfil_id: number;
    post_id: number;
    pai_id: number | null;

    children: CommentNode[];
}

export function buildCommentTree(comments: CommentNode[]) {

        const map = new Map<number, CommentNode>();

        const roots: CommentNode[] = [];

        comments.forEach(comment => {
            map.set(comment.id, {
                ...comment,
                children: [],
            });
        });

        comments.forEach(comment => {

            const node = map.get(comment.id)!;

            if (comment.pai_id === null) {

                roots.push(node);

            } else {

                const parent = map.get(comment.pai_id);

                if (parent) {
                    parent.children.push(node);
                }

            }

        });

        return roots;

    }