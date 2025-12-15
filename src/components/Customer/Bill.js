import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Header from '../Header';
import './Bill.css';

function formatDate(dateString) {
  const date = new Date(dateString);
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
}

function Bill() {
  const { paymentId } = useParams();
  const [billDetails, setBillDetails] = useState(null);
  const [bookingChildDetails, setBookingChildDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBillDetails = async () => {
      try {
        const response = await fetch(`/api/bill/${paymentId}`);
        if (!response.ok) {
          throw new Error(`Failed to fetch bill details: ${response.status}`);
        }
        const { billDetails, bookingChildDetails } = await response.json();
        setBillDetails(billDetails);
        setBookingChildDetails(bookingChildDetails);
        setLoading(false);
      } catch (error) {
        setError(error.message);
        setLoading(false);
      }
    };

    fetchBillDetails();

    return () => {
      // Cleanup code if needed
    };
  }, [paymentId]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!billDetails || !bookingChildDetails) {
    return <div>No bill details found</div>;
  }

  return (
    <div className="bill-main">
      <Header />
      <div className="bill-container">
        <div className="bill-header">
          <img src="company_logo.png" alt="Company Logo" className="logo" />
          <h1>Aquaholic</h1>
          <p>Email: info@aquaholic.com</p>
        </div>
        <div className="bill-details">
          <p>Bill Number: AQ-240{billDetails.payment_id}</p>
          <p>Bill Date: {formatDate(billDetails.payment_date)}</p>
        </div>
        
        <div className="bill-customer-details">
            <h6>Package Details</h6>
          <p>Package Name: {billDetails.pkg_name}</p>
          <p>Category: {billDetails.cat_name}-{billDetails.subcat_name}</p>
          <p>No Of Persons: {billDetails.no_persons}</p>
          <p>Check-in Date: {formatDate(billDetails.booking_date)}</p>

        </div>

        <div className="bill-customer-details">
        <h6>Crew Details</h6>
          <p>Captain: {billDetails.captain_name}-{billDetails.captain_no}</p>
          <p>Cook: {billDetails.cook_name}-{billDetails.cook_no}</p>
        </div>
        <table className="bill-table">
          <thead>
            <tr>
              <th>Passenger Name</th>
              <th>Age</th>
              <th>Gender</th>
            </tr>
          </thead>
          <tbody>
            {bookingChildDetails.passengerDetails.map((passenger, index) => (
              <tr key={index}>
                <td>{passenger.passenger_name}</td>
                <td>{passenger.age}</td>
                <td>{passenger.gender}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>Thank you for choosing us!</p>
      </div>
    </div>
  );
}

export default Bill;
