import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Plane, User, LayoutDashboard, LogOut } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const isUserLoggedIn = localStorage.getItem('userInfo') ? true : false;
    const isAdminLoggedIn = localStorage.getItem('adminInfo') ? true : false;

    const handleLogout = () => {
        localStorage.removeItem('userInfo');
        localStorage.removeItem('adminInfo');
        window.location.href = '/';
    };

    return (
        <nav className="navbar glass">
            <div className="nav-container">
                <Link to="/" className="nav-logo">
                    <Plane className="logo-icon" />
                    <span>TravelGenie AI</span>
                </Link>
                <div className="nav-links">
                    <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Home</NavLink>
                    {!isUserLoggedIn && !isAdminLoggedIn && (
                        <>
                            <NavLink to="/login" className="nav-link">Login</NavLink>
                            <NavLink to="/register" className="nav-link">Register</NavLink>
                            <NavLink to="/admin/login" className="nav-link admin-link">Admin</NavLink>
                        </>
                    )}
                    {isUserLoggedIn && (
                        <>
                            <NavLink to="/dashboard" className="nav-link">Dashboard</NavLink>
                            <NavLink to="/chatbot" className="nav-link">AI Chat</NavLink>
                            <button className="nav-btn-logout" onClick={handleLogout}><LogOut size={18} /> Logout</button>
                        </>
                    )}
                    {isAdminLoggedIn && (
                        <>
                            <NavLink to="/admin/dashboard" className="nav-link">Admin Panel</NavLink>
                            <button className="nav-btn-logout" onClick={handleLogout}><LogOut size={18} /> Logout</button>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
