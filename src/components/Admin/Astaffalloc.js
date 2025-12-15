import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Staffallocation.css'

function formatDate(dateString) {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  }
  
function Astaffalloc() {
  const navigate = useNavigate();
  const bookingRef = useRef();
  const captainRef = useRef();
  const cookRef = useRef();
  const startDateRef = useRef();
  const endDateRef = useRef();
  const startTimeRef = useRef();
  const endTimeRef = useRef();


  const [bookings, setBookings] = useState([]);
  const [captains, setCaptains] = useState([]);
  const [cooks, setCooks] = useState([]);

  useEffect(() => {
    // Fetch bookings from the server
    const fetchBookings = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/bookingsaloc');
        const data = await response.json();
        setBookings(data.data);
      } catch (error) {
        console.error('Error fetching bookings:', error);
      }
    };

    // Fetch captains from the server
    const fetchCaptains = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/staffalloc?role=Captain');
        const data = await response.json();
        setCaptains(data.data);
      } catch (error) {
        console.error('Error fetching captains:', error);
      }
    };

    // Fetch cooks from the server
    const fetchCooks = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/staffalloc?role=Cook');
        const data = await response.json();
        setCooks(data.data);
      } catch (error) {
        console.error('Error fetching cooks:', error);
      }
    };

    fetchBookings();
    fetchCaptains();
    fetchCooks();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const data = {
      bookingId: bookingRef.current.value,
      captainId: captainRef.current.value,
      cookId: cookRef.current.value,
      startDate: startDateRef.current.value,
      endDate: endDateRef.current.value,
      startTime: startTimeRef.current.value,
      endTime: endTimeRef.current.value,

    };

    try {
      const response = await fetch('http://localhost:3000/api/staff_allocation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const responseData = await response.json();

      if (response.ok) {
        if (responseData.success) {
          alert('Staff allocated successfully');
          navigate('/admin/admin/Staffalloc');
        } else {
          alert(responseData.message);
        }
      } else {
        console.error(`HTTP error! Status: ${response.status}`, responseData);
        alert(responseData.message);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred. Please try again later.');
    }
  };
  return (
    <div className="wrapper">
      <form className="allocation-form" onSubmit={handleSubmit}>
        <div className="allocation-container">
          <h1 className="allocation-gradient-text">Allocate Staff</h1>
          <div className="allocation-Underline"></div>
          <div className="row">
          <select className="form-control form-row" ref={bookingRef} required>
                <option value="">Select Booking</option>
                {bookings.map((booking) => (
                  <option key={booking.booking_master_id} value={booking.booking_master_id}>
                    {booking.passenger_name}-{formatDate(booking.booking_date)}
                  </option>
                ))}
              </select>
            <div className="col-md-6">
             
              <select className="form-control form-row" ref={captainRef} required>
                <option value="">Select Captain</option>
                {captains.map((captain) => (
                  <option key={captain.staff_id} value={captain.staff_id}> 
                    {captain.s_fname}-{captain.s_role}
                  </option>
                ))}
              </select>
              <select className="form-control form-row" ref={cookRef} required>
                <option value="">Select Cook</option>
                {cooks.map((cook) => (
                  <option key={cook.staff_id} value={cook.staff_id}>
                    {cook.s_fname}-{cook.s_role}
                  </option>
                ))}
              </select>
              <input
                type="text"
                onFocus={(e) => { e.target.type = 'date'; }}
                className="alloc-form form-control form-row"
                placeholder="Start Date" 
                ref={startDateRef}
                required
                />
            </div>
            <div className="col-md-6">
        <input
          type="text"
          onFocus={(e) => { e.target.type = 'date'; }}
          className="alloc-form form-control form-row"
          ref={endDateRef}
          placeholder="End Date"
          required
        />

        <input
          type="text"
          onFocus={(e) => { e.target.type = 'time'; }}
          className="alloc-form form-control form-row"
          ref={startTimeRef}
          placeholder="Start Time"
          required
        />

        <input
          type="text"
          onFocus={(e) => { e.target.type = 'time'; }}
          className="alloc-form form-control form-row"
          ref={endTimeRef}
          placeholder="End Time"
          required
        />
      </div>
          </div>
          <div className="button-container">
            <button type="submit" className="btn allocation-submit-button btn-primary">
              Allocate Staff
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

  


export default Astaffalloc;
