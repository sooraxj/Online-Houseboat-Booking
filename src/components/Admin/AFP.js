// AFP.js
import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AFP.css';

function AFP() {
  const navigate = useNavigate();
  const foodNameRef = useRef();
  const pkgNameRef = useRef();

  const [packages, setPackages] = useState([]);
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/ApackageNames'); // Adjust the API endpoint
        const data = await response.json();
        setPackages(data.data);
      } catch (error) {
        console.error('Error fetching package names:', error);
      }
    };

    const fetchFoods = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/Foods');
        const data = await response.json();
        setFoods(data.data);
      } catch (error) {
        console.error('Error fetching foods:', error);
      }
    };

    fetchPackages();
    fetchFoods();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const data = {
      pkgName: pkgNameRef.current.value,
      foodId: foodNameRef.current.value,
    };

    try {
      const response = await fetch('http://localhost:3000/api/AFP', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const responseData = await response.json();

      if (response.ok) {
        if (responseData.success) {
          alert('Package Food Added Successfully');
          navigate('/admin/admin/FP');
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
      <form className="afp-form" onSubmit={handleSubmit}>
        <div className="afp-container">
          <h1 className="afp-gradient-text">Add Package Food</h1>
          <div className="afp-Underline"></div>
          <div className="row">
            <div className="col-md-12">
              <select className="form-control form-row" ref={pkgNameRef} required>
                <option value="">Select Package</option>
                {packages.map((pkg) => (
                  <option key={pkg.pkg_mast_id} value={pkg.pkg_mast_id}>
                    {pkg.pkg_name}
                  </option>
                ))}
              </select>
              <select className="form-control form-row" ref={foodNameRef} required>
                <option value="">Select Food</option>
                {foods.map((food) => (
                  <option key={food.food_id} value={food.food_id}>
                    {food.food_name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="button-container">
            <button type="submit" className="btn afp-submit-button btn-primary">
              Add Food
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default AFP;
