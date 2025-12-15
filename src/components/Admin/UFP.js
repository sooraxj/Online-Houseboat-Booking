// UFP.js
import React, { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './UFP.css';

function UFP() {
  const { pkgcId } = useParams(); 
  const navigate = useNavigate();

  const [editMode, setEditMode] = useState(false);
  const [associationData, setAssociationData] = useState({
    pkgId: '',
    foodId: '',
  });

  const pkgNameRef = useRef();
  const foodNameRef = useRef();

  const [packages, setPackages] = useState([]);
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    const fetchAssociationData = async () => {
      try {
        const response = await fetch(`http://localhost:3000/api/AFP/${pkgcId}`); 
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();

        if (data.success && data.data) {
          const camelCaseData = {
            pkgId: data.data.pkg_mast_id,
            foodId: data.data.food_id,
          };

          setAssociationData(camelCaseData);
        } else {
          console.error('No data received or invalid response format.');
        }
      } catch (error) {
        console.error('Error fetching association details:', error);
      }
    };

    const fetchPackages = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/ApackageNames');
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

    fetchAssociationData();
    fetchPackages();
    fetchFoods();
  }, [pkgcId]);

  const handleInputChange = (fieldName, value) => {
    setAssociationData({ ...associationData, [fieldName]: value });
  };

  const handleEditClick = () => {
    setEditMode(true);
  };

  const handleSaveClick = async (event) => {
    event.preventDefault();
  
    const dataToUpdate = {
      pkgId: pkgNameRef.current.value,
      foodId: foodNameRef.current.value,
    };
  
    try {
      const response = await fetch(`http://localhost:3000/api/AFP/${pkgcId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dataToUpdate),
      });
  
      if (response.ok) {
        alert('Package food updated successfully');
        navigate('/admin/admin/FP');
      } else {
        const errorData = await response.json();
        if (errorData && errorData.message === 'Selected food already exists in the package. Choose a different food.') {
          alert('Food already exists in the package!');
        } else {
          console.error(`HTTP error! Status: ${response.status}`);
          alert('Failed to update Package food. An unknown error occurred.');
        }
      }
    } catch (error) {
      console.error('Error updating Package food:', error);
      alert('An error occurred. Please try again later.');
    }
  
    setEditMode(false);
  };
  


  return (
    <div className="wrapper">
      <form className="ufp-form">
        <div className="ufp-container">
          <h1 className="ufp-gradient-text">Edit Package Food</h1>
          <div className="ufp-Underline"></div>
          <div className="row">
            <div className="col-md-12">
              <select
                className="form-control form-row"
                ref={pkgNameRef}
                value={associationData.pkgId}
                onChange={(e) => handleInputChange('pkgId', e.target.value)}
                disabled={!editMode}
                required
              >
                <option value="" disabled>
                  Select Package
                </option>
                {packages.map((pkg) => (
                  <option key={pkg.pkg_mast_id} value={pkg.pkg_mast_id}>
                    {pkg.pkg_name}
                  </option>
                ))}
              </select>
              <select
                className="form-control form-row"
                ref={foodNameRef}
                value={associationData.foodId}
                onChange={(e) => handleInputChange('foodId', e.target.value)}
                disabled={!editMode}
                required
              >
                <option value="" disabled>
                  Select Food
                </option>
                {foods.map((food) => (
                  <option key={food.food_id} value={food.food_id}>
                    {food.food_name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="text-center">
            {editMode ? (
              <button
                type="button"
                className="btn ufp-submit-button btn-primary"
                onClick={handleSaveClick}
              >
                Save Changes
              </button>
            ) : (
              <button
                type="button"
                className="btn ufp-submit-button btn-primary"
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

export default UFP;
