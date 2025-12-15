import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';import './Acat.css';
import 'bootstrap/dist/css/bootstrap.min.css';

function Acat() {
  const navigate = useNavigate();
  const CatRef = useRef();
  const CatDescRef = useRef();

  const handleSubmit = async (event) => {
    event.preventDefault();

    const data = {
      Catname: CatRef.current.value,
      Catdesc: CatDescRef.current.value,
    };

    try {
      const response = await fetch('http://localhost:3000/api/Acat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const responseData = await response.json();

      if (response.ok) {
        if (responseData.success) {
          alert('Category Added Successfully');
          navigate('/admin/admin/Boats/Boats/Category');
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
      <form className="acat-form" onSubmit={handleSubmit}>
        <div className="acat-container">
            <h1 className="acat-gradient-text">Add Category</h1>
            <div className="acat-Underline"></div>
          <div className="row">
            <div className="col-md-12">
              <input type="text" className="form-control form-row" placeholder="Category Name" ref={CatRef} required
              />
              <textarea rows={2} cols={2} className="form-control form-row" placeholder="Category Description" ref={CatDescRef} required
              />
            </div>
          </div>
          <div className="button-container">
            <button type="submit" className="btn acat-submit-button btn-primary">
              Add Category
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default Acat;
