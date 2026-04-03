import React, { useState, useEffect } from 'react';
import { Users, Ticket, RefreshCcw, MessageSquare, BarChart3, TrendingUp, Check, X } from 'lucide-react';
import { authAPI, adminAPI } from '../../services/api';
import './AdminDashboard.css';

const AdminDashboard = () => {
    const [stats, setStats] = useState([]);
    const [recentQueries, setRecentQueries] = useState([]);
    const [pendingUsers, setPendingUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAllData();
    }, []);

    const fetchAllData = async () => {
        setLoading(true);
        try {
            const [usersRes, statsRes] = await Promise.all([
                authAPI.getPendingUsers(),
                adminAPI.getStats()
            ]);

            setPendingUsers(usersRes.data);

            // Transform stats for the grid
            const { stats: liveStats, recentQueries: liveQueries } = statsRes.data;
            const statsConfig = [
                { label: 'Total Users', value: liveStats.totalUsers.toLocaleString(), icon: <Users />, color: 'var(--primary)' },
                { label: 'Total Tickets', value: liveStats.totalTickets.toLocaleString(), icon: <Ticket />, color: 'var(--accent)' },
                { label: 'Refund Requests', value: liveStats.refundRequests.toLocaleString(), icon: <RefreshCcw />, color: 'var(--error)' },
                { label: 'Chatbot Usage', value: liveStats.chatbotUsage.toLocaleString(), icon: <MessageSquare />, color: 'var(--success)' },
            ];
            setStats(statsConfig);
            setRecentQueries(liveQueries);

            setLoading(false);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (id, status) => {
        try {
            await authAPI.updateUserStatus(id, status);
            fetchAllData(); // Refresh all data
        } catch (error) {
            console.error('Error updating status:', error);
        }
    };

    return (
        <div className="admin-dashboard fade-in">
            <header className="admin-header">
                <div>
                    <h1>Admin <span className="gradient-text">Panel</span></h1>
                    <p>Real-time platform analytics and management</p>
                </div>
                <div className="admin-profile glass">
                    <div className="profile-info">
                        <span className="name">Main Admin</span>
                        <span className="role">Superuser</span>
                    </div>
                </div>
            </header>

            <div className="stats-grid">
                {stats.map((stat, i) => (
                    <div key={i} className="stat-card glass">
                        <div className="stat-icon" style={{ backgroundColor: `${stat.color}20`, color: stat.color }}>
                            {stat.icon}
                        </div>
                        <div className="stat-content">
                            <h3>{stat.value}</h3>
                            <p>{stat.label}</p>
                        </div>
                        <div className="stat-trend success">
                            <TrendingUp size={14} /> +12%
                        </div>
                    </div>
                ))}
            </div>

            <div className="admin-main-grid">
                <section className="admin-section glass">
                    <div className="section-header">
                        <h3>User Approval <span className="badge warning">{pendingUsers.length} Pending</span></h3>
                    </div>
                    <div className="table-responsive">
                        {loading ? (
                            <p>Loading pending users...</p>
                        ) : pendingUsers.length === 0 ? (
                            <p>No pending users to approve.</p>
                        ) : (
                            <table className="admin-table">
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Status</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {pendingUsers.map(user => (
                                        <tr key={user._id}>
                                            <td>{user.name}</td>
                                            <td>{user.email}</td>
                                            <td><span className="badge warning">Pending</span></td>
                                            <td>
                                                <div className="action-btns">
                                                    <button onClick={() => handleStatusUpdate(user._id, 'active')} className="btn-icon success" title="Approve">
                                                        <Check size={18} />
                                                    </button>
                                                    <button onClick={() => handleStatusUpdate(user._id, 'rejected')} className="btn-icon error" title="Reject">
                                                        <X size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </section>
            </div>

            <div className="admin-main-grid">
                <section className="admin-section glass">
                    <div className="section-header">
                        <h3>Recent Queries</h3>
                        <button className="btn-text">View All</button>
                    </div>
                    <div className="table-responsive">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>User</th>
                                    <th>Latest Message</th>
                                    <th>Time</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentQueries.length === 0 ? (
                                    <tr><td colSpan="4">No recent queries.</td></tr>
                                ) : (
                                    recentQueries.map(query => (
                                        <tr key={query.id}>
                                            <td>{query.userName}</td>
                                            <td className="query-text" title={query.lastMessage}>{query.lastMessage}</td>
                                            <td>{new Date(query.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                                            <td><span className="badge success">Active</span></td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section className="admin-section glass">
                    <div className="section-header">
                        <h3>Usage Analytics</h3>
                        <BarChart3 className="text-muted" />
                    </div>
                    <div className="chart-placeholder">
                        <div className="bar" style={{ height: '60%' }}></div>
                        <div className="bar" style={{ height: '80%' }}></div>
                        <div className="bar" style={{ height: '40%' }}></div>
                        <div className="bar" style={{ height: '90%' }}></div>
                        <div className="bar" style={{ height: '70%' }}></div>
                    </div>
                    <p className="chart-label">Platform traffic for the last 7 days</p>
                </section>
            </div>
        </div>
    );
};

export default AdminDashboard;
