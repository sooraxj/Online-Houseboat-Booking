import React, { useEffect, useState, useContext } from 'react';
import './Sidebar.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShip } from '@fortawesome/free-solid-svg-icons';
import { faHamburger } from '@fortawesome/free-solid-svg-icons';
import { Link, Routes, Route, useNavigate } from 'react-router-dom';
import UserContext from '../UserContext';
function Sidebar() {
  const navigate = useNavigate();

  const { user, setUser } = useContext(UserContext);

  const handleLogout = () => {
    setUser(null); 
    navigate('/'); 
  };  
  return (
    <div className="sideContainer">
      <div className='bg-black sidebar p-2'>
        <div className='m-2'>
          <i className='bi bi-bootstrap-fill me-3 fs-4'></i>
          <span className='brand-name fs-4'>Admin Panel</span>
        </div>
        <hr className='text-dark' />
        <div className='list-group list-group-flush'>
          <Link to="admin/*" className='list-group-item py-2'>
            <i className='bi bi-speedometer2 fs-5 me-3'></i>
            <span>Dashboard</span>
          </Link>

          <Link to="admin/Customers" className='list-group-item py-2 '>
            <i className='bi bi-person fs-5 me-3'></i>
            <span>Customers</span>
          </Link>

          <Link to="admin/Staffs" className='list-group-item py-2'>
            <i className='bi bi-person-fill fs-5 me-3'></i>
            <span>Staffs</span>
          </Link>
          
          <Link to="admin/Boats" className='list-group-item py-2'>
            <i className='bi bi-ship fs-5 me-3'><FontAwesomeIcon icon={faShip} size="1x" /></i>
            <span>Boats </span>
            <i className='bi bi-box-arrow-in-right fs-5 me-3'> </i>
          </Link>

          <Routes>
            <Route
              path="admin/Boats"
              element={
                <div>
                  <Link to="Boats/Category" className='list-group-item py-2'>
                    <i className='bi bi-box fs-5 me-3'></i>
                    <span>Boat Category</span>
                  </Link>
                  <Link to="Boats/Subcategory" className='list-group-item py-2'>
                    <i className='bi bi-archive fs-5 me-3'></i>
                    <span>Boat Subcategory</span>
                  </Link>
                </div>
              }
            />
          </Routes>

          <Link to="admin/Foods" className='list-group-item py-2'>
            <i className='bi bi-egg-fried fs-5 me-3'></i>
            <span>Foods </span>
            <i className='bi bi-box-arrow-in-right fs-5 me-3'> </i>
          </Link>
          <Routes>
          <Route
              path="admin/Foods"
              element={
                <div>
                  <Link to="FCategory" className='list-group-item py-2'>
                    <i className='bi bi-box fs-5 me-3'></i>
                    <span>Food Category</span>
                  </Link>
                </div>
              }
            />
          </Routes>

          <Link to="admin/Packages" className='list-group-item py-2'>
            <i className='bi bi-box2-fill fs-5 me-3'></i>
            <span>Packages</span>
          </Link>
          <Link to="admin/FP" className='list-group-item py-2'>
            <i className='bi bi-ship-fill fs-5 me-3'><FontAwesomeIcon icon={faHamburger} /></i>
            <span>Package Foods</span>
          </Link>

          <Link to="admin/Staffalloc" className='list-group-item py-2'>
            <i className='bi bi-egg-fried fs-5 me-3'></i>
            <span>Staff Allocation</span>
          </Link>
          
          <Link to="admin/AdminBookings" className='list-group-item py-2'>
            <i className='bi bi-power fs-5 me-3'></i>
            <span>Bookings</span>
          </Link>
          <button onClick={handleLogout} className='lgtbtn list-group-item py-2'>
          <i className='bi bi-power fs-5 me-3'></i>
          <span>Logout</span>
          </button>

        </div>
      </div>
    </div>
  );
}

export default Sidebar;
