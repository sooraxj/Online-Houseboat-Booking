import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Astaff.css';
import 'bootstrap/dist/css/bootstrap.min.css';

function AStaff() {
  const navigate = useNavigate();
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
  const PasswordRef = useRef();
  const CpasswordRef = useRef();
  const RoleRef = useRef();
  const ExperienceRef = useRef();

  const handleSubmit = async (event) => {
    event.preventDefault();

    const data = {
      Username: UsernameRef.current.value,
      Fname: FnameRef.current.value,
      Mname: MnameRef.current.value,
      Lname: LnameRef.current.value,
      Gender: GenderRef.current.value,
      Dob: DobRef.current.value,
      Phone: PhoneRef.current.value,
      Street: StreetRef.current.value,
      District: DistrictRef.current.value,
      City: CityRef.current.value,
      State: StateRef.current.value,
      Pin: PinRef.current.value,
      Password: PasswordRef.current.value,
      Cpassword: CpasswordRef.current.value,
      Role: RoleRef.current.value,
      Experience: ExperienceRef.current.value,
    };

    if (data.Password !== data.Cpassword) {
      alert('Password mismatch. Please check your password and confirm password.');
      return;
    }

    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*()_+={}[\]:;<>,.?~\\/-]).{8,}/.test(data.Password)) {
        alert('Invalid password. It should contain at least 1 uppercase, 1 lowercase, 1 special symbol, and be 8 characters or more.');
        return;  
      }

    try {
      const response = await fetch('http://localhost:3000/api/addStaff', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const responseData = await response.json();

      if (response.ok) {
        if (responseData.success) {
          alert('Staff added Successfully');
          navigate('/admin/admin/Staffs');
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
    <div className="Astaff-body">
<div className="Astaff-container">
    <form action="" onSubmit={handleSubmit} className="Astaff-form">
        <h1 className="Astaff-gradient-text">Add-Staff</h1>
        <div className="row">
            <div className="col-md-4">
                <h4>Personal Information</h4>
                <div className="Astaff-Underline"></div>
                <input type="email" className="form-control" placeholder="Username" ref={UsernameRef} required/>
                <input type="text" className="form-control" placeholder="First Name" ref={FnameRef} required/>
                <input type="text" className="form-control" placeholder="Middle Name" ref={MnameRef} />
                <input type="text" className="form-control" placeholder="Last Name" ref={LnameRef} required/>
                <select className="form-control" ref={GenderRef} required>
                <option value="">Gender</option>
                <option value="M">Male</option>
                <option value="F">Female</option>
                <option value="O">Others</option>
                </select>
                <div class="astaff-placeholder-text">Date of Birth</div>
                <input type="date" className="form-control astaff-date" placeholder="Dob" ref={DobRef} required/>
                <input type="password" className="form-control" placeholder="Password" ref={PasswordRef}  required/>
            </div>
            <div className="col-md-4">
                <h4>Contact Information</h4>
                <div className="Astaff-Underline"></div>
                <input type="tel" className="form-control" placeholder="Phone" pattern="\d{10}"   title="Please enter 10 digits." ref={PhoneRef}  required/>
                <input type="text" className="form-control" placeholder="Street" ref={StreetRef}  required/>
                <input type="text" className="form-control" placeholder="District" ref={DistrictRef}  required/>
                <input type="text" className="form-control" placeholder="City" ref={CityRef}  required/>
                <input type="text" className="form-control" placeholder="State" ref={StateRef}  required/>
                <input type="text" className="form-control" placeholder="Pin" min="6" max="6" pattern="\d{6}" title="Please enter 6 digits." ref={PinRef}  required/>
                <input type="password" className="form-control" placeholder="Confirm Password" ref={CpasswordRef} required/>
            </div>
            <div className="col-md-4">
                <h4>Job Information</h4>
                <div className="Astaff-Underline"></div>
                <select className="form-control" ref={RoleRef} required>
                <option value="">Job Role</option>
                <option value="Captain">Captain</option>
                <option value="Cook">Cook</option>
                </select>
                <input type="text" className="form-control" placeholder="Previous Experience" ref={ExperienceRef}  required/>
            </div>
        </div>
        <div className="text-center">
            <button type="submit" className="btn astaff-submit-button btn-primary">Submit</button>
        </div>
    </form>
</div>
    </div>
  )
}

export default AStaff