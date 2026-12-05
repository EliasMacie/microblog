import { Injectable } from '@nestjs/common'
import { DataSource } from 'typeorm'
import { FindPerfilPost } from './dto/find-perfil-post.dto'

@Injectable()
export class PerfilService {
    constructor(
        private readonly dataSource: DataSource
    ){}

    async findPerfilInfo(perfil_id: number){
        const sql = `CALL perfil(?, ?, NULL, NULL, NULL, NULL, NULL, NULL, NULL)`

        const params = [
            'perfil_detalhado',
            perfil_id,
        ];

        try{
            const result =  await this.dataSource.query(sql, params);
            const perfil = result[0];

            return {sucesso: true, perfil};
        }catch(error){
            console.error("erro na procura do perfil",  error)
            return {sucesso: false, message: 'Erro na procura do perfil'}
        }
    }


    async findPostPerfil(perfil_id: number){
        const sql = `CALL post(?, NULL, ?, NULL, NULL, @sucesso, @id)`

        const params = [
            'listar_por_perfil',
            perfil_id,
        ]

        try {
            const result = await this.dataSource.query(sql, params);
            const posts = result[0];

            return {sucesso: true, posts};
        }catch(error){
            console.error("erro ao listar os posts no perfil", error)
            return {sucesso: false, message: 'Erro ao listar os posts no perfil'};
        }
    }


}