import { Injectable } from '@nestjs/common'
import { DataSource } from 'typeorm'

@Injectable()
export class GetUserId {
    constructor(
        private readonly dataSource: DataSource
    ){}

    async byUsername(username: string){
        const sql = `CALL getUserId(?, ?)`

        const params = [
            'username',
            username,
        ]

        try{
            const result =  await this.dataSource.query(sql, params);
            const id = result[0]?.[0]?.id ?? null;

            console.log(id)

            return id;
        }catch(error){
            console.error("erro na procura do perfil",  error)
        }
    }
}
