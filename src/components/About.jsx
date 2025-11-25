import { useNavigate } from 'react-router-dom';

const About = () => {
    const navigate = useNavigate();

    return (
        <div style={{ padding: '20px' }}>
            <h2>About Page</h2>
            <p>This is the About Page.</p>
            <button onClick={() => navigate('/exercises')}>Go back Home</button>
        </div>
    );
};

export default About;
