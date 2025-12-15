// Ustaffalloc.js
import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './Ustaffallocation.css'

function formatDate(dateString) {
  const date = new Date(dateString);
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
}


const formatDatefn = (dateString) => {
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};


function Ustaffalloc() {
  const { allocationId } = useParams();
  const navigate = useNavigate();
  const bookingRef = useRef();
  const captainRef = useRef();
  const cookRef = useRef();
  const startDateRef = useRef();
  const endDateRef = useRef();
  const startTimeRef = useRef();
  const endTimeRef = useRef();
  const statusRef = useRef();

  const [editMode, setEditMode] = useState(false);
  const [allocation, setAllocation] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [captains, setCaptains] = useState([]);
  const [cooks, setCooks] = useState([]);
  const [formData, setFormData] = useState({
    bookingId: '',
    captainId: '',
    cookId: '',
    startDate: '',
    endDate: '',
    startTime: '',
    endTime: '',
    status: '',
  });
  useEffect(() => {
    const fetchAllocationDetails = async () => {
      try {
        const response = await fetch(`http://localhost:3000/api/staffallocation_dtls/${allocationId}`);
        const data = await response.json();
        setAllocation(data.success ? data.data : null);
      } catch (error) {
        console.error('Error fetching allocation details:', error);
      }
    };

    const fetchBookings = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/bookingsaloc');
        const data = await response.json();
        setBookings(data.success ? data.data : []);
      } catch (error) {
        console.error('Error fetching bookings:', error);
      }
    };

    const fetchCaptains = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/staffalloc?role=Captain');
        const data = await response.json();
        setCaptains(data.success ? data.data : []);
      } catch (error) {
        console.error('Error fetching captains:', error);
      }
    };

    const fetchCooks = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/staffalloc?role=Cook');
        const data = await response.json();
        setCooks(data.success ? data.data : []);
      } catch (error) {
        console.error('Error fetching cooks:', error);
      }
    };

    fetchAllocationDetails();
    fetchBookings();
    fetchCaptains();
    fetchCooks();
  }, [allocationId]);

  useEffect(() => {
    if (allocation) {
      setFormData({
        bookingId: allocation.booking_master_id,
        captainId: allocation.captain_id,
        cookId: allocation.cook_id,
        startDate: formatDatefn(allocation.st_date),
        endDate: formatDatefn(allocation.end_date),
        startTime: allocation.st_time,
        endTime: allocation.end_time,
        status: allocation.alloc_status,
      });
    }
  }, [allocation]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleEditClick = () => {
    setEditMode(true);
  };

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
      status: statusRef.current.value,
    };

    try {
      const response = await fetch(`http://localhost:3000/api/staffallocation_update/${allocationId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const responseData = await response.json();

      if (response.ok) {
        if (responseData.success) {
          alert('Staff allocation updated successfully');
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
    setEditMode(false);
  };

  

  return (
    <div className="wrapper">
      <form className="uallocation-form" >
        <div className="uallocation-container">
          <h1 className="uallocation-gradient-text">Update Staff Allocation</h1>
          <div className="uallocation-Underline"></div>
          <div className="row">
            <div className="col-md-6">
              <select className="form-control form-row" ref={bookingRef} name="bookingId" value={formData.bookingId} onChange={handleChange} readOnly={!editMode} required >
                <option value="">Select Booking</option>
                {bookings.map((booking) => (
                  <option key={booking.booking_master_id} value={booking.booking_master_id}>
                    {booking.passenger_name}-{formatDate(booking.booking_date)}
                  </option>
                ))}
              </select>
              <select className="form-control form-row" ref={captainRef} name="captainId" value={formData.captainId} onChange={handleChange} readOnly={!editMode} required >
                <option value="">Select Captain</option>
                {captains.map((captain) => (
                  <option key={captain.staff_id} value={captain.staff_id}>
                    {captain.s_fname}-{captain.s_role}
                  </option>
                ))}
              </select>
              <select className="form-control form-row" ref={cookRef}  name="cookId" value={formData.cookId} onChange={handleChange} readOnly={!editMode} required >
                <option value="">Select Cook</option>
                {cooks.map((cook) => (
                  <option key={cook.staff_id} value={cook.staff_id}>
                    {cook.s_fname}-{cook.s_role}
                  </option>
                ))}
              </select>
              <input
                type="date"
                className="alloc-form form-control form-row"
                placeholder="Start Date"
                ref={startDateRef}
                value={formData.startDate}
                onChange={handleChange}
                readOnly={!editMode} required 
              />
            </div>
            <div className="col-md-6">
              <input
                type="date"
                className="alloc-form form-control form-row"
                ref={endDateRef}
                placeholder="End Date"
                value={formData.endDate}
                onChange={handleChange}
                readOnly={!editMode} required 
              />

              <input
                type="time"
                className="alloc-form form-control form-row"
                ref={startTimeRef}
                placeholder="Start Time"
                value={formData.startTime}
                onChange={handleChange}
                readOnly={!editMode} required 
              />

              <input
                type="time"
                className="alloc-form form-control form-row"
                ref={endTimeRef}
                placeholder="End Time"
                value={formData.endTime}
                onChange={handleChange}
                readOnly={!editMode} required 
              />

              <select className="form-control form-row" ref={statusRef} name="status" value={formData.status} onChange={handleChange} readOnly={!editMode} required >
                <option value="">Select Status</option>
                <option value="true">Active</option>
                <option value="false">Inactive</option>
              </select>
            </div>
          </div>
          <div className="button-container">
          {editMode ? (
              <button type="button" className="btn uallocation-submit-button btn-primary" onClick={handleSubmit}  >
                Save
              </button>
            ) : (
              <button type="button" className="btn uallocation-submit-button btn-primary" onClick={handleEditClick}>
                Edit
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}

export default Ustaffalloc;
