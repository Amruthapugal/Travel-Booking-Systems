import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock } from 'lucide-react';
import { authAPI } from '../../services/api';
import './Auth.css';

const UserLogin = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await authAPI.login(formData);
            localStorage.setItem('userInfo', JSON.stringify(data));
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid credentials');
        }
    };

    return (
        <div className="auth-container fade-in">
            <div className="auth-card glass">
                <h2>Welcome Back</h2>
                <p className="auth-subtitle">Login to manage your travels</p>

                {error && <div className="error-msg">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label><Mail size={16} /> Email Address</label>
                        <input type="email" placeholder="john@example.com" required onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                    </div>
                    <div className="input-group">
                        <label><Lock size={16} /> Password</label>
                        <input type="password" placeholder="••••••••" required onChange={(e) => setFormData({ ...formData, password: e.target.value })} />
                    </div>
                    <button type="submit" className="btn-primary auth-btn">Login</button>
                </form>

                <p className="auth-footer">Don't have an account? <Link to="/register">Register here</Link></p>
            </div>
        </div>
    );
};

export default UserLogin;
