
import styles from './PostPage.module.css';
import PostCard from '@/component/comment/postCard';


export default async function PostPage({
    params,
}: {
    params: {
        username: string;
        post_id: string;
    };
}) {
    const { username, post_id } = await params;

    return (
        <div className={styles.conteiner}>
            <PostCard params={{ username, post_id }} />
        </div>
    )
}