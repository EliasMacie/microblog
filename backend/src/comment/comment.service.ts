import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { CreateCommentDto } from './dto/create-comment.dto';

@Injectable()
export class CommentService {
    constructor(
        private readonly dataSource: DataSource,
    ){}

    async createComment(createCommentDto: CreateCommentDto){
        const sql = `CALL comentario(?, ?, ?, ?, ?, @sucesso, @id)`

        const params = [
            'criar',
            createCommentDto.commentId || null,
            createCommentDto.postId,
            createCommentDto.perfilId,
            createCommentDto.conteudo,
        ]

        await this.dataSource.query(sql, params);

        const result = await this.dataSource.query(
            'SELECT @sucesso as sucesso, @id as id'
        );

        const {sucesso, id} = result[0];

        if(!sucesso) {
            return { sucesso: false, message: 'Erro ao criar comentário'};
        }

        return { sucesso, id };

    }

    async findAll(post_id: number) {
        const sql = `CALL comentario(?, NULL, ?, NULL, NULL, @sucesso, @id)`

        const params = [
            'listar_comentario_post',
            post_id,
        ]

        try {
            const result = await this.dataSource.query(sql, params);
            const comments = result[0];

            return {sucesso: true, comments};
        }catch(error){
            console.error("erro ao listar os comentarios", error)
            return {sucesso: false, message: 'Erro ao listar os comentarios'};
        }
    }
}