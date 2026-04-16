import React, { useState } from 'react';
import axios from 'axios';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '', email: '', password: '', phone: '', address: ''
    });
    const [file, setFile] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData();
        Object.keys(formData).forEach(key => data.append(key, formData[key]));
        data.append('profilePic', file);

        try {
            await axios.post('http://localhost:5000/api/auth/register', data);
            alert("Registration Successful!");
        } catch (err) {
            alert("Error: " + (err.response?.data?.message || "Server Error"));
        }
    };

    return (
        <div className="container d-flex justify-content-center align-items-center min-vh-100">
            <div className="card glass-card p-4 text-white" style={{ width: '400px', background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.2)' }}>
                <h2 className="text-center mb-4">Join Us</h2>
                <form onSubmit={handleSubmit}>
                    <input type="text" placeholder="Full Name" className="form-control mb-3 bg-transparent text-white" onChange={(e) => setFormData({...formData, name: e.target.value})} required />
                    <input type="email" placeholder="Email" className="form-control mb-3 bg-transparent text-white" onChange={(e) => setFormData({...formData, email: e.target.value})} required />
                    <input type="password" placeholder="Password" className="form-control mb-3 bg-transparent text-white" onChange={(e) => setFormData({...formData, password: e.target.value})} required />
                    
                    {/* --- NEW INPUTS ADDED HERE --- */}
                    <input type="text" placeholder="Phone Number" className="form-control mb-3 bg-transparent text-white" onChange={(e) => setFormData({...formData, phone: e.target.value})} required />
                    <input type="text" placeholder="Address" className="form-control mb-3 bg-transparent text-white" onChange={(e) => setFormData({...formData, address: e.target.value})} required />
                    {/* ----------------------------- */}

                    <input type="file" className="form-control mb-3 bg-transparent text-white" onChange={(e) => setFile(e.target.files[0])} required />
                    <button type="submit" className="btn btn-light w-100 rounded-pill fw-bold">Register</button>
                </form>
            </div>
        </div>
    );
};

export default Register;