import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Afood.css';

function Afood() {
  const navigate = useNavigate();
  const foodNameRef = useRef();
  const foodDescRef = useRef();
  const foodCategoryRef = useRef();

  const [foodCategories, setFoodCategories] = useState([]);

  useEffect(() => {
    const fetchFoodCategories = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/FoodCategories');
        const data = await response.json();
        setFoodCategories(data.data);
      } catch (error) {
        console.error('Error fetching food categories:', error);
      }
    };

    fetchFoodCategories();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const data = {
      foodName: foodNameRef.current.value,
      foodDesc: foodDescRef.current.value,
      foodCategory: foodCategoryRef.current.value,
    };

    try {
      const response = await fetch('http://localhost:3000/api/AddFood', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const responseData = await response.json();

      if (response.ok) {
        if (responseData.success) {
          alert('Food Added Successfully');
          navigate('/admin/admin/Foods');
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
      <form className="afood-form" onSubmit={handleSubmit}>
        <div className="afood-container">
          <h1 className="afood-gradient-text">Add Food</h1>
          <div className="afood-Underline"></div>
          <div className="row">
            <div className="col-md-12">
              <select className="form-control form-row" ref={foodCategoryRef} required>
                <option value="">Select Food Category</option>
                {foodCategories.map((category) => (
                  <option key={category.fcat_id} value={category.fcat_name}>
                    {category.fcat_name}
                  </option>
                ))}
              </select>
              <input type="text" className="form-control form-row" placeholder="Food Name" ref={foodNameRef} required />
              <textarea rows={2} cols={2} className="form-control form-row" placeholder="Food Description" ref={foodDescRef} required />
            </div>
          </div>
          <div className="button-container">
            <button type="submit" className="btn afood-submit-button btn-primary">
              Add Food
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default Afood;
