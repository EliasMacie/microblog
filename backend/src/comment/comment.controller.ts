import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common'
import { CommentService } from './comment.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { AuthGuard } from '../auth/auth.guard';

@Controller('comment')
export class CommentController {
    constructor(private commentService: CommentService) {}
    
    @UseGuards(AuthGuard)
    @Post()
    async createComment(@Body() createCommentDto: CreateCommentDto) {
        return this.commentService.createComment(createCommentDto);
    }
    
    @Get('post/:post_id')
    async findAll(@Param() params:any){
        console.log("CONTROLLER RECEBEU:", params.post_id);
        return this.commentService.findAll(params.post_id);
    }
}