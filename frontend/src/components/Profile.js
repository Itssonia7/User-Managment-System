import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Profile = ({ token }) => {
    const [user, setUser] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState({ name: '', phone: '', address: '' });

    const fetchProfile = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/auth/profile', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setUser(res.data);
            setEditData({ name: res.data.name, phone: res.data.phone, address: res.data.address });
        } catch (err) {
            console.error("Error fetching profile", err);
        }
    };

    useEffect(() => { fetchProfile(); }, [token]);

    const handleUpdate = async () => {
        try {
            await axios.put('http://localhost:5000/api/auth/update', editData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setIsEditing(false);
            fetchProfile(); // Refresh data
            alert("Profile Updated!");
        } catch (err) {
            alert("Update failed");
        }
    };

    if (!user) return <div className="text-white">Loading...</div>;

    return (
        <div className="card glass-card p-4 text-white text-center" style={{ width: '400px', background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', borderRadius: '20px' }}>
            <img 
                src={`http://localhost:5000/${user.profile_pic}`} 
                alt="Profile" 
                className="rounded-circle mx-auto mb-3 shadow-lg"
                style={{ width: '120px', height: '120px', objectFit: 'cover', border: '3px solid white' }}
            />
            
            {isEditing ? (
                <div className="px-3">
                    <input className="form-control mb-2 bg-transparent text-white" value={editData.name} onChange={(e) => setEditData({...editData, name: e.target.value})} />
                    <input className="form-control mb-2 bg-transparent text-white" value={editData.phone} onChange={(e) => setEditData({...editData, phone: e.target.value})} />
                    <input className="form-control mb-2 bg-transparent text-white" value={editData.address} onChange={(e) => setEditData({...editData, address: e.target.value})} />
                    <button className="btn btn-success btn-sm w-100 mt-2" onClick={handleUpdate}>Save Changes</button>
                    <button className="btn btn-link text-white-50 btn-sm" onClick={() => setIsEditing(false)}>Cancel</button>
                </div>
            ) : (
                <>
                    <h2 className="fw-bold">{user.name}</h2>
                    <p className="text-white-50 small">{user.email}</p>
                    <div className="text-start px-3 mt-3">
                        <p><strong>Phone:</strong> {user.phone || 'N/A'}</p>
                        <p><strong>Address:</strong> {user.address || 'N/A'}</p>
                    </div>
                    <button className="btn btn-outline-light btn-sm mt-3 w-100 rounded-pill" onClick={() => setIsEditing(true)}>Edit Profile</button>
                </>
            )}
        </div>
    );
};

export default Profile;