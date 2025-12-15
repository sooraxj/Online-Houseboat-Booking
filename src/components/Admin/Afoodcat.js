// Import necessary modules
import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Afoodcat.css';  
import 'bootstrap/dist/css/bootstrap.min.css';

function Afoodcat() {
  const navigate = useNavigate();
  const FoodCatRef = useRef();
  const FoodCatDescRef = useRef();

  const handleSubmit = async (event) => {
    event.preventDefault();

    const data = {
      FoodCatname: FoodCatRef.current.value,
      FoodCatdesc: FoodCatDescRef.current.value,
    };

    try {
      const response = await fetch('http://localhost:3000/api/Afoodcat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const responseData = await response.json();

      if (response.ok) {
        if (responseData.success) {
          alert('Food Category Added Successfully');
          navigate('/admin/admin/Foods/FCategory');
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
      <form className="afoodcat-form" onSubmit={handleSubmit}>
        <div className="afoodcat-container">
          <h1 className="afoodcat-gradient-text">Add Food Category</h1>
          <div className="afoodcat-Underline"></div>
          <div className="row">
            <div className="col-md-12">
              <input type="text" className="form-control form-row" placeholder="Food Category Name" ref={FoodCatRef} required />
              <textarea rows={2} cols={2} className="form-control form-row" placeholder="Food Category Description" ref={FoodCatDescRef} required />
            </div>
          </div>
          <div className="button-container">
            <button type="submit" className="btn afoodcat-submit-button btn-primary">
              Add Food Category
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default Afoodcat;
