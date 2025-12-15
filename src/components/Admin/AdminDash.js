import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import 'bootstrap-icons/font/bootstrap-icons.css'; // Import Bootstrap icons styles
import './AdminDash.css';

function AdminDash({ Toggle }) {
  const [statistics, setStatistics] = useState({
    customers: 0,
    staff: 0,
    houseboats: 0,
    foods: 0,
  });

  useEffect(() => {
    // Fetch statistics data from the server
    fetch('/api/statistics')
      .then((response) => response.json())
      .then((data) => setStatistics(data))
      .catch((error) => console.error('Error fetching statistics:', error));
  }, []); // Empty dependency array to run the effect only once

  return (
    <div>
      <Navbar Toggle={Toggle} />
      <div className='admin-dash-container'>
        <div className='admin-stat-box'>
          <div className='admin-stat'>
            <i className='bi bi-person icon'></i>
            <h3 className='fs-2'>{statistics.customers}</h3>
            <p className='fs-5'>Customers</p>
          </div>
        </div>
        <div className='admin-stat-box'>
          <div className='admin-stat'>
            <i className='bi bi-people icon'></i>
            <h3 className='fs-2'>{statistics.staff}</h3>
            <p className='fs-5'>Staff</p>
          </div>
        </div>
        <div className='admin-stat-box'>
          <div className='admin-stat'>
            <i className='bi bi-house-door icon'></i>
            <h3 className='fs-2'>{statistics.houseboats}</h3>
            <p className='fs-5'>Houseboats</p>
          </div>
        </div>
        <div className='admin-stat-box'>
          <div className='admin-stat'>
            <i className='bi bi-egg icon'></i>
            <h3 className='fs-2'>{statistics.foods}</h3>
            <p className='fs-5'>Foods</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDash;
