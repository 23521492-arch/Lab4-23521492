import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';

const Dashboard = () => {
    const { data: posts, loading, error } = useFetch('https://jsonplaceholder.typicode.com/posts');

    if (loading) return <div>Loading posts...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div style={{ padding: '20px' }}>
            <h2>Dashboard - All Posts</h2>
            <ul style={{ listStyle: 'none', padding: 0 }}>
                {posts && posts.slice(0, 10).map(post => ( // Limit to 10 for cleaner UI
                    <li key={post.id} style={{ marginBottom: '15px', padding: '10px', border: '1px solid #eee', borderRadius: '5px' }}>
                        <h4 style={{ margin: '0 0 5px 0' }}>{post.title}</h4>
                        <Link to={`/dashboard/post/${post.id}`}>Read more</Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Dashboard;
