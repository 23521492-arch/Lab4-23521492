import { useState, useEffect } from 'react';

const MouseTracker = () => {
    const [position, setPosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (event) => {
            setPosition({ x: event.clientX, y: event.clientY });
            console.log(`Mouse position: ${event.clientX}, ${event.clientY}`);
        };

        window.addEventListener('mousemove', handleMouseMove);

        // Cleanup function
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            console.log('MouseTracker unmounted, listener removed');
        };
    }, []);

    return (
        <div style={{ padding: '20px', border: '1px solid #ccc', margin: '10px' }}>
            <h3>Part 1: Mouse Tracker (useEffect)</h3>
            <p>Move your mouse around!</p>
            <p>X: {position.x}, Y: {position.y}</p>
        </div>
    );
};

export default MouseTracker;
