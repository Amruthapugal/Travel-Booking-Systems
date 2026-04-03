import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import UserLogin from './pages/user/UserLogin';
import UserRegister from './pages/user/UserRegister';
import AdminLogin from './pages/admin/AdminLogin';
import UserDashboard from './pages/user/UserDashboard';
import Chatbot from './pages/user/Chatbot';
import TicketTracking from './pages/user/TicketTracking';
import Cancellation from './pages/user/Cancellation';
import Refund from './pages/user/Refund';
import TripPlanner from './pages/user/TripPlanner';
import AdminRegister from './pages/admin/AdminRegister';
import AdminDashboard from './pages/admin/AdminDashboard';
import BookTicket from './pages/user/BookTicket';

function App() {
    return (
        <Router>
            <Navbar />
            <div className="container">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<UserLogin />} />
                    <Route path="/register" element={<UserRegister />} />
                    <Route path="/admin/login" element={<AdminLogin />} />
                    <Route path="/admin/register" element={<AdminRegister />} />

                    <Route path="/dashboard" element={<UserDashboard />} />
                    <Route path="/chatbot" element={<Chatbot />} />
                    <Route path="/track-ticket" element={<TicketTracking />} />
                    <Route path="/cancel-ticket" element={<Cancellation />} />
                    <Route path="/refund-status" element={<Refund />} />
                    <Route path="/trip-planner" element={<TripPlanner />} />
                    <Route path="/book-ticket" element={<BookTicket />} />

                    <Route path="/admin/dashboard" element={<AdminDashboard />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
