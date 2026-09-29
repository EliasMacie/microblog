export class CreateCommentDto {
    perfilId!: number;
    postId!: number;
    commentId?: number;
    conteudo!: string;
}