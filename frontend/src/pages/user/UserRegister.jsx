import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User as UserIcon, Phone } from 'lucide-react';
import { authAPI } from '../../services/api';
import './Auth.css';

const UserRegister = () => {
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) return setError('Passwords do not match');
        try {
            await authAPI.register(formData);
            setError(''); // Clear any previous errors
            setSuccess(true); // New state for success
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div className="auth-container fade-in">
            <div className="auth-card glass">
                <h2>{success ? 'Registration Successful' : 'Create Account'}</h2>
                <p className="auth-subtitle">
                    {success ? 'Your account is waiting for admin approval.' : 'Join TravelGenie AI for a smarter journey'}
                </p>

                {error && <div className="error-msg">{error}</div>}
                {success && (
                    <div className="success-msg">
                        Your account has been created successfully. Please wait for an admin to approve your access.
                        <div style={{ marginTop: '20px' }}>
                            <Link to="/login" className="btn-primary auth-btn" style={{ display: 'inline-block', textDecoration: 'none', textAlign: 'center' }}>
                                Go to Login
                            </Link>
                        </div>
                    </div>
                )}

                {!success && (
                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <label><UserIcon size={16} /> Full Name</label>
                            <input type="text" placeholder="John Doe" required onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                        </div>
                        <div className="input-group">
                            <label><Mail size={16} /> Email Address</label>
                            <input type="email" placeholder="john@example.com" required onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                        </div>
                        <div className="input-group">
                            <label><Phone size={16} /> Phone Number</label>
                            <input type="text" placeholder="+1 234 567 890" required onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
                        </div>
                        <div className="input-group">
                            <label><Lock size={16} /> Password</label>
                            <input type="password" placeholder="••••••••" required onChange={(e) => setFormData({ ...formData, password: e.target.value })} />
                        </div>
                        <div className="input-group">
                            <label><Lock size={16} /> Confirm Password</label>
                            <input type="password" placeholder="••••••••" required onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })} />
                        </div>
                        <button type="submit" className="btn-primary auth-btn">Register</button>
                    </form>

                )}

                {!success && (
                    <p className="auth-footer">Already have an account? <Link to="/login">Login here</Link></p>
                )}
            </div>
        </div>
    );
};

export default UserRegister;
