import React, { useState } from 'react';
import axios from 'axios';

const Login = ({ setToken }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
            const token = res.data.token;
            
            // Save token to localStorage and update state
            localStorage.setItem('token', token);
            setToken(token);
            alert("Login Successful!");
        } catch (err) {
            alert("Login Failed: " + (err.response?.data?.message || "Server Error"));
        }
    };

    return (
        <div className="card glass-card p-4 text-white" style={{ width: '350px', background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.2)' }}>
            <h2 className="text-center mb-4">Welcome Back</h2>
            <form onSubmit={handleLogin}>
                <input type="email" placeholder="Email" className="form-control mb-3 bg-transparent text-white" onChange={(e) => setEmail(e.target.value)} required />
                <input type="password" placeholder="Password" className="form-control mb-3 bg-transparent text-white" onChange={(e) => setPassword(e.target.value)} required />
                <button type="submit" className="btn btn-light w-100 rounded-pill fw-bold">Login</button>
            </form>
        </div>
    );
};

export default Login;