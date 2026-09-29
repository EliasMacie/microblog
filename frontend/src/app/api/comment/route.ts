import { NextResponse } from 'next/server'
import { findCommentPost } from './functions/findCommentPost'

export async function GET(req: Request){
    try{
        const result = await findCommentPost(req);
        return NextResponse.json(result);

    } catch (error) {
        return NextResponse.json(
            {sucesso: 'erro ao listar comentario no frontend'},
            {status: 500}
        );
    }
}