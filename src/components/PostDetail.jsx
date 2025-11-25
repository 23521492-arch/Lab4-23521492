import { useParams, Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';

const PostDetail = () => {
    const { postId } = useParams();
    const { data: post, loading, error } = useFetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);

    if (loading) return <div>Loading post...</div>;
    if (error) return <div>Error: {error}</div>;
    if (!post) return <div>Post not found</div>;

    return (
        <div style={{ padding: '20px' }}>
            <Link to="/dashboard">← Back to Dashboard</Link>
            <article style={{ marginTop: '20px', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
                <h2>{post.title}</h2>
                <p>{post.body}</p>
            </article>
        </div>
    );
};

export default PostDetail;
