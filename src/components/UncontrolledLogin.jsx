import { useRef } from 'react';

const UncontrolledLogin = () => {
    const inputRef = useRef(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        const value = inputRef.current.value;
        alert(`Input Value: ${value}`);
        console.log(`Input Value: ${value}`);
    };

    return (
        <div style={{ padding: '20px', border: '1px solid #ccc', margin: '10px' }}>
            <h3>Part 2: Uncontrolled Login (useRef)</h3>
            <form onSubmit={handleSubmit}>
                <label>
                    Username:
                    <input type="text" ref={inputRef} placeholder="Enter username" />
                </label>
                <button type="submit" style={{ marginLeft: '10px' }}>Login</button>
            </form>
        </div>
    );
};

export default UncontrolledLogin;
