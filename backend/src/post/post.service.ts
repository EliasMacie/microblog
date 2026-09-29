import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { CreatePostDto } from './dto/create-post.dto';
import { catchError } from 'rxjs';

@Injectable()
export class PostService {
    constructor(
        private readonly dataSource: DataSource,
    ){}

    async createPost(createPostDto: CreatePostDto) {
        const sql = `CALL post(?, NULL, ?, ?, NULL, @sucesso, @id)`;

        const params = [
            'criar',
            createPostDto.perfilId,
            createPostDto.conteudo,
        ];

        await this.dataSource.query(sql, params);

        const result = await this.dataSource.query(
            'SELECT @sucesso as sucesso, @id as id'
        );

        const { sucesso, id } = result[0];

        if (!sucesso) {
            return { sucesso: false, message: 'Erro ao criar post' };
        }

        return { sucesso, id };
    }

    async likePost(post_id: string, perfil_id: string) {
        const sql = `CALL dar_like(?, ?, NULL, @sucesso)`;

        const params = [
            parseInt(perfil_id),
            parseInt(post_id),
        ];

        await this.dataSource.query(sql, params);

        const result = await this.dataSource.query(
            'SELECT @sucesso as sucesso'
        );

        const { sucesso} = result[0];

        if (!sucesso) {
            return { sucesso: false, message: 'Erro ao criar post' };
        }

        return { sucesso};
    }

    async findAll(perfil_id: any) {
        const id = parseInt(perfil_id);

        if (isNaN(id)){
            return {sucesso: false, message: 'ID de perfil inválido'};
        }

        const sql = `CALL post(?, NULL, ?, NULL, NULL, @sucesso, @id)`;
        const params = [
            'listar_feed_recomendados',
            id,
        ]
        try {
            const result = await this.dataSource.query(sql, params);
            const posts = result[0];

            return {sucesso: true, posts};
        }catch(error){
            console.error("erro ao listar os posts", error)
            return {sucesso: false, message: 'Erro ao listar os posts'};
        }
    }
}