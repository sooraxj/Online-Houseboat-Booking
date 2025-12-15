// Apackage.js
import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Apackage.css';

function Apackage() {
  const navigate = useNavigate();
  const boatNameRef = useRef();
  const pkgNameRef = useRef();
  const noPersonsRef = useRef();
  const pkgPriceRef = useRef();
  const pkgDescRef = useRef();

  const [imageFile, setImageFile] = useState(null);

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    setImageFile(file);
  };

  const [boats, setBoats] = useState([]);

  useEffect(() => {
    const fetchBoats = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/Boats');
        const data = await response.json();
        setBoats(data.data);
      } catch (error) {
        console.error('Error fetching boats:', error);
      }
    };

    fetchBoats();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
  
    const formData = new FormData();
    formData.append('boatId', boatNameRef.current.value);
    formData.append('pkgName', pkgNameRef.current.value);
    formData.append('noPersons', noPersonsRef.current.value);
    formData.append('pkgPrice', pkgPriceRef.current.value);
    formData.append('pkgDesc', pkgDescRef.current.value);
    formData.append('image', imageFile);
  
    try {
      const response = await fetch('http://localhost:3000/api/Apackage', {
        method: 'POST',
        body: formData,
      });
  
      const responseData = await response.json();
  
      if (response.ok) {
        if (responseData.success) {
          alert('Package Master Added Successfully');
          navigate('/admin/admin/Packages');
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
      <form className="apackage-form" onSubmit={handleSubmit} encType="multipart/form-data">
        <div className="apackage-container">
          <h1 className="apackage-gradient-text">Add Package</h1>
          <div className="apackage-Underline"></div>
          <div className="row">
            <div className="col-md-12">
              <select className="form-control form-row" ref={boatNameRef} required>
                <option value="">Select Boat</option>
                {boats.map((boat) => (
                  <option key={boat.boat_id} value={boat.boat_id}>
                   {`${boat.boat_name} - ${boat.boat_reg_no}`}
                  </option>
                ))}
              </select>
              <input type="text" className="form-control form-row" placeholder="Package Name" ref={pkgNameRef} required />
              <input type="text" className="form-control form-row" placeholder="Number of Persons" ref={noPersonsRef} required />
              <input type="number" className="form-control form-row" placeholder="Package Price" ref={pkgPriceRef} required />
              <textarea rows={2} cols={2} className="form-control form-row" placeholder="Package Description" ref={pkgDescRef} required />
              <input type="file" className="form-control form-row" onChange={handleImageChange} accept="image/*" />

            </div>
          </div>
          <div className="button-container">
            <button type="submit" className="btn apackage-submit-button btn-primary">
              Add Package
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default Apackage;
