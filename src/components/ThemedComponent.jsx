import { useContext } from 'react';
import { ThemeContext } from './ThemeContext';

const ThemedComponent = () => {
    const { theme, setTheme } = useContext(ThemeContext);

    const style = {
        backgroundColor: theme === 'light' ? '#fff' : '#333',
        color: theme === 'light' ? '#000' : '#fff',
        padding: '20px',
        border: '1px solid #ccc',
        marginTop: '20px',
        borderRadius: '8px',
        transition: 'all 0.3s ease'
    };

    return (
        <div style={style}>
            <h3>Part 6: Themed Component (Context API)</h3>
            <p>Current Theme: <strong>{theme}</strong></p>
            <button
                onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                style={{
                    marginTop: '10px',
                    padding: '8px 16px',
                    cursor: 'pointer',
                    backgroundColor: theme === 'light' ? '#eee' : '#555',
                    color: theme === 'light' ? '#000' : '#fff',
                    border: '1px solid #999',
                    borderRadius: '4px'
                }}
            >
                Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
            </button>
        </div>
    );
};

export default ThemedComponent;
