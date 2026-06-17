import { useState } from 'react';
import '../style/TableReservation.css';

const TableReservation = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    guests: '2 Persons',
    date: '',
    time: '08:00 PM'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    
    // Construct automated clean text string for the WhatsApp API
    const messageString = `Greetings The Larkana Bistro! I would like to request a table reservation.%0A%0A` +
      `👤 *Name:* ${formData.fullName}%0A` +
      `📞 *Phone:* ${formData.phone}%0A` +
      `👥 *Guests:* ${formData.guests}%0A` +
      `📅 *Date:* ${formData.date}%0A` +
      `⏱️ *Time:* ${formData.time}`;

    // Target restaurant hotline integration link
    const whatsappHotline = `https://wa.me/923001234567?text=${messageString}`;
    window.open(whatsappHotline, '_blank');
  };

  return (
    <section className="bistro-reservation" id="reservation">
      <div className="container reservation-grid">
        
        {/* Left Side: Conversion Value Proposition Content */}
        <div className="reservation-info-side">
          <span className="res-tagline">Secure Your Spot</span>
          <h2 className="res-heading">Book A Table For Your Next Memorable Meal</h2>
          <p className="res-subtext">
            Planning a weekend family dinner, a birthday bash, or an exclusive high-end corporate meeting? Skip the busy busy phone queues—reserve your space in under 60 seconds.
          </p>
          
          <div className="res-highlights">
            <div className="res-highlight-item">
              <span className="res-highlight-icon">✨</span>
              <div>
                <h4>Zero Booking Fees</h4>
                <p>Completely free online registration confirmation.</p>
              </div>
            </div>
            <div className="res-highlight-item">
              <span className="res-highlight-icon">🍷</span>
              <div>
                <h4>Premium Seating</h4>
                <p>Get priority access to our air-conditioned lounges or outdoor terrace spots.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: High-Converting Native Interactive Form */}
        <div className="reservation-form-side">
          <form className="booking-form-wrapper" onSubmit={handleFormSubmit}>
            <h3 className="form-title">Reservation Details</h3>
            
            <div className="form-input-group">
              <label>Full Name</label>
              <input 
                type="text" 
                name="fullName" 
                placeholder="e.g. Ahmed Ali" 
                required 
                value={formData.fullName}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-input-group">
              <label>Phone Number</label>
              <input 
                type="tel" 
                name="phone" 
                placeholder="e.g. 03001234567" 
                required 
                value={formData.phone}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-split-row">
              <div className="form-input-group">
                <label>Total Guests</label>
                <select name="guests" value={formData.guests} onChange={handleInputChange}>
                  <option value="1 Person">1 Person</option>
                  <option value="2 Persons">2 Persons</option>
                  <option value="4 Persons">4 Persons</option>
                  <option value="6+ Family Pack">6+ Family Pack</option>
                </select>
              </div>

              <div className="form-input-group">
                <label>Target Date</label>
                <input 
                  type="date" 
                  name="date" 
                  required 
                  value={formData.date}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="form-input-group">
              <label>Preferred Time Slot</label>
              <select name="time" value={formData.time} onChange={handleInputChange}>
                <option value="12:30 PM (Lunch)">12:30 PM (Lunch)</option>
                <option value="04:00 PM (Hi-Tea)">04:00 PM (Hi-Tea)</option>
                <option value="08:00 PM (Dinner)">08:00 PM (Dinner)</option>
                <option value="10:00 PM (Late Night)">10:00 PM (Late Night)</option>
              </select>
            </div>

            <button type="submit" className="btn-submit-booking">
              Confirm Reservation via WhatsApp 🚀
            </button>
          </form>
        </div>

      </div>
    </section>
  );
};

export default TableReservation;