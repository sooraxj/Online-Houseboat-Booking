import React, { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './Usubcat.css';

function Usubcat() {
  const { subcategoryId } = useParams();
  const navigate = useNavigate();

  const [editMode, setEditMode] = useState(false);
  const [subcatData, setSubcatData] = useState({
    categoryName: '',
    subcatName: '',
    subcatDesc: '',
    subcatstatus: '',
  });

  const categoryRef = useRef();
  const subcatNameRef = useRef();
  const subcatDescRef = useRef();
  const StatusRef = useRef();


  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchSubcatData = async () => {
      try {
        const response = await fetch(`http://localhost:3000/api/Subcategory/${subcategoryId}`);
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();

        if (data.success && data.data) {
          const camelCaseData = {
            categoryName: data.data.cat_name,
            subcatName: data.data.subcat_name,
            subcatDesc: data.data.subcat_desc,
            subcatstatus: data.data.subcat_status,
            
          };

          setSubcatData(camelCaseData);
        } else {
          console.error('No data received or invalid response format.');
        }
      } catch (error) {
        console.error('Error fetching subcategory details:', error);
      }
    };

    fetchSubcatData();
  }, [subcategoryId]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/Categories');
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        setCategories(data.data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };

    fetchCategories();
  }, []);

  const handleInputChange = (fieldName, value) => {
    setSubcatData({ ...subcatData, [fieldName]: value });
  };

  const handleEditClick = () => {
    setEditMode(true);
  };

  const handleSaveClick = async (event) => {
    event.preventDefault();

    const dataToUpdate = {
      categoryName: categoryRef.current.value,
      subcatName: subcatNameRef.current.value,
      subcatDesc: subcatDescRef.current.value,
      subcatstatus: StatusRef.current.value,
    };

    try {
      const response = await fetch(`http://localhost:3000/api/Subcategory/${subcategoryId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dataToUpdate),
      });

      if (response.ok) {
        alert('Subcategory data updated successfully');
        navigate('/admin/admin/Boats/Boats/Subcategory');
      } else {
        console.error(`HTTP error! Status: ${response.status}`);
        alert('Failed to update subcategory data');
      }
    } catch (error) {
      console.error('Error updating subcategory data:', error);
      alert('An error occurred. Please try again later.');
    }

    setEditMode(false);
  };

  return (
    <div className="wrapper">
      <form className="usubcat-form">
        <div className="usubcat-container">
          <h1 className="usubcat-gradient-text">Edit Subcategory</h1>
          <div className="usubcat-Underline"></div>
          <div className="row">
            <div className="col-md-12">
              <select
                className="form-control usubcat-category"
                ref={categoryRef}
                value={subcatData.categoryName}
                onChange={(e) => handleInputChange('categoryName', e.target.value)}
                disabled={!editMode}
                required
              >
                <option value="" disabled>
                  Select Category
                </option>
                {categories.map((category) => (
                  <option key={category.cat_id} value={category.cat_name}>
                    {category.cat_name}
                  </option>
                ))}
              </select>
              <input
                type="text"
                className="form-control form-row"
                placeholder="Subcategory Name"
                ref={subcatNameRef}
                value={subcatData.subcatName}
                onChange={(e) => handleInputChange('subcatName', e.target.value)}
                required
                readOnly={!editMode}
              />
              <textarea
                rows={2}
                cols={2}
                className="form-control form-row"
                placeholder="Subcategory Description"
                ref={subcatDescRef}
                value={subcatData.subcatDesc}
                onChange={(e) => handleInputChange('subcatDesc', e.target.value)}
                required
                readOnly={!editMode}
              />
            </div>
            <select className="form-control usubcat-status" ref={StatusRef}   value={subcatData.subcatstatus ? "1" : "0"} onChange={(e) => handleInputChange('subcatstatus', e.target.value==="1")} disabled={!editMode} required>
              <option value="">Status</option>
              <option value="1">Active</option>
              <option value="0">Inactive</option>
            </select>
          </div>
          <div className="text-center">
            {editMode ? (
              <button
                type="button"
                className="btn usubcat-submit-button btn-primary"
                onClick={handleSaveClick}
              >
                Save Changes
              </button>
            ) : (
              <button
                type="button"
                className="btn usubcat-submit-button btn-primary"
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

export default Usubcat;
