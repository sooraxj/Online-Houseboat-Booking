import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import UserContext from '../UserContext';
import Header from '../Header';
import Footer from '../Footer';
import './Mybookings.css';

function formatDate(dateString) {
  const date = new Date(dateString);
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
}

function MyBookings() {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBookings = async () => {
    try {
      const response = await fetch('/api/mybookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ userId: user.userId })
      });

      if (!response.ok) {
        window.location.href = '/Loader';
      }

      const data = await response.json();
      setBookings(data);
      setLoading(false);
    } catch (error) {
      setError(error.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!user) {
      navigate('/Login');
    } else {
      fetchBookings();
    }

    return () => {
      // Cleanup code if needed
    };
  }, [user, navigate]);

  if (!user) {
    return null; // or any other fallback for when user is not available
  }

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  const handleCancel = async (bookingId, paymentId) => {
    const confirmCancel = window.confirm('Do you really want to cancel?');
    if (confirmCancel) {
      try {
        const response = await fetch(`/api/cancelBooking/${bookingId}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ paymentId })
        });
  
        if (!response.ok) {
          throw new Error('Failed to cancel booking');
        }
  
        fetchBookings();
      } catch (error) {
        setError(error.message);
      }
    }
  };

  const handleRefund = (paymentId) => {
    // Navigate to Refund page with the payment ID
    navigate(`/Refund/${paymentId}`);
  };
  
  
  const handleView = (paymentId) => {
    // Navigate to Bill page with the booking ID
    navigate(`/Bill/${paymentId}`);
  };

  const handleAddFeedback = (paymentId) => {
    // Redirect to Myfeedbacks page with customer_id
    navigate(`/Myfeedbacks/${paymentId}`);
  };

  return (
    <div className="mybookings-main">
        <Header/>
      <h1 className="Mybookings-hd">My Bookings</h1>
      <table className="mybookings table">
        <thead>
          <tr>
            <th>Package Name</th>
            <th>Passengers</th>
            <th>Booking Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map(booking => (
            <tr key={booking.booking_master_id}>
              <td>{booking.pkg_name}</td>
              <td>{booking.passenger_names.join(', ')}</td>
              <td>{formatDate(booking.booking_date)}</td>
              <td style={{ color: booking.booking_status ? 'green' : 'red', fontWeight: 'bold' }}>
                {booking.booking_status ? 'Confirmed' : 'Cancelled'}
              </td>
              <td>
              {booking.booking_status ?
                <button onClick={() => handleCancel(booking.booking_master_id, booking.payment_id)}>Cancel</button>
                :
                <button onClick={() => handleRefund(booking.payment_id)}>Refund</button>
              }
                <button onClick={() => handleView(booking.payment_id)}>View</button>
                <button onClick={() => handleAddFeedback(booking.payment_id)}>Feedback</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MyBookings;
