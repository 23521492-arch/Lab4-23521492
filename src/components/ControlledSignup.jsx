import { useState } from 'react';

const ControlledSignup = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form Data:', formData);
        alert(`Submitted:\nEmail: ${formData.email}\nPassword: ${formData.password}`);
    };

    return (
        <div style={{ padding: '20px', border: '1px solid #ccc', margin: '10px' }}>
            <h3>Part 4: Controlled Signup (Forms)</h3>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '300px' }}>
                <label>
                    Email:
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </label>
                <label>
                    Password:
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                </label>
                <button type="submit">Sign Up</button>
            </form>
            <div style={{ marginTop: '10px' }}>
                <strong>Current State:</strong>
                <pre>{JSON.stringify(formData, null, 2)}</pre>
            </div>
        </div>
    );
};

export default ControlledSignup;
