import React from 'react';
import { BrowserRouter as Router, Route, Link } from 'react-router-dom';

function StaffPanel() {
  return (
      <div className="staff-panel">
        <div className="sidebar">
          <ul>
            <li>
              <Link to="/dashboard">Dashboard</Link>
            </li>
            <li>
              <Link to="/profile">Profile</Link>
            </li>
            <li>
              <Link to="/duties">Duties</Link>
            </li>
          </ul>
        </div>
    
      </div>
  );
}


export default StaffPanel;
