import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User, Shield } from 'lucide-react';
import { authAPI } from '../../services/api';
import '../user/Auth.css';

const AdminRegister = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) return setError('Passwords do not match');
        try {
            const { data } = await authAPI.adminRegister(formData);
            localStorage.setItem('adminInfo', JSON.stringify(data));
            navigate('/admin/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Admin registration failed');
        }
    };

    return (
        <div className="auth-container fade-in">
            <div className="auth-card glass admin-border">
                <div className="admin-badge"><Shield size={20} /> New Admin</div>
                <h2>Admin Registration</h2>
                <p className="auth-subtitle">Create a new administrator account</p>

                {error && <div className="error-msg">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label><User size={16} /> Admin Name</label>
                        <input type="text" placeholder="Admin User" required onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                    </div>
                    <div className="input-group">
                        <label><Mail size={16} /> Admin Email</label>
                        <input type="email" placeholder="admin@travelgenie.ai" required onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                    </div>
                    <div className="input-group">
                        <label><Lock size={16} /> Password</label>
                        <input type="password" placeholder="••••••••" required onChange={(e) => setFormData({ ...formData, password: e.target.value })} />
                    </div>
                    <div className="input-group">
                        <label><Lock size={16} /> Confirm Password</label>
                        <input type="password" placeholder="••••••••" required onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })} />
                    </div>
                    <button type="submit" className="btn-primary auth-btn">Register Admin</button>
                </form>

                <p className="auth-footer">Already have an admin account? <Link to="/admin/login">Login here</Link></p>
            </div>
        </div>
    );
};

export default AdminRegister;
