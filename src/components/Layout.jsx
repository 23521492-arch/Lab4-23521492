import { Outlet, Link } from 'react-router-dom';

const Layout = () => {
    return (
        <div>
            <nav style={{ padding: '10px', borderBottom: '1px solid #ccc', marginBottom: '20px', display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                <Link to="/exercises">Home</Link>
                <Link to="/exercises/about">About</Link>
                <Link to="/exercises/users/1">User 1</Link>
                <Link to="/dashboard">Dashboard (Protected)</Link>
                <span style={{ borderLeft: '1px solid #ccc' }}></span>
                <Link to="/exercises/part1">Part 1: useEffect</Link>
                <Link to="/exercises/part2">Part 2: useRef</Link>
                <Link to="/exercises/part3">Part 3: Fetch</Link>
                <Link to="/exercises/part4">Part 4: Form</Link>
                <Link to="/exercises/part6">Part 6: Context</Link>
                <Link to="/exercises/part7">Part 7: Hook</Link>
            </nav>
            <div style={{ padding: '10px' }}>
                <Outlet />
            </div>
        </div>
    );
};

export default Layout;
