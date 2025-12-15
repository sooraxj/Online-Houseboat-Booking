// Refund.js

import React, { useEffect, useState } from 'react';
import { useParams,Link } from 'react-router-dom';
import Header from '../Header';
import '../Customer/Refund.css';

function Refund() {
  const { paymentId } = useParams();
  const [refundAmount, setRefundAmount] = useState(null);

  useEffect(() => {
    // Fetch refund amount for the paymentId
    const fetchRefundAmount = async () => {
      try {
        const response = await fetch(`/api/getRefundAmount/${paymentId}`);
        if (!response.ok) {
          throw new Error('Failed to fetch refund amount');
        }
        const data = await response.json();
        setRefundAmount(data.refund_amount);
      } catch (error) {
        console.error('Error:', error.message);
      }
    };

    fetchRefundAmount();
  }, [paymentId]);

  return (
    <div className="Refund-main"> 
    <Header />
    <div className="Refund-container">
      <h2>Cancelled!</h2>
      <div className="refund-text-center">
        <h3>Your Booking has been cancelled successfully.</h3>
        <p>The refund will be credited to your account within 7 working days.</p>
        {refundAmount !== null ? (
          <div className="refund-amount">Refund Amount: ₹{refundAmount}</div>
        ) : (
          <p>Loading refund amount...</p>
        )}
        <br />
        <br />
        <Link className="Refund-btn" to="/Home">Back to Home </Link>
      </div>
    </div>
    <br />
    <a href="#rules" className="pbtn">Refund Rules</a>

    <div class="Refund-rules" id="rules">
        <h3 align="center">Refund Rules</h3><br/>
        <div class="Refund-table-container">
    <table class="table table-bordered">
        <thead class="thead-dark">
            <tr>
                <th scope="col">Refund</th>
                <th scope="col">Duration</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>100% Refund</td>
                <td>15 Days prior to the date</td>
            </tr>
            <tr>
                <td>75 % Refund</td>
                <td>if cancelled 15 &gt; 7 days in Check In.</td>
            </tr>
            <tr>
                <td>50 % Refund</td>
                <td>if cancelled 7 &gt; 5 days in Check In.</td>
            </tr>
            <tr>
                <td>25 % Refund</td>
                <td>if cancelled 5 &gt; 3 days in Check In.</td>
            </tr>
            <tr>
                <td>No refund</td>
                <td>if cancelled 3 &gt; 0 days in Check In.</td>
            </tr>
        </tbody>
    </table>
</div>

    </div>
  </div>

  );
}

export default Refund;
