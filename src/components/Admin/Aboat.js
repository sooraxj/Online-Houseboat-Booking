import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Aboat.css';

function Aboat() {
  const navigate = useNavigate();
  const boatNameRef = useRef();
  const boatRegNoRef = useRef();
  const subcategoryRef = useRef();

  const [subcategories, setSubcategories] = useState([]);

  useEffect(() => {
    // Fetch existing subcategories from the server
    const fetchSubcategories = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/Subcategories');
        const data = await response.json();
        setSubcategories(data.data);
      } catch (error) {
        console.error('Error fetching subcategories:', error);
      }
    };

    fetchSubcategories();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const data = {
      boatName: boatNameRef.current.value,
      boatRegNo: boatRegNoRef.current.value,
      subcategoryId: subcategoryRef.current.value,
    };

    try {
      const response = await fetch('http://localhost:3000/api/Aboat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const responseData = await response.json();

      if (response.ok) {
        if (responseData.success) {
          alert('Boat Added Successfully');
          navigate('/admin/admin/Boats');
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
      <form className="aboat-form" onSubmit={handleSubmit}>
        <div className="aboat-container">
          <h1 className="aboat-gradient-text">Add Boat</h1>
          <div className="aboat-Underline"></div>
          <div className="row">
            <div className="col-md-12">
              <select className="form-control form-row" ref={subcategoryRef} required>
                <option value="">Select Subcategory</option>
                {subcategories.map((subcategory) => (
                  <option key={subcategory.subcat_id} value={subcategory.subcat_id}>
                    {`${subcategory.cat_name} - ${subcategory.subcat_name}`}
                  </option>
                ))}
              </select>
              <input type="text" className="form-control form-row" placeholder="Boat Name" ref={boatNameRef} required />
              <input type="text" className="form-control form-row" placeholder="Boat Registration Number" ref={boatRegNoRef} required />
            </div>
          </div>
          <div className="button-container">
            <button type="submit" className="btn aboat-submit-button btn-primary">
              Add Boat
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default Aboat;
