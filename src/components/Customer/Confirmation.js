// Confirmation.js
import React from 'react';
import Header from '../Header';
import { useNavigate } from 'react-router-dom';
import './Confirmation.css'; 
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';

function Confirmation() {
  const navigate = useNavigate();

  const handleViewBookings = () => {
    // Navigate to the /booking page
    navigate('/Mybookings');
  };

  return (
    <div className="confirmation-container">
      <Header />
      <div className="confirmation-content">
      
        <i className="check fs-1 mb-3"><FontAwesomeIcon icon={faCheck} size="3x"/></i>
        <h2>Booking Successful!</h2>
        <p>Your booking has been confirmed. Thank you for choosing our services!</p>
        <button className="cnf-primary" onClick={handleViewBookings}>
          View Bookings
        </button>
      </div>
    </div>
  );
}

export default Confirmation;
