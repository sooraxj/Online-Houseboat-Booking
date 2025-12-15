import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Card, Button } from 'react-bootstrap';
import './Customers.css';

function formatDate(dateString) {
  const date = new Date(dateString);
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
}

function StaffAllocation() {
  const [staffAllocations, setStaffAllocations] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStaffAllocations = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/staff_allocations_view');
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        setStaffAllocations(data.data);
      } catch (error) {
        console.error('Error fetching staff allocations:', error);
      }
    };

    fetchStaffAllocations();
  }, []);


  const handleEdit = (allocationId) => {
    console.log(`Edit staff allocation with ID: ${allocationId}`);
    navigate(`Staffalloc/Ustaffalloc/${allocationId}`);
  };

  const handleAdd = () => {
    console.log('Add new Food');
  };

  const formatTime = (timeString) => {
    const [hoursStr, minutesStr] = timeString.split(':');  
    const hours = parseInt(hoursStr, 10);
    const minutes = parseInt(minutesStr, 10);
    const formattedHours = hours.toString().padStart(2, '0');
    const formattedMinutes = minutes.toString().padStart(2, '0');
    return `${formattedHours}:${formattedMinutes}`;
  };
  
  

  return (

      <div className="cust-container f mt-4">
        <Card>
          <Card.Header>
            <h1 className="cust-tblHeading mb-0">Staff Allocation</h1>
            <Link to="Staffalloc/Astaffalloc">
              <Button className="add" variant="success" onClick={handleAdd}>
                Add
              </Button>
            </Link>
          </Card.Header>
          <Card.Body>
            <div className="table-responsive">
              <table className="table table-hover table-light">
              <thead>
            <tr>
              <th scope="col">Sl.No</th>
              <th scope="col">Captain</th>
              <th scope="col">Cook</th>
              <th scope="col">Passenger Names</th>
              <th scope="col">Start Date</th>
              <th scope="col">End Date</th>
              <th scope="col">Start Time</th>
              <th scope="col">End Time</th>
              <th scope="col">Status</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {staffAllocations.map((allocation, index) => (
              <tr key={allocation.Stalloc_id}>
                <td scope="row">{index + 1}</td>
                <td>{allocation.captain_fname}</td>
                <td>{allocation.cook_fname}</td>
                <td>{allocation.passenger_names.join(', ')}</td>
                <td>{formatDate(allocation.st_date)}</td>
                <td>{formatDate(allocation.end_date)}</td>
                <td>{formatTime(allocation.st_time)}</td>
                <td>{formatTime(allocation.end_time)}</td>
                <td>{allocation.alloc_status ? 'Active' : 'Inactive'}</td>
                <td>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => handleEdit(allocation.stalloc_id)}
                  >
                    Edit
                  </button>
                </td>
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


export default StaffAllocation;
