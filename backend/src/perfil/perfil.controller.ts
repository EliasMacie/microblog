import { Body, Get, Controller, Param } from '@nestjs/common';
import { PerfilService } from './perfil.service';

@Controller('perfil')
export class PerfilController {
    constructor(private perfilService: PerfilService) {}

    @Get(':username')
    async findPerfil(@Param() params:any){
        return this.perfilService.findPerfilInfo(params.username)
    }

    @Get(':username/posts')
    async findPostP(@Param() params:any){
        return this.perfilService.findPostPerfil(params.username)
    }
}