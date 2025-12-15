import React, { useRef, useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Ufoodcat.css';  

function Ufoodcat() {
  const { fcatId } = useParams();
  const navigate = useNavigate();

  const [editMode, setEditMode] = useState(false);

  const [foodCategoryData, setFoodCategoryData] = useState({
    fcatname: '',
    fcatdesc: '',
    fcatstatus: '',
  });

  const FoodCatRef = useRef();
  const FoodCatDescRef = useRef();
  const StatusRef = useRef();

  useEffect(() => {
    const fetchFoodCategoryData = async () => {
      try {
        const response = await fetch(`http://localhost:3000/api/FoodCategory/${fcatId}`);
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        console.log('Data received from the server:', data);

        if (data.success && data.data) {
          const camelCaseData = {
            fcatname: data.data.fcat_name,
            fcatdesc: data.data.fcat_desc,
            fcatstatus: data.data.fcat_status,
          };

          setFoodCategoryData(camelCaseData);
        } else {
          console.error('No data received or invalid response format.');
        }
      } catch (error) {
        console.error('Error fetching food category details:', error);
      }
    };

    fetchFoodCategoryData();
  }, [fcatId]);

  const handleInputChange = (fieldName, value) => {
    setFoodCategoryData({ ...foodCategoryData, [fieldName]: value });
  };

  const handleEditClick = () => {
    setEditMode(true);
  };

  const handleSaveClick = async (event) => {
    event.preventDefault();
  
    const dataToUpdate = {
      fcatname: FoodCatRef.current.value,
      fcatdesc: FoodCatDescRef.current.value,
      fcatstatus: StatusRef.current.value,
    };
  
    try {
      const response = await fetch(`http://localhost:3000/api/FoodCategory/${fcatId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dataToUpdate),
      });
  
      if (response.ok) {
        alert('Food Category data updated successfully');
        navigate('/admin/admin/Foods/FCategory');
      } else {
        const responseData = await response.json();
        if (responseData.message === 'Food category name already exists') {
          alert('Food category name already exists.');
        } else {
          console.error(`HTTP error! Status: ${response.status}`);
          alert('Failed to update food category data');
        }
      }
    } catch (error) {
      console.error('Error updating food category data:', error);
      alert('An error occurred. Please try again later.');
    }
  
    setEditMode(false);
  };
  

  return (
    <div className="wrapper">
      <form className="ufoodcat-form">
        <div className="ufoodcat-container">
          <h1 className="ufoodcat-gradient-text">Edit Food Category</h1>
          <div className="ufoodcat-Underline"></div>
          <div className="row">
            <div className="col-md-12">
              <input type="text" className="form-control form-row" placeholder="Food Category Name" ref={FoodCatRef} value={foodCategoryData.fcatname} onChange={(e) => handleInputChange('fcatname', e.target.value)} required readOnly={!editMode} />
              <textarea rows={2} cols={2} className="form-control form-row" placeholder="Food Category Description" ref={FoodCatDescRef} value={foodCategoryData.fcatdesc} onChange={(e) => handleInputChange('fcatdesc', e.target.value)} required readOnly={!editMode} />
              <select className="form-control ufoodcat-status" ref={StatusRef} value={foodCategoryData.fcatstatus ? "1" : "0"} onChange={(e) => handleInputChange('fcatstatus', e.target.value === "1")} disabled={!editMode} required>
                <option value="">Status</option>
                <option value="1">Active</option>
                <option value="0">Inactive</option>
              </select>
            </div>
          </div>
          <div className="text-center">
            {editMode ? (
              <button type="button" className="btn ufoodcat-submit-button btn-primary" onClick={handleSaveClick}>
                Save Changes
              </button>
            ) : (
              <button type="button" className="btn ufoodcat-submit-button btn-primary" onClick={handleEditClick}>
                Edit
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}

export default Ufoodcat;
