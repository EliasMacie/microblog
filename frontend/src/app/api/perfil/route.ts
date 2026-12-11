import { NextResponse } from "next/server";
import { findPostPerfil } from "./functions/findPostPerfil";
import { findRepostPerfil } from "./functions/findRepostPerfil";
import { findPostPerfilLiked } from "./functions/findPostPerfilLiked";
import { findPerfil } from "./functions/findPerfil";
import { verificarPerfil } from "./functions/verificarPerfil";

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const op = searchParams.get("op");

    switch (op) {
        case "perfil":
            return NextResponse.json(await findPerfil(req))
            break;
        case "posts":
            return NextResponse.json(await findPostPerfil(req))
            break;
        case "reposts":
            return NextResponse.json(await findRepostPerfil(req))
            break;
        case "comentarios":
            // return NextResponse.json(await criarUsuario(req))
            break;
        case "likes":
            return NextResponse.json(await findPostPerfilLiked(req))
            break;
        case "verificar":
            return NextResponse.json(await verificarPerfil(req))
        default:
            return NextResponse.json({ error: "Operação inválida" }, { status: 400 });
    }
}