import React, { useRef, useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Ustaff.css';

function Ustaff() {
  const { staffId } = useParams();
  const navigate = useNavigate();

  const [editMode, setEditMode] = useState(false);

  const [staffData, setStaffData] = useState({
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
    role: '',
    experience: '',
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
  const RoleRef = useRef();
  const ExperienceRef = useRef();

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  useEffect(() => {
    const fetchStaffData = async () => {
      try {
        const response = await fetch(`http://localhost:3000/api/Staffs/${staffId}`);
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        console.log('Data received from the server:', data);

        if (data.success && data.data) {
          const camelCaseData = {
            username: data.data.username,
            fname: data.data.s_fname,
            mname: data.data.s_mname,
            lname: data.data.s_lname,
            gender: data.data.s_gender,
            dob: formatDate(data.data.s_dob),
            phone: data.data.s_phone,
            street: data.data.s_street,
            dist: data.data.s_dist,
            city: data.data.s_city,
            state: data.data.s_state,
            pin: data.data.s_pin,
            status: data.data.s_status,
            role: data.data.s_role,
            experience: data.data.s_experience,
          };

          setStaffData(camelCaseData);
        } else {
          console.error('No data received or invalid response format.');
        }
      } catch (error) {
        console.error('Error fetching staff details:', error);
      }
    };

    fetchStaffData();
  }, [staffId]);

  const handleInputChange = (fieldName, value) => {
    setStaffData({ ...staffData, [fieldName]: value });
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
      status: StatusRef.current.value,
      role: RoleRef.current.value,
      experience: ExperienceRef.current.value,
    };

    try {
      const response = await fetch(`http://localhost:3000/api/Staffs/${staffId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dataToUpdate),
      });

      if (response.ok) {
        alert('Staff data updated successfully');
        navigate('/admin/admin/Staffs');
      } else {
        console.error(`HTTP error! Status: ${response.status}`);
        alert('Failed to update staff data');
      }
    } catch (error) {
      console.error('Error updating staff data:', error);
      alert('An error occurred. Please try again later.');
    }

    setEditMode(false);
  };

  return (
    <div className="ustaff-body">
      <div className="ustaff-container">
        <form className="ustaff-form">
          <h1 className="ustaff-gradient-text">Edit Staff</h1>
          <div className="row">
            <div className="col-md-4">
              <h4>Personal Information</h4>
              <div className="ustaff-Underline"></div>
              <input type="text" className="form-control" placeholder="Username" ref={UsernameRef} value={staffData.username} onChange={() => handleInputChange('username', UsernameRef.current.value)} readOnly={!editMode} required />
              <input type="text" className="form-control" placeholder="First Name" ref={FnameRef} value={staffData.fname} onChange={() => handleInputChange('fname', FnameRef.current.value)} readOnly={!editMode} required />
              <input type="text" className="form-control" placeholder="Middle Name" ref={MnameRef} value={staffData.mname} onChange={() => handleInputChange('mname', MnameRef.current.value)} />
              <input type="text" className="form-control" placeholder="Last Name" ref={LnameRef} value={staffData.lname} onChange={() => handleInputChange('lname', LnameRef.current.value)} readOnly={!editMode} required />
              <select className="form-control" ref={GenderRef} value={staffData.gender} onChange={(e) => handleInputChange('gender', e.target.value)} disabled={!editMode} required>
                <option value="">Gender</option>
                <option value="M">Male</option>
                <option value="F">Female</option>
                <option value="O">Others</option>
              </select>
              <input type="date" className="form-control ustaffdate" placeholder="Dob" ref={DobRef} value={staffData.dob} onChange={(e) => handleInputChange('dob', e.target.value)} readOnly={!editMode} required />
            </div>
            <div className="col-md-4">
              <h4>Contact Information</h4>
              <div className="ustaff-Underline"></div>
              <input type="tel" className="form-control" placeholder="Phone" pattern="\d{10}"   title="Please enter 10 digits." ref={PhoneRef} value={staffData.phone} onChange={(e) => handleInputChange('phone', e.target.value)} required readOnly={!editMode} />
              <input type="text" className="form-control" placeholder="Street" ref={StreetRef} value={staffData.street} onChange={(e) => handleInputChange('street', e.target.value)} readOnly={!editMode} required />
              <input type="text" className="form-control" placeholder="District" ref={DistrictRef} value={staffData.dist} onChange={(e) => handleInputChange('dist', e.target.value)} readOnly={!editMode} required />
              <input type="text" className="form-control" placeholder="City" ref={CityRef} value={staffData.city} onChange={(e) => handleInputChange('city', e.target.value)} readOnly={!editMode} required />
              <input type="text" className="form-control" placeholder="State" ref={StateRef} value={staffData.state} onChange={(e) => handleInputChange('state', e.target.value)} readOnly={!editMode} required />
              <input type="text" className="form-control" placeholder="Pin" min="6" max="6" pattern="\d{6}" title="Please enter 6 digits." ref={PinRef} value={staffData.pin} onChange={(e) => handleInputChange('pin', e.target.value)} readOnly={!editMode} required />
            </div>
            <div className="col-md-4">
              <h4>Job Information</h4>
              <div className="ustaff-Underline"></div>
              <select className="form-control" ref={RoleRef} value={staffData.role} onChange={(e) => handleInputChange('role', e.target.value)} disabled={!editMode} required>
                <option value="">Role</option>
                <option value="Captain">Captain</option>
                <option value="Cook">Cook</option>
              </select>
              <input type="text" className="form-control" placeholder="Experience" ref={ExperienceRef} value={staffData.experience} onChange={(e) => handleInputChange('experience', e.target.value)} readOnly={!editMode} />

              <select className="form-control" ref={StatusRef} value={staffData.status ? "1" : "0"} onChange={(e) => handleInputChange('status', e.target.value === "1")} disabled={!editMode} required>
                <option value="">Status</option>
                <option value="1">Active</option>
                <option value="0">Inactive</option>
              </select>
          </div>
          </div>
          <div className="text-center">
            {editMode ? (
              <button type="button" className="btn ustaff-submit-button btn-primary" onClick={handleSaveClick}>
                Save Changes
              </button>
            ) : (
              <button type="button" className="btn ustaff-submit-button btn-primary" onClick={handleEditClick}>
                Edit
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default Ustaff;
