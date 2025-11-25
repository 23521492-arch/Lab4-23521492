import { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

const Login = () => {
    const { login, isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const usernameRef = useRef(null);

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/dashboard');
        }
        // Focus input on mount
        if (usernameRef.current) {
            usernameRef.current.focus();
        }
    }, [isAuthenticated, navigate]);

    const handleLogin = (e) => {
        e.preventDefault();
        login();
        navigate('/dashboard');
    };

    return (
        <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto', textAlign: 'center' }}>
            <h2>BlogDash Login</h2>
            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <div>
                    <label style={{ display: 'block', marginBottom: '5px' }}>Username:</label>
                    <input
                        type="text"
                        ref={usernameRef}
                        placeholder="Enter username"
                        style={{ padding: '8px', width: '100%' }}
                    />
                </div>
                <button type="submit" style={{ padding: '10px' }}>Log In</button>
            </form>
        </div>
    );
};

export default Login;
