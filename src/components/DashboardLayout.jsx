import { Outlet, Link } from 'react-router-dom';
import { useAuth } from './AuthContext';

const DashboardLayout = () => {
    const { logout } = useAuth();

    return (
        <div>
            <header style={{ padding: '15px', borderBottom: '1px solid #ccc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3>BlogDash</h3>
                <nav style={{ display: 'flex', gap: '15px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <Link to="/dashboard">Posts</Link>
                    <span style={{ color: '#ccc' }}>|</span>
                    <Link to="/exercises/about">About</Link>
                    <Link to="/exercises/part1">Part 1: useEffect</Link>
                    <Link to="/exercises/part2">Part 2: useRef</Link>
                    <Link to="/exercises/part3">Part 3: Fetch</Link>
                    <Link to="/exercises/part4">Part 4: Form</Link>
                    <Link to="/exercises/part6">Part 6: Context</Link>
                    <Link to="/exercises/part7">Part 7: Hook</Link>
                    <span style={{ color: '#ccc' }}>|</span>
                    <button onClick={logout} style={{ padding: '5px 10px' }}>Logout</button>
                </nav>
            </header>
            <main>
                <Outlet />
            </main>
        </div>
    );
};

export default DashboardLayout;
