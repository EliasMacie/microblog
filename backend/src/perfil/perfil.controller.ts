import { Body, Get, Controller, Param } from '@nestjs/common';
import { PerfilService } from './perfil.service';

@Controller('perfil')
export class PerfilController {
    constructor(private perfilService: PerfilService) {}

    @Get(':perfil_id')
    async findPerfil(@Param() params:any){
        return this.perfilService.findPerfilInfo(params.perfil_id)
    }

    @Get(':perfil_id/posts')
    async findPostP(@Param() params:any){
        return this.perfilService.findPostPerfil(params.perfil_id)
    }
}