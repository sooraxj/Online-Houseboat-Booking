import React, { useEffect, useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaUser } from 'react-icons/fa';
import './Navbar.css';
import UserContext from '../UserContext';

function Navbar() {
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const { user, setUser } = useContext(UserContext);
  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  
  if (!user) {
    navigate('/Login');
  }

  const handleLogout = () => {
    setUser(null); 
    navigate('/'); 
  };  

  return (
    <div className="navbar-container">
      <div className="navbar-content">
          
        {/* <input type="text" placeholder="Search" className="search-bar" /> */}
        <div className="user-icon" onClick={toggleDropdown}>
          <FaUser size={24} />
          {isDropdownOpen && (
            <div className="dropdown-menu">
              <button onClick={handleLogout} className="button-link-nav">
                      Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Navbar;
