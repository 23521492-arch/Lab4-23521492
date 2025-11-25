import { Link } from 'react-router-dom';


const Home = () => {
    return (
        <div style={{ padding: '20px' }}>
            <h2>Home Page</h2>
            <p>Welcome to the Home Page!</p>
            <div style={{ display: 'flex', gap: '10px' }}>
                <Link to="/exercises/about">Go to About</Link>
                <Link to="/exercises/users/123">Go to User 123 Profile</Link>
            </div>
        </div>
    );
};

export default Home;
