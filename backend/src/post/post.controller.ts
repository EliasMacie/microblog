import { Body, Controller, Get, Param, Post, Put, UseGuards } from '@nestjs/common';
import { PostService } from './post.service';
import { CreatePostDto } from './dto/create-post.dto';
import { AuthGuard } from '../auth/auth.guard'

@Controller('post')
export class PostController {
    constructor(private postService: PostService) {}

    @UseGuards(AuthGuard)
    @Post()
    async createPost(@Body() createPostDto: CreatePostDto) {
        return this.postService.createPost(createPostDto);
    }

    @UseGuards(AuthGuard)
    @Put('like/:post_id/:perfil_id')
    async likePost(@Param() params:any){
        return this.postService.likePost(params.post_id, params.perfil_id);
    }

    @Put('repost/:post_id/:perfil_id')
    async repostPost(@Param() params:any){
        return this.postService.repostPost(params.post_id, params.perfil_id);
    }
    //feed de recomendação para usuarios autenticados
    @Get('rec_auth/:perfil_id')
    async findAll(@Param() params:any) {
        return this.postService.findAll(params.perfil_id)
    }

    @Get('detalhes/:post_id')
    async findOne(@Param() params:any) {
        return this.postService.findOne(params.post_id)
    }
}