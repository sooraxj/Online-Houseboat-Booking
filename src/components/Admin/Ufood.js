// Ufood.js
import React, { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './Ufood.css';

function Ufood() {
  const { foodId } = useParams();
  const navigate = useNavigate();

  const [editMode, setEditMode] = useState(false);
  const [foodData, setFoodData] = useState({
    categoryName: '',
    foodName: '',
    foodDesc: '',
    foodStatus: '',
  });

  const categoryRef = useRef();
  const foodNameRef = useRef();
  const foodDescRef = useRef();
  const statusRef = useRef();

  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchFoodData = async () => {
      try {
        const response = await fetch(`http://localhost:3000/api/Food/${foodId}`);
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();

        if (data.success && data.data) {
          const camelCaseData = {
            categoryName: data.data.fcat_name,
            foodName: data.data.food_name,
            foodDesc: data.data.food_desc,
            foodStatus: data.data.food_status,
          };

          setFoodData(camelCaseData);
        } else {
          console.error('No data received or invalid response format.');
        }
      } catch (error) {
        console.error('Error fetching food details:', error);
      }
    };

    fetchFoodData();
  }, [foodId]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/FoodCategories');
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        setCategories(data.data);
      } catch (error) {
        console.error('Error fetching food categories:', error);
      }
    };

    fetchCategories();
  }, []);

  const handleInputChange = (fieldName, value) => {
    setFoodData({ ...foodData, [fieldName]: value });
  };

  const handleEditClick = () => {
    setEditMode(true);
  };

  const handleSaveClick = async (event) => {
    event.preventDefault();
  
    const dataToUpdate = {
      categoryName: categoryRef.current.value,
      foodName: foodNameRef.current.value,
      foodDesc: foodDescRef.current.value,
      foodStatus: statusRef.current.value,
    };
  
    try {
      const response = await fetch(`http://localhost:3000/api/Food/${foodId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dataToUpdate),
      });
  
      const responseData = await response.json();
  
      if (response.ok) {
        alert('Food data updated successfully');
        navigate('/admin/admin/Foods');
      } else {
        console.error(`HTTP error! Status: ${response.status}`);
        if (responseData.message === 'Food name already exists') {
          alert('Food name already exists.');
        } else {
          alert('Failed to update food data');
        }
      }
    } catch (error) {
      console.error('Error updating food data:', error);
      alert('An error occurred. Please try again later.');
    }
  
    setEditMode(false);
  };
  

  
  return (
    <div className="wrapper">
      <form className="ufood-form">
        <div className="ufood-container">
          <h1 className="ufood-gradient-text">Edit Food</h1>
          <div className="ufood-Underline"></div>
          <div className="row">
            <div className="col-md-12">
              <select
                className="form-control ufood-category"
                ref={categoryRef}
                value={foodData.categoryName}
                onChange={(e) => handleInputChange('categoryName', e.target.value)}
                disabled={!editMode}
                required
              >
                <option value="" disabled>
                  Select Category
                </option>
                {categories.map((category) => (
                  <option key={category.fcat_id} value={category.fcat_name}>
                    {category.fcat_name}
                  </option>
                ))}
              </select>
              <input
                type="text"
                className="form-control form-row"
                placeholder="Food Name"
                ref={foodNameRef}
                value={foodData.foodName}
                onChange={(e) => handleInputChange('foodName', e.target.value)}
                required
                readOnly={!editMode}
              />
              <textarea
                rows={2}
                cols={2}
                className="form-control form-row"
                placeholder="Food Description"
                ref={foodDescRef}
                value={foodData.foodDesc}
                onChange={(e) => handleInputChange('foodDesc', e.target.value)}
                required
                readOnly={!editMode}
              />
            </div>
            <select
              className="form-control ufood-status"
              ref={statusRef}
              value={foodData.foodStatus ? '1' : '0'}
              onChange={(e) => handleInputChange('foodStatus', e.target.value === '1')}
              disabled={!editMode}
              required
            >
              <option value="">Status</option>
              <option value="1">Active</option>
              <option value="0">Inactive</option>
            </select>
          </div>
          <div className="text-center">
            {editMode ? (
              <button
                type="button"
                className="btn ufood-submit-button btn-primary"
                onClick={handleSaveClick}
              >
                Save Changes
              </button>
            ) : (
              <button
                type="button"
                className="btn ufood-submit-button btn-primary"
                onClick={handleEditClick}
              >
                Edit
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}

export default Ufood;
