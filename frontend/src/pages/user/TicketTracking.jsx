import React, { useState } from 'react';
import { Search, Ticket, Calendar, MapPin, Info } from 'lucide-react';
import { ticketAPI } from '../../services/api';
import './TicketPages.css';

const TicketTracking = () => {
    const [pnr, setPnr] = useState('');
    const [ticket, setTicket] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleTrack = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setTicket(null);
        try {
            const { data } = await ticketAPI.track(pnr);
            setTicket(data);
        } catch (err) {
            setError(err.response?.data?.message || 'Ticket not found. Please check your PNR.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="ticket-page fade-in">
            <header className="ticket-header">
                <h1>Track Your <span className="gradient-text">Journey</span></h1>
                <p>Enter your 10-digit PNR number to get real-time status updates.</p>
            </header>

            <div className="ticket-container">
                <form className="search-box glass" onSubmit={handleTrack}>
                    <div className="input-with-icon">
                        <Search size={20} className="search-icon" />
                        <input
                            type="text"
                            placeholder="Enter PNR Number (e.g. 1234567890)"
                            value={pnr}
                            onChange={(e) => setPnr(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="btn-primary" disabled={loading}>
                        {loading ? 'Searching...' : 'Track Status'}
                    </button>
                </form>

                {error && <div className="error-msg glass">{error}</div>}

                {ticket && (
                    <div className="ticket-result glass fade-in">
                        <div className="ticket-status-badge" data-status={ticket.status}>
                            {ticket.status}
                        </div>
                        <div className="ticket-details-grid">
                            <div className="detail-item">
                                <label><Ticket size={16} /> PNR Number</label>
                                <span>{ticket.pnr}</span>
                            </div>
                            <div className="detail-item">
                                <label><Calendar size={16} /> Travel Date</label>
                                <span>{new Date(ticket.travelDate).toLocaleDateString()}</span>
                            </div>
                            <div className="detail-item">
                                <label><MapPin size={16} /> From</label>
                                <span>{ticket.origin}</span>
                            </div>
                            <div className="detail-item">
                                <label><MapPin size={16} /> To</label>
                                <span>{ticket.destination}</span>
                            </div>
                        </div>
                        <div className="ticket-footer">
                            <div className="info-badge">
                                <Info size={14} /> Journey is scheduled as per timetable.
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TicketTracking;
