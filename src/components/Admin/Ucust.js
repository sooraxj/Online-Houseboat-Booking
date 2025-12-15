import React, { useRef, useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Ucust.css';

function Ucust() {
  const { customerId } = useParams();
  const navigate = useNavigate();

  const [editMode, setEditMode] = useState(false);

  const [customerData, setCustomerData] = useState({
    username: '',
    fname: '',
    mname: '',
    lname: '',
    gender: '',
    dob: '',
    phone: '',
    street: '',
    dist: '',
    city: '',
    state: '',
    pin: '',
    status: '', 
  });


  const UsernameRef = useRef();
  const FnameRef = useRef();
  const MnameRef = useRef();
  const LnameRef = useRef();
  const GenderRef = useRef();
  const DobRef = useRef();
  const PhoneRef = useRef();
  const StreetRef = useRef();
  const DistrictRef = useRef();
  const CityRef = useRef();
  const StateRef = useRef();
  const PinRef = useRef();
  const StatusRef = useRef();


  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  useEffect(() => {
    const fetchCustomerData = async () => {
      try {
        const response = await fetch(`http://localhost:3000/api/Customers/${customerId}`);
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        console.log('Data received from the server:', data);

        if (data.success && data.data) {
          const camelCaseData = {
            username: data.data.username,
            fname: data.data.c_fname,
            mname: data.data.c_mname,
            lname: data.data.c_lname,
            gender: data.data.c_gender,
            dob: formatDate(data.data.c_dob),
            phone: data.data.c_phone,
            street: data.data.c_street,
            dist: data.data.c_dist,
            city: data.data.c_city,
            state: data.data.c_state,
            pin: data.data.c_pin,
            status: data.data.c_status,
          };

          setCustomerData(camelCaseData);
        } else {
          console.error('No data received or invalid response format.');
        }
      } catch (error) {
        console.error('Error fetching customer details:', error);
      }
    };

    fetchCustomerData();
  }, [customerId]);

  const handleInputChange = (fieldName, value) => {
    setCustomerData({ ...customerData, [fieldName]: value });
  };

  const handleEditClick = () => {
    setEditMode(true);
  };

  const handleSaveClick = async (event) => {
    event.preventDefault();

    const dataToUpdate = {
      username: UsernameRef.current.value,
      fname: FnameRef.current.value,
      mname: MnameRef.current.value,
      lname: LnameRef.current.value,
      gender: GenderRef.current.value,
      dob: DobRef.current.value,
      phone: PhoneRef.current.value,
      street: StreetRef.current.value,
      dist: DistrictRef.current.value,
      city: CityRef.current.value,
      state: StateRef.current.value,
      pin: PinRef.current.value,
      c_status: StatusRef.current.value,
    };

    try {
      const response = await fetch(`http://localhost:3000/api/Customers/${customerId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dataToUpdate),
      });

      if (response.ok) {
        alert('Customer data updated successfully');
        navigate('/admin/admin/Customers');
      } else {
        console.error(`HTTP error! Status: ${response.status}`);
        alert('Failed to update customer data');
      }
    } catch (error) {
      console.error('Error updating customer data:', error);
      alert('An error occurred. Please try again later.');
    }

    setEditMode(false);
  };

  return (
    <div className="ucust-body">
      <div className="ucust-container">
        <form className="ucust-form">
          <h1 className="ucust-gradient-text">Edit Customer</h1>
          <div className="row">
            <div className="col-md-6">
              <h4>Personal Information</h4>
              <div className="ucust-Underline"></div>
            <input type="text" className="form-control" placeholder="Username" ref={UsernameRef} value={customerData.username} onChange={() => handleInputChange('username', UsernameRef.current.value)} readOnly={!editMode} required />
            <input type="text" className="form-control" placeholder="First Name" ref={FnameRef} value={customerData.fname} onChange={() => handleInputChange('fname', FnameRef.current.value)} readOnly={!editMode} required />
            <input type="text" className="form-control" placeholder="Middle Name" ref={MnameRef} value={customerData.mname} onChange={() => handleInputChange('mname', MnameRef.current.value)} readOnly={!editMode} />
            <input type="text" className="form-control" placeholder="Last Name" ref={LnameRef} value={customerData.lname} onChange={() => handleInputChange('lname', LnameRef.current.value)} readOnly={!editMode} required />
            <select className="form-control" ref={GenderRef} value={customerData.gender} onChange={(e) => handleInputChange('gender', e.target.value)}   disabled={!editMode} required>
              <option value="">Gender</option>
              <option value="M">Male</option>
              <option value="F">Female</option>
              <option value="O">Others</option>
            </select>
            <input type="date" className="form-control ucust-date" placeholder="Dob" ref={DobRef} value={customerData.dob} onChange={(e) => handleInputChange('dob', e.target.value)} readOnly={!editMode} required />
            </div>
            <div className="col-md-6">
              <h4>Contact Information</h4>
              <div className="ucust-Underline"></div>
              <input type="tel" className="form-control" placeholder="Phone" pattern="\d{10}" title="Please enter 10 digits." ref={PhoneRef} value={customerData.phone} onChange={(e) => handleInputChange('phone', e.target.value)} required readOnly={!editMode} />
            <input type="text" className="form-control" placeholder="Street" ref={StreetRef} value={customerData.street} onChange={(e) => handleInputChange('street', e.target.value)} required readOnly={!editMode} />
            <input type="text" className="form-control" placeholder="District" ref={DistrictRef} value={customerData.dist} onChange={(e) => handleInputChange('dist', e.target.value)} required readOnly={!editMode} />
            <input type="text" className="form-control" placeholder="City" ref={CityRef} value={customerData.city} onChange={(e) => handleInputChange('city', e.target.value)} required readOnly={!editMode} />
            <input type="text" className="form-control" placeholder="State" ref={StateRef} value={customerData.state} onChange={(e) => handleInputChange('state', e.target.value)} required readOnly={!editMode} />
            <input type="text" className="form-control" placeholder="Pin" min="6" max="6" pattern="\d{6}" title="Please enter 6 digits." ref={PinRef} value={customerData.pin} onChange={(e) => handleInputChange('pin', e.target.value)} required readOnly={!editMode} />
            </div>
            <select className="form-control ucust-status" value={customerData.status ? "1" : "0"} ref={StatusRef}   onChange={(e) => handleInputChange('status', e.target.value === "1")}   disabled={!editMode} required>
                <option value="">Status</option>
                <option value="1">Active</option>
                <option value="0">Inactive</option>
              </select>
          </div>
          <div className="text-center">
            {editMode ? (
              <button type="button" className="btn ucust-submit-button btn-primary" onClick={handleSaveClick}>
                Save Changes
              </button>
            ) : (
              <button type="button" className="btn ucust-submit-button btn-primary" onClick={handleEditClick}>
                Edit
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default Ucust;
