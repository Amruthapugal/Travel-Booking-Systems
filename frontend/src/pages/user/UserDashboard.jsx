import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, Ticket, XCircle, RefreshCw, Map } from 'lucide-react';
import './Dashboard.css';

const UserDashboard = () => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo')) || { name: 'Traveler' };

    return (
        <div className="dashboard-page fade-in">
            <header className="dashboard-header">
                <div>
                    <h1>Welcome back, <span className="gradient-text">{userInfo.name}</span>!</h1>
                    <p>Your next adventure starts here.</p>
                </div>
                <div className="quick-stats glass">
                    <div className="stat-item">
                        <span className="stat-value">2</span>
                        <span className="stat-label">Active Tickets</span>
                    </div>
                </div>
            </header>

            <section className="dashboard-grid">
                <Link to="/chatbot" className="dashboard-card glass">
                    <MessageSquare className="card-icon" color="var(--primary)" size={32} />
                    <h3>Chat with TravelGenie</h3>
                    <p>AI-powered travel support</p>
                </Link>
                <Link to="/book-ticket" className="dashboard-card glass">
                    <Ticket className="card-icon" color="var(--primary)" size={32} />
                    <h3>Book Ticket</h3>
                    <p>Reserve your next journey</p>
                </Link>
                <Link to="/track-ticket" className="dashboard-card glass">
                    <Ticket className="card-icon" color="var(--accent)" size={32} />
                    <h3>Track Ticket</h3>
                    <p>Real-time PNR status</p>
                </Link>
                <Link to="/cancel-ticket" className="dashboard-card glass">
                    <XCircle className="card-icon" color="var(--error)" size={32} />
                    <h3>Cancel Ticket</h3>
                    <p>Smart cancellation portal</p>
                </Link>
                <Link to="/refund-status" className="dashboard-card glass">
                    <RefreshCw className="card-icon" color="var(--success)" size={32} />
                    <h3>Refund Status</h3>
                    <p>Check your refund progress</p>
                </Link>
                <Link to="/trip-planner" className="dashboard-card glass wide">
                    <div className="wide-card-content">
                        <Map className="card-icon" color="var(--primary)" size={32} />
                        <div>
                            <h3>Smart Trip Planner</h3>
                            <p>Let AI design your perfect itinerary based on your budget and preferences.</p>
                        </div>
                    </div>
                    <button className="btn-primary">Plan Now</button>
                </Link>
            </section>
        </div>
    );
};

export default UserDashboard;
