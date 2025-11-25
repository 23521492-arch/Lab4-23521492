import useLocalStorage from '../hooks/useLocalStorage';

const Counter = () => {
    const [count, setCount] = useLocalStorage('counter_value', 0);

    return (
        <div style={{ padding: '20px', border: '1px solid #ccc', margin: '10px' }}>
            <h3>Part 7: Persistent Counter (Custom Hook)</h3>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <p><em>Reload the page, this value should persist!</em></p>
        </div>
    );
};

export default Counter;
