'use client'

import { useEffect, useState } from 'react';
import styles from './Comment.module.css'
import { useRouter } from 'next/navigation';


export type CommentNode = {
    id: number;
    post_id: number;
    conteudo: string;
    perfil_id: number;
    username: string;
    nome: string;
    total_likes: number;
    created_at: string;
    user_liked?: boolean;

    pai_id: number | null;

    children: CommentNode[];
}



export default function Comment({
    comentario
}:{
    comentario: CommentNode
}){


    const {
        post_id,
        conteudo,
        perfil_id,
        username,
        nome,
        total_likes,
        user_liked,
        created_at,
        children
    } = comentario;


    const [colorLike, setColorLike] = useState("")
    const [iconeLike, setIconeLike] = useState("bi bi-heart")
    const [likes, setLikes] = useState("")

    const router = useRouter();



    useEffect(() => {

        if(total_likes > 999 && total_likes < 1000000){
            setLikes(total_likes / 1000 + "K");
        }
        else{
            setLikes(total_likes.toString());
        }


        if(user_liked){
            setColorLike("#ff0000");
            setIconeLike("bi bi-heart-fill");
        }
        else{
            setColorLike("#737373");
            setIconeLike("bi bi-heart");
        }


    },[total_likes, user_liked])




    const like = async () => {

        const response = await fetch(
            `/api/post?op=like&post_id=${post_id}`,
            {
                method:'PUT',
                headers:{
                    'Content-Type':'application/json'
                }
            }
        );


        const data = await response.json();


        if(!data.sucesso){
            console.error("Erro no like");
        }

    }



    const postDetails = () => {

        router.push(`/${username}/post/${post_id}`)

    }




    return(

        <>

        <div className={styles.conteiner}>
            <div className={styles.perfil}>
                <div className={styles.userImage}></div>
            </div>
            <div className={styles.main}>
                <div className={styles.header}>
                    <div className={styles.headerInfo}>

                        <div className={styles.userInfo}>

                            <p>{nome}</p>

                            <p 
                            style={{
                                color:"#737373",
                                fontSize:"14px"
                            }}>
                                @{username}
                            </p>

                        </div>


                        <div className={styles.dot}></div>


                        <p style={{color:"#737373"}}>
                            {created_at}
                        </p>


                    </div>


                    <i 
                    className="bi bi-three-dots"
                    style={{
                        color:"#737373"
                    }}>
                    </i>


                </div>




                <div 
                className={styles.content}
                onClick={postDetails}
                >

                    {conteudo}

                </div>





                <div className={styles.status}>


                    <div>
                        <i className="bi bi-chat"></i>
                    </div>


                    <div>
                        <i className="bi bi-repeat"></i>
                    </div>



                    <div onClick={like}>

                        <i 
                        className={iconeLike}
                        style={{
                            color:colorLike
                        }}>
                        </i>


                        <p
                        style={{
                            color:colorLike
                        }}>
                            {likes}
                        </p>

                    </div>



                </div>



            </div>



        </div>



        {/* AQUI ESTÁ A RECURSÃO */}

        {
            children.length > 0 && (

                <div className={styles.replies}>

                    {
                        children.map(child => (

                            <Comment
                                key={child.id}
                                comentario={child}
                            />

                        ))
                    }

                </div>

            )
        }



        </>

    )

}