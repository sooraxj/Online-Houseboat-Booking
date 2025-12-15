// Upackage.js
import React, { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './Upackage.css';

function Upackage() {
  const { pkgmId } = useParams();
  const navigate = useNavigate();

  const [editMode, setEditMode] = useState(false);
  const [packageData, setPackageData] = useState({
    boatId: '',
    pkgName: '',
    noPersons: '',
    pkgPrice: '',
    pkgDesc: '',
    pkgStatus: false, 
    imageFile: null, 
  });
  const handleImageChange = (event) => {
    const file = event.target.files[0];
    setPackageData({ ...packageData, imageFile: file });
  };

  const boatNameRef = useRef();
  const pkgNameRef = useRef();
  const noPersonsRef = useRef();
  const pkgPriceRef = useRef();
  const pkgDescRef = useRef();
  const pkgStatusRef = useRef();

  const [boats, setBoats] = useState([]);

  useEffect(() => {
    const fetchPackageData = async () => {
      try {
        const response = await fetch(`http://localhost:3000/api/Package/${pkgmId}`);
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();

        if (data.success && data.data) {
          const camelCaseData = {
            boatId: data.data.boat_id,
            pkgName: data.data.pkg_name,
            noPersons: data.data.no_persons,
            pkgPrice: data.data.pkg_price,
            pkgDesc: data.data.pkg_desc,
            imageFile: data.data.pkg_image,
            pkgStatus: data.data.pkg_status,
          };

          setPackageData(camelCaseData);
        } else {
          console.error('No data received or invalid response format.');
        }
      } catch (error) {
        console.error('Error fetching package details:', error);
      }
    };

    fetchPackageData();
  }, [pkgmId]);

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

  const handleInputChange = (fieldName, value) => {
    setPackageData({ ...packageData, [fieldName]: value });
  };

  const handleEditClick = () => {
    setEditMode(true);
  };

  const handleSaveClick = async (event) => {
    event.preventDefault();
  
    const dataToUpdate = {
      boatId: boatNameRef.current.value,
      pkgName: pkgNameRef.current.value,
      noPersons: noPersonsRef.current.value,
      pkgPrice: pkgPriceRef.current.value,
      pkgDesc: pkgDescRef.current.value,
      pkgStatus: pkgStatusRef.current.value === '1',
      imageFile: packageData.imageFile, 
    };
  
    const formData = new FormData();
    formData.append('boatId', dataToUpdate.boatId);
    formData.append('pkgName', dataToUpdate.pkgName);
    formData.append('noPersons', dataToUpdate.noPersons);
    formData.append('pkgPrice', dataToUpdate.pkgPrice);
    formData.append('pkgDesc', dataToUpdate.pkgDesc);
    formData.append('pkgStatus', dataToUpdate.pkgStatus.toString());
    formData.append('image', dataToUpdate.imageFile);
  
    try {
      const response = await fetch(`http://localhost:3000/api/Package/${pkgmId}`, {
        method: 'PUT',
        body: formData,
      });
  
      const responseData = await response.json();
  
      if (response.ok) {
        alert('Package data updated successfully');
        navigate('/admin/admin/Packages');
      } else {
        console.error(`HTTP error! Status: ${response.status}`);
        if (responseData && responseData.message) {
          alert(responseData.message);
        } else {
          alert('Failed to update package data. Please try again.');
        }
      }
    } catch (error) {
      console.error('Error updating package data:', error);
      alert('An error occurred. Please try again later.');
    }
  
    setEditMode(false);
  };
  

  return (
    <div className="wrapper">
      <form className="upackage-form">
        <div className="upackage-container">
          <h1 className="upackage-gradient-text">Edit Package</h1>
          <div className="upackage-Underline"></div>
          <div className="row">
            <div className="col-md-12">
              <select
                className="form-control form-row"
                ref={boatNameRef}
                value={packageData.boatId}
                onChange={(e) => handleInputChange('boatId', e.target.value)}
                disabled={!editMode}
                required
              >
                <option value="" disabled>
                  Select Boat
                </option>
                {boats.map((boat) => (
                  <option key={boat.boat_id} value={boat.boat_id}>
                    {boat.boat_name}
                  </option>
                ))}
              </select>
              <input
                type="text"
                className="form-control form-row"
                placeholder="Package Name"
                ref={pkgNameRef}
                value={packageData.pkgName}
                onChange={(e) => handleInputChange('pkgName', e.target.value)}
                required
                readOnly={!editMode}
              />
              <input
                type="text"
                className="form-control form-row"
                placeholder="Number of Persons"
                ref={noPersonsRef}
                value={packageData.noPersons}
                onChange={(e) => handleInputChange('noPersons', e.target.value)}
                required
                readOnly={!editMode}
              />
              <input
                type="number"
                className="form-control form-row"
                placeholder="Package Price"
                ref={pkgPriceRef}
                value={packageData.pkgPrice}
                onChange={(e) => handleInputChange('pkgPrice', e.target.value)}
                required
                readOnly={!editMode}
              />
              <textarea
                rows={2}
                cols={2}
                className="form-control form-row"
                placeholder="Package Description"
                ref={pkgDescRef}
                value={packageData.pkgDesc}
                onChange={(e) => handleInputChange('pkgDesc', e.target.value)}
                required
                readOnly={!editMode}
              />
            <input
              type="file"
              className="form-control form-row"
              onChange={handleImageChange}
              accept="image/*"
              disabled={!editMode}
            />
  
            </div>
            
            <select
              className="form-control form-row upackage-status"
              ref={pkgStatusRef}
              value={packageData.pkgStatus ? '1' : '0'}
              onChange={(e) => handleInputChange('pkgStatus', e.target.value === '1')}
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
                className="btn upackage-submit-button btn-primary"
                onClick={handleSaveClick}
              >
                Save Changes
              </button>
            ) : (
              <button
                type="button"
                className="btn upackage-submit-button btn-primary"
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

export default Upackage;
