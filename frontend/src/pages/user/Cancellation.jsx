import React, { useState } from 'react';
import { XCircle, AlertTriangle, CheckCircle } from 'lucide-react';
import { ticketAPI } from '../../services/api';
import './TicketPages.css';

const Cancellation = () => {
    const [ticketId, setTicketId] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleCancel = async (e) => {
        e.preventDefault();
        if (!window.confirm("Are you sure you want to cancel this ticket? 20% cancellation charges apply.")) return;

        setLoading(true);
        setError('');
        try {
            const { data } = await ticketAPI.cancel(ticketId);
            setResult(data);
        } catch (err) {
            setError(err.response?.data?.message || 'Ticket ID not found.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="ticket-page fade-in">
            <header className="ticket-header">
                <h1>Cancel <span className="gradient-text">Ticket</span></h1>
                <p>Cancel your booking securely and check refund eligibility.</p>
            </header>

            <div className="ticket-container">
                <form className="search-box glass" onSubmit={handleCancel}>
                    <div className="input-with-icon">
                        <XCircle size={20} className="search-icon" />
                        <input
                            type="text"
                            placeholder="Enter Ticket ID (e.g. TKT123456)"
                            value={ticketId}
                            onChange={(e) => setTicketId(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="btn-primary bg-error" disabled={loading}>
                        {loading ? 'Cancelling...' : 'Cancel Booking'}
                    </button>
                </form>

                {error && <div className="error-msg glass">{error}</div>}

                {result && (
                    <div className="ticket-result glass fade-in">
                        <div className="success-header">
                            <CheckCircle color="var(--success)" size={48} />
                            <h2>Cancellation Confirmed</h2>
                        </div>

                        <div className="refund-summary">
                            <div className="refund-row">
                                <span>Original Amount:</span>
                                <span>${result.amount}</span>
                            </div>
                            <div className="refund-row highlight">
                                <span>Refund Eligibility:</span>
                                <span>${result.refundAmount}</span>
                            </div>
                            <div className="refund-row">
                                <span>Refund Status:</span>
                                <span className="status-text">{result.refundStatus}</span>
                            </div>
                        </div>

                        <div className="cancellation-notice">
                            <AlertTriangle size={16} />
                            Refund will be credited to your original payment method within 5-7 business days.
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Cancellation;
