import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plane, MapPin, Calendar, CreditCard, CheckCircle } from 'lucide-react';
import { ticketAPI } from '../../services/api';
import './TicketPages.css';

const BookTicket = () => {
    const [formData, setFormData] = useState({
        origin: '',
        destination: '',
        travelDate: '',
        amount: 250 // Mock price
    });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(null);
    const navigate = useNavigate();

    const userInfo = JSON.parse(localStorage.getItem('userInfo'));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { data } = await ticketAPI.book({
                ...formData,
                userId: userInfo._id
            });
            setSuccess(data);
        } catch (error) {
            console.error('Booking failed:', error);
            alert('Booking failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="ticket-page fade-in">
                <div className="ticket-card glass success-view">
                    <div className="success-icon">
                        <CheckCircle size={64} color="var(--success)" />
                    </div>
                    <h2>Booking Confirmed!</h2>
                    <p>Your ticket has been booked successfully.</p>

                    <div className="ticket-details-box glass">
                        <div className="pnr-box">
                            <span>PNR NUMBER</span>
                            <strong>{success.pnr}</strong>
                        </div>
                        <div className="detail-row">
                            <span>Origin:</span> <strong>{success.origin}</strong>
                        </div>
                        <div className="detail-row">
                            <span>Destination:</span> <strong>{success.destination}</strong>
                        </div>
                        <div className="detail-row">
                            <span>Date:</span> <strong>{new Date(success.travelDate).toLocaleDateString()}</strong>
                        </div>
                    </div>

                    <button className="btn-primary" onClick={() => navigate('/dashboard')}>
                        Back to Dashboard
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="ticket-page fade-in">
            <div className="ticket-card glass">
                <div className="page-header">
                    <Plane className="header-icon" />
                    <h2>Book Your Flight</h2>
                    <p>Fill in the details to reserve your seat</p>
                </div>

                <form className="ticket-form" onSubmit={handleSubmit}>
                    <div className="input-row">
                        <div className="input-group">
                            <label><MapPin size={16} /> From</label>
                            <input
                                type="text"
                                placeholder="Departure City"
                                required
                                value={formData.origin}
                                onChange={(e) => setFormData({ ...formData, origin: e.target.value })}
                            />
                        </div>
                        <div className="input-group">
                            <label><MapPin size={16} /> To</label>
                            <input
                                type="text"
                                placeholder="Arrival City"
                                required
                                value={formData.destination}
                                onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="input-group">
                        <label><Calendar size={16} /> Travel Date</label>
                        <input
                            type="date"
                            required
                            min={new Date().toISOString().split('T')[0]}
                            value={formData.travelDate}
                            onChange={(e) => setFormData({ ...formData, travelDate: e.target.value })}
                        />
                    </div>

                    <div className="price-tag glass">
                        <span>Total Price:</span>
                        <strong>${formData.amount}</strong>
                    </div>

                    <button type="submit" className="btn-primary" disabled={loading}>
                        {loading ? 'Processing...' : 'Book Now'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default BookTicket;
