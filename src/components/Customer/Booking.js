// Booking.js
import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../Header';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Booking.css';
import UserContext from '../UserContext';

function Booking() {
    const { user } = useContext(UserContext);
  
    if (!user) {
      navigate('/Login');
    }
    
  const { packageId } = useParams();
  const [packageDetails, setPackageDetails] = useState({});
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedFormDate, setSelectedFormDate] = useState('');
  const [passengerDetails, setPassengerDetails] = useState([]);
  const [availabilityStatus, setAvailabilityStatus] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPackageDetails = async () => {
      try {
        const response = await fetch(`/api/PackageDetails/${packageId}`);
        const data = await response.json();

        if (response.ok) {
          setPackageDetails(data.data || {});
        } else {
          console.error('Error fetching package details');
        }
      } catch (error) {
        console.error('Error fetching package details');
      }
    };

    fetchPackageDetails();
  }, [packageId]);

  const checkAvailability = async () => {
    try {
      const response = await fetch(`/api/CheckAvailability/${packageId}/${selectedDate}`);
      const data = await response.json();

      if (response.ok) {
        setAvailabilityStatus(data.available);
      } else {
        console.error('Error checking availability');
      }
    } catch (error) {
      console.error('Error checking availability');
    }
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();

    // Check availability for the selected date in the form
    if (selectedFormDate) {
      try {
        const response = await fetch(`/api/CheckAvailability/${packageId}/${selectedFormDate}`);
        const data = await response.json();

        if (response.ok) {
          if (!data.available) {
            alert('Package is not available for the selected date. Please choose another date.');
            return;
          }
        } else {
          console.error('Error checking availability');
          return;
        }
      } catch (error) {
        console.error('Error checking availability');
        return;
      }
    } else {
      alert('Please select a date before submitting.');
      return;
    }

    navigate('/payment', {
        state: {
          packageId, 
          packageDetails,
          selectedFormDate,
          passengerDetails,
        },
      });
  };

  const renderPassengerForm = () => {
    return (
      <div className="passenger-info">
        <h1 className="pass-dtl-hd">Passenger Details</h1>
        {/* New input for the date outside the loop */}
        <label htmlFor="selected-form-date">Select Date</label>
        <input
          type="date"
          id="selected-form-date"
          value={selectedFormDate}
          onChange={(e) => setSelectedFormDate(e.target.value)}
          required
        />

        <form onSubmit={handleBookingSubmit}>
          <table className="passenger-table table">
            <thead>
              <tr>
                <th scope="col">Passenger Name</th>
                <th scope="col">Age</th>
                <th scope="col">Gender</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: packageDetails.no_persons }, (_, rowIndex) => (
                <tr key={rowIndex}>
                  <td>
                    <input
                      type="text"
                      value={passengerDetails[rowIndex]?.name || ''}
                      onChange={(e) => updatePassengerDetails(rowIndex, 'name', e.target.value)}
                      className="pcontrol"
                      required
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={passengerDetails[rowIndex]?.age || ''}
                      onChange={(e) => updatePassengerDetails(rowIndex, 'age', e.target.value)}
                      className="pcontrol"
                      required
                    />
                  </td>
                  <td>
                    <select
                      value={passengerDetails[rowIndex]?.gender || ''}
                      onChange={(e) => updatePassengerDetails(rowIndex, 'gender', e.target.value)}
                      className="pcontrol"
                      required
                    >
                      <option value="">Select Gender</option>
                      <option value="M">Male</option>
                      <option value="F">Female</option>
                      <option value="O">Others</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <button className="bksub-btn" type="submit">Submit</button>
        </form>
      </div>
    );
  };

  const updatePassengerDetails = (index, field, value) => {
    const updatedPassengers = [...passengerDetails];
    updatedPassengers[index] = {
      ...updatedPassengers[index],
      [field]: value,
    };
    setPassengerDetails(updatedPassengers);
  };

  return (
    <div className="Bmain-container">
      <Header />
      <div className="booking-container">
        <h1 className="avl-chk-hd">Check Availability</h1>
        <h3>{packageDetails.pkg_name} - {packageDetails.no_persons} Persons</h3>
        <input
          type="date"
          id="selected-date"  
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          required
        />
        <button className="avl-btn" onClick={checkAvailability}>Check</button>
        {availabilityStatus !== null && (
            <p className={`Pkgavailability ${availabilityStatus ? 'available' : 'not-available'}`}>
            {availabilityStatus ? 'Package is available' : 'Package is not available'}
            </p>
        )}
      </div>
      {renderPassengerForm()}
    </div>
  );
}

export default Booking;
