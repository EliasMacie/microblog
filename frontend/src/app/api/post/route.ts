import { NextResponse } from 'next/server';
import { post } from './functions/post';
import { findAll } from './functions/findAll';
import { like } from './functions/like';
import { findOne } from './functions/findOne';
import { repost } from './functions/repost';

export async function POST(req: Request) {
  try {
    const result = await post(req);

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: 'Erro interno' },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const op = searchParams.get("op");

    if(op === "detalhes"){
      return NextResponse.json(await findOne(req))
    }
    const result = await findAll(req);
    return NextResponse.json(result)
  }catch (error) {
    return NextResponse.json(
      {sucesso: 'erro ao listar post router frontend'},
      {status: 500}
    );
  }
}

export async function PUT(req: Request/*, {params}:any*/){
  try{
    const { searchParams } = new URL(req.url);
    const op = searchParams.get("op");

    console.log("cheguei no put do router")

    if (op === "like") {
      const result = await like(req);
      return NextResponse.json(result);
    } else if(op === "repost" ){
      return NextResponse.json(await repost(req));
    }

  }catch(error){
    console.log("cheguei no put do router")
    return NextResponse.json(
      {error: 'Erro interno'},
      {status: 500}
    );
  }
}
