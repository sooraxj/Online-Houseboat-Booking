import React, { useRef, useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Ucat.css';

function Ucat() {
  const { categoryId } = useParams();
  const navigate = useNavigate();

  const [editMode, setEditMode] = useState(false);

  const [categoryData, setCategoryData] = useState({
    catname: '',
    catdesc: '',
    catstatus: '',
  });

  const CatRef = useRef();
  const CatDescRef = useRef();
  const StatusRef = useRef();

  useEffect(() => {
    const fetchCategoryData = async () => {
      try {
        const response = await fetch(`http://localhost:3000/api/Category/${categoryId}`);
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();

        if (data.success && data.data) {
          const camelCaseData = {
            catname: data.data.cat_name,
            catdesc: data.data.cat_desc,
            catstatus: data.data.cat_status,
          };

          setCategoryData(camelCaseData);
        } else {
          console.error('No data received or invalid response format.');
        }
      } catch (error) {
        console.error('Error fetching category details:', error);
      }
    };

    fetchCategoryData();
  }, [categoryId]);

  const handleInputChange = (fieldName, value) => {
    setCategoryData({ ...categoryData, [fieldName]: value });
  };

  const handleEditClick = () => {
    setEditMode(true);
  };

  const handleSaveClick = async (event) => {
    event.preventDefault();

    const dataToUpdate = {
      catname: CatRef.current.value,
      catdesc: CatDescRef.current.value,
      catstatus: StatusRef.current.value,
    };

    try {
      const response = await fetch(`http://localhost:3000/api/Category/${categoryId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dataToUpdate),
      });

      const responseData = await response.json();

      if (response.ok) {
        alert('Category data updated successfully');
        navigate('/admin/admin/Boats/Boats/Category');
      } else {
        console.error(`HTTP error! Status: ${response.status}`);
        if (!responseData.success) {
          alert(responseData.message); // Display 'Category name must be unique' message
        } else {
          alert('Failed to update category data');
        }
      }
    } catch (error) {
      console.error('Error updating category data:', error);
      alert('An error occurred. Please try again later.');
    }

    setEditMode(false);
  };

  return (
    <div className="wrapper">
      <form className="ucat-form">
        <div className="ucat-container">
          <h1 className="ucat-gradient-text">Edit Category</h1>
          <div className="ucat-Underline"></div>
          <div className="row">
            <div className="col-md-12">
              <input
                type="text"
                className="form-control form-row"
                placeholder="Category Name"
                ref={CatRef}
                value={categoryData.catname}
                onChange={(e) => handleInputChange('catname', e.target.value)}
                required
                readOnly={!editMode}
              />
              <textarea
                rows={2}
                cols={2}
                className="form-control form-row"
                placeholder="Category Description"
                ref={CatDescRef}
                value={categoryData.catdesc}
                onChange={(e) => handleInputChange('catdesc', e.target.value)}
                required
                readOnly={!editMode}
              />
              <select
                className="form-control ucat-status"
                ref={StatusRef}
                value={categoryData.catstatus ? '1' : '0'}
                onChange={(e) => handleInputChange('catstatus', e.target.value === '1')}
                disabled={!editMode}
                required
              >
                <option value="">Status</option>
                <option value="1">Active</option>
                <option value="0">Inactive</option>
              </select>
            </div>
          </div>
          <div className="text-center">
            {editMode ? (
              <button
                type="button"
                className="btn ucat-submit-button btn-primary"
                onClick={handleSaveClick}
              >
                Save Changes
              </button>
            ) : (
              <button
                type="button"
                className="btn ucat-submit-button btn-primary"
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

export default Ucat;
