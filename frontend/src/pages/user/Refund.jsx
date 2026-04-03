import React, { useState } from 'react';
import { RefreshCw, Search, DollarSign } from 'lucide-react';
import { ticketAPI } from '../../services/api';
import './TicketPages.css';

const Refund = () => {
    const [ticketId, setTicketId] = useState('');
    const [refund, setRefund] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleCheck = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setRefund(null);
        try {
            const { data } = await ticketAPI.getRefund(ticketId);
            setRefund(data);
        } catch (err) {
            setError(err.response?.data?.message || 'Refund details not found for this Ticket ID.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="ticket-page fade-in">
            <header className="ticket-header">
                <h1>Refund <span className="gradient-text">Status</span></h1>
                <p>Track the progress of your refund for cancelled bookings.</p>
            </header>

            <div className="ticket-container">
                <form className="search-box glass" onSubmit={handleCheck}>
                    <div className="input-with-icon">
                        <RefreshCw size={20} className="search-icon" />
                        <input
                            type="text"
                            placeholder="Enter PNR or Ticket ID"
                            value={ticketId}
                            onChange={(e) => setTicketId(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="btn-primary" disabled={loading}>
                        {loading ? 'Checking...' : 'Check Status'}
                    </button>
                </form>

                {error && <div className="error-msg glass">{error}</div>}

                {refund && (
                    <div className="ticket-result glass fade-in">
                        <div className="refund-card">
                            <div className="refund-icon-bg">
                                <DollarSign size={32} color="var(--success)" />
                            </div>
                            <h3>Refund Information</h3>
                            <div className="refund-ticket-details">
                                <p className="ticket-id-label">Ticket ID: {refund.ticketId}</p>
                                {refund.pnr && <p className="ticket-id-label">PNR: {refund.pnr}</p>}
                            </div>

                            <div className="refund-status-stepper">
                                <div className="step completed">Initiated</div>
                                <div className={`step ${refund.refundStatus === 'Processed' || refund.refundStatus === 'Completed' ? 'completed' : ''}`}>Processed</div>
                                <div className={`step ${refund.refundStatus === 'Completed' ? 'completed' : ''}`}>Completed</div>
                            </div>

                            <div className="refund-amount-box">
                                <label>Total Refund Amount</label>
                                <div className="amount">${refund.refundAmount}</div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Refund;
