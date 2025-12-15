import React, { useState, useEffect } from 'react';
import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Viewbookings() {
  const [bookingData, setBookingData] = useState([]);
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/viewbookings');
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        setBookingData(data);
      } catch (error) {
        console.error('Error fetching booking data:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="cust-container f mt-4">
      <Card>
        <Card.Header>
          <h1 className="cust-tblHeading mb-0">Booking Details</h1>
          <Link to="AdminBookings/viewcbookings">
            <Button className="add" variant="success">
              Cancelled
            </Button>
          </Link>
        </Card.Header>
        <Card.Body>
          <div className="table-responsive">
            <table className="table table-hover table-light">
              <thead>
                <tr>
                  <th scope="col">Sl.No</th>
                  <th scope="col">Passenger Names</th>
                  <th scope="col">Package</th>
                  <th scope="col">Category</th>
                  <th scope="col">Amount</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {bookingData.map((booking,index) => (
                  <tr key={booking.payment_id}>
                    <td scope="row">{index + 1}</td>
                    <td>{booking.passenger_names}</td>
                    <td>{booking.pkg_name}</td>
                    <td>{booking.cat_name}-{booking.subcat_name}</td>
                    <td>{booking.payment_amount}</td>
                    <td>{booking.booking_status ? 'Confirmed' : 'Cancelled'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
}

export default Viewbookings;
