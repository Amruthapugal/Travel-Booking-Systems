import React from 'react';
import { Plane, Calendar, MapPin } from 'lucide-react';

const TicketCard = ({ ticket }) => {
    return (
        <div className="ticket-card glass fade-in">
            <div className="card-header">
                <div className="pnr-badge">PNR: {ticket.pnr}</div>
                <div className={`status-badge ${ticket.status.toLowerCase()}`}>{ticket.status}</div>
            </div>
            <div className="journey-main">
                <div className="stop">
                    <span className="city">{ticket.from}</span>
                    <span className="time">{ticket.departureTime}</span>
                </div>
                <div className="journey-path">
                    <Plane size={18} className="plane-icon" />
                    <div className="line"></div>
                </div>
                <div className="stop">
                    <span className="city">{ticket.to}</span>
                    <span className="time">{ticket.arrivalTime}</span>
                </div>
            </div>
            <div className="card-footer">
                <div className="info-item"><Calendar size={14} /> {new Date(ticket.date).toLocaleDateString()}</div>
                <div className="info-item"><MapPin size={14} /> Seat: {ticket.seatNumber}</div>
            </div>
        </div>
    );
};

export default TicketCard;
