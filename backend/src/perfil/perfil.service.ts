import { Injectable } from '@nestjs/common'
import { DataSource } from 'typeorm'
import { FindPerfilPost } from './dto/find-perfil-post.dto'
import { GetUserId } from 'src/functions/services/getUserId';
import { VerificarPerfilDto } from './dto/verficar-perfil.dto';


@Injectable()
export class PerfilService {
    constructor(
        private readonly dataSource: DataSource,
        private readonly getUserId: GetUserId
    ){}

    async verificarPerfil(verficarPerfilDto: VerificarPerfilDto){

        const perfilId = await this.getUserId.byUsername(verficarPerfilDto.username)
        const visualizadorId = verficarPerfilDto.userId;
        if(perfilId == visualizadorId){
            return {result: true}
        }else{
            return {result: false}
        }
    }

    async findPerfilInfo(username: string){
        const userId = await this.getUserId.byUsername(username)
        const sql = `CALL perfil(?, ?, NULL, NULL, NULL, NULL, NULL, NULL, NULL)`

        const params = [
            'perfil_detalhado',
            userId,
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


    async findPostPerfil(username: string){
        const userId = await this.getUserId.byUsername(username)

        const sql = `CALL post(?, NULL, ?, NULL, NULL, @sucesso, @id)`

        const params = [
            'listar_por_perfil',
            userId,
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