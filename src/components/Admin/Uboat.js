import React, { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './Uboat.css';

function Uboat() {
  const { boatId } = useParams();
  const navigate = useNavigate();
  const boatNameRef = useRef();
  const boatRegNoRef = useRef();
  const subcategoryRef = useRef();
  const statusRef = useRef();

  const [subcategories, setSubcategories] = useState([]);
  const [boatData, setBoatData] = useState({
    boatName: '',
    boatRegNo: '',
    subcategoryId: '',
    status: '',
  });

  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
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

    const fetchBoatData = async () => {
      try {
        const response = await fetch(`http://localhost:3000/api/Uboat/${boatId}`);
        const data = await response.json();

        if (response.ok && data.success && data.data) {
          setBoatData({
            boatName: data.data.boat_name,
            boatRegNo: data.data.boat_reg_no,
            subcategoryId: data.data.subcat_id,
            status: data.data.boat_status,
          });
        } else {
          console.error('Failed to fetch boat details:', data.message);
        }
      } catch (error) {
        console.error('Error fetching boat details:', error);
      }
    };

    fetchBoatData();
  }, [boatId]);

  const handleInputChange = (fieldName, value) => {
    setBoatData({ ...boatData, [fieldName]: value });
  };

  const handleEditClick = () => {
    setEditMode(true);
  };

  const handleSaveClick = async (event) => {
    event.preventDefault();

    const dataToUpdate = {
      boatName: boatNameRef.current.value,
      boatRegNo: boatRegNoRef.current.value,
      subcategoryId: subcategoryRef.current.value,
      status: statusRef.current.value,
    };

    try {
      const response = await fetch(`http://localhost:3000/api/Uboat/${boatId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dataToUpdate),
      });

      const responseData = await response.json();

      if (response.ok && responseData.success) {
        alert('Boat data updated successfully');
        navigate('/admin/admin/Boats');
      } else {
        console.error(`HTTP error! Status: ${response.status}`, responseData);
        alert(responseData.message || 'Failed to update boat data');
      }
    } catch (error) {
      console.error('Error updating boat data:', error);
      alert('An error occurred. Please try again later.');
    }

    setEditMode(false); 
  };

  return (
    <div className="wrapper">
      <form className="uboat-form" onSubmit={handleSaveClick}>
        <div className="uboat-container">
          <h1 className="uboat-gradient-text">Edit Boat</h1>
          <div className="uboat-Underline"></div>
          <div className="row">
            <div className="col-md-12">
              <select
                className="form-control form-row"
                ref={subcategoryRef}
                value={boatData.subcategoryId}
                onChange={(e) => handleInputChange('subcategoryId', e.target.value)}
                required
                disabled={!editMode}
              >
                <option value="">Select Subcategory</option>
                {subcategories.map((subcategory) => (
                  <option key={subcategory.subcat_id} value={subcategory.subcat_id}>
                    {`${subcategory.cat_name} - ${subcategory.subcat_name}`}
                  </option>
                ))}
              </select>
              <input
                type="text"
                className="form-control form-row"
                placeholder="Boat Name"
                ref={boatNameRef}
                value={boatData.boatName}
                onChange={(e) => handleInputChange('boatName', e.target.value)}
                required
                readOnly={!editMode}
              />
              <input
                type="text"
                className="form-control form-row"
                placeholder="Boat Registration Number"
                ref={boatRegNoRef}
                value={boatData.boatRegNo}
                onChange={(e) => handleInputChange('boatRegNo', e.target.value)}
                required
                readOnly={!editMode} 
              />
              <select
                className="form-control uboat-status"
                ref={statusRef}
                value={boatData.status ? '1' : '0'}
                onChange={(e) => handleInputChange('status', e.target.value === '1')}
                required
                disabled={!editMode} 
              >
                <option value="">Status</option>
                <option value="1">Active</option>
                <option value="0">Inactive</option>
              </select>
            </div>
          </div>
          <div className="text-center">
            {editMode ? (
              <button type="button" className="btn ucat-submit-button btn-primary" onClick={handleSaveClick}>
                Save Changes
              </button>
            ) : (
              <button type="button" className="btn ucat-submit-button btn-primary" onClick={handleEditClick}>
                Edit
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}

export default Uboat;
