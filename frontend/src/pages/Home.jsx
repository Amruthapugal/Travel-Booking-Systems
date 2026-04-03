import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, Ticket, Search, Map, ShieldCheck, TrendingUp } from 'lucide-react';
import './Home.css';

const Home = () => {
    return (
        <div className="home-page fade-in">
            <header className="hero-section">
                <h1>Travel Smarter with <span className="gradient-text">TravelGenie AI</span></h1>
                <p className="hero-subtitle">Your personal AI companion for seamless ticket tracking, smart cancellations, and customized trip planning.</p>
                <div className="hero-cta">
                    <Link to="/chatbot" className="btn-primary main-cta">
                        <MessageSquare size={20} /> Start Chatting
                    </Link>
                    <Link to="/register" className="btn-secondary main-cta">
                        Get Started
                    </Link>
                </div>
            </header>

            <section className="features-grid">
                <div className="feature-card glass">
                    <div className="feature-icon"><Ticket color="var(--primary)" /></div>
                    <h3>Ticket Tracking</h3>
                    <p>Instantly track your PNR and get real-time status updates.</p>
                </div>
                <div className="feature-card glass">
                    <div className="feature-icon"><MessageSquare color="var(--accent)" /></div>
                    <h3>AI Chatbot</h3>
                    <p>Get answers to all your travel queries in seconds.</p>
                </div>
                <div className="feature-card glass">
                    <div className="feature-icon"><Map color="var(--success)" /></div>
                    <h3>Smart Planner</h3>
                    <p>Personalized itineraries based on your budget and dates.</p>
                </div>
            </section>

            <section className="admin-access glass">
                <div className="admin-content">
                    <h3>Are you an Administrator?</h3>
                    <p>Manage tickets, process refunds, and view platform analytics from the centralized dashboard.</p>
                    <Link to="/admin/login" className="admin-link">Access Admin Logic &rarr;</Link>
                </div>
                <ShieldCheck className="admin-bg-icon" size={100} />
            </section>
        </div>
    );
};

export default Home;
