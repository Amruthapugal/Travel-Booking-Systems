import React, { useState } from 'react';
import { MapPin, Calendar, DollarSign, Send, Sparkles } from 'lucide-react';
import './TripPlanner.css';

const TripPlanner = () => {
    const [formData, setFormData] = useState({ destination: '', budget: '', dates: '' });
    const [plan, setPlan] = useState(null);
    const [loading, setLoading] = useState(false);

    const handlePlan = (e) => {
        e.preventDefault();
        setLoading(true);
        // Mock AI Trip Planning
        setTimeout(() => {
            setPlan({
                destination: formData.destination,
                itinerary: [
                    { day: 1, activity: `Arrival at ${formData.destination} and local exploration.` },
                    { day: 2, activity: "Visit main attractions and famous landmarks." },
                    { day: 3, activity: "Day trip to nearby scenic spots and local dining." }
                ],
                estimatedCost: `$${formData.budget - 50} - $${formData.budget}`
            });
            setLoading(false);
        }, 1500);
    };

    return (
        <div className="planner-page fade-in">
            <header className="planner-header">
                <h1>Smart <span className="gradient-text">Trip Planner</span></h1>
                <p>Tell us your preferences, and our AI will craft the perfect itinerary.</p>
            </header>

            <div className="planner-container">
                <form className="planner-form glass" onSubmit={handlePlan}>
                    <div className="input-group">
                        <label><MapPin size={16} /> Destination</label>
                        <input type="text" placeholder="e.g. Paris, Tokyo, Goa" required onChange={(e) => setFormData({ ...formData, destination: e.target.value })} />
                    </div>
                    <div className="input-group">
                        <label><DollarSign size={16} /> Max Budget (USD)</label>
                        <input type="number" placeholder="e.g. 1000" required onChange={(e) => setFormData({ ...formData, budget: e.target.value })} />
                    </div>
                    <div className="input-group">
                        <label><Calendar size={16} /> Travel Dates</label>
                        <input type="text" placeholder="e.g. Summer 2026" required onChange={(e) => setFormData({ ...formData, dates: e.target.value })} />
                    </div>
                    <button type="submit" className="btn-primary plan-btn" disabled={loading}>
                        {loading ? 'Generating...' : <><Sparkles size={18} /> Generate Plan</>}
                    </button>
                </form>

                {plan && (
                    <div className="plan-results glass fade-in">
                        <h3>Custom Itinerary for {plan.destination}</h3>
                        <div className="itinerary-list">
                            {plan.itinerary.map((item, i) => (
                                <div key={i} className="itinerary-item">
                                    <div className="day-badge">Day {item.day}</div>
                                    <p>{item.activity}</p>
                                </div>
                            ))}
                        </div>
                        <div className="plan-footer">
                            <span className="cost-estimate">Estimated Cost: {plan.estimatedCost}</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TripPlanner;
