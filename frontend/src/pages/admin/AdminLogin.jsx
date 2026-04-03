import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Shield } from 'lucide-react';
import { authAPI } from '../../services/api';
import '../user/Auth.css';

const AdminLogin = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await authAPI.adminLogin(formData);
            localStorage.setItem('adminInfo', JSON.stringify(data));
            navigate('/admin/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid admin credentials');
        }
    };

    return (
        <div className="auth-container fade-in">
            <div className="auth-card glass admin-border">
                <div className="admin-badge"><Shield size={20} /> Admin Access</div>
                <h2>Admin Login</h2>
                <p className="auth-subtitle">Secure management portal</p>

                {error && <div className="error-msg">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label><Mail size={16} /> Admin Email</label>
                        <input type="email" placeholder="admin@travelgenie.ai" required onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                    </div>
                    <div className="input-group">
                        <label><Lock size={16} /> Password</label>
                        <input type="password" placeholder="••••••••" required onChange={(e) => setFormData({ ...formData, password: e.target.value })} />
                    </div>
                    <button type="submit" className="btn-primary auth-btn">Secure Login</button>
                </form>

                <p className="auth-footer">Need an admin account? <Link to="/admin/register">Register admin</Link></p>
            </div>
        </div>
    );
};

export default AdminLogin;
