import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Acust.css';
import 'bootstrap/dist/css/bootstrap.min.css';

function Acust() {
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
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();

    const data = {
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
      password: PasswordRef.current.value,
      cpassword: CpasswordRef.current.value,
    };

    if (data.password !== data.cpassword) {
      alert('Password mismatch. Please check your password and confirm password.');
      return;
    }

    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*()_+={}[\]:;<>,.?~\\/-]).{8,}/.test(data.password)) {
      alert('Invalid password. It should contain at least 1 uppercase, 1 lowercase, 1 special symbol, and be 8 characters or more.');
      return;  
    }

    try {
      const response = await fetch('http://localhost:3000/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const responseData = await response.json();

      if (response.ok) {
        if (responseData.success) {
          alert('Registered Successfully');
          navigate('/admin/admin/Customers');
        } else {
          alert(responseData.message);
        }
      } else {
        console.error(`HTTP error! Status: ${response.status}`, responseData);
        // alert('Registration failed. Username/Phone Already Exists.');
        alert(responseData.message);

      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred. Please try again later.');
    }
  };

  return (
    <div className="acust-body">
      <div className="acust-container">
        <form className="acust-form" onSubmit={handleSubmit}>
          <h1 className="acust-gradient-text">Add Customer</h1>
          {/* {errorMessage && <div className="error-message">{errorMessage}</div>} */}
          <div className="row">
            <div className="col-md-6">
              <h4>Personal Information</h4>
              <div className="acust-Underline"></div>
              <input type="email" className="form-control" placeholder="Username" ref={UsernameRef} required />
              <input type="text" className="form-control" placeholder="First Name" ref={FnameRef} required />
              <input type="text" className="form-control" placeholder="Middle Name" ref={MnameRef}  />
              <input type="text" className="form-control" placeholder="Last Name" ref={LnameRef} required />
              <select className="form-control" ref={GenderRef} required>
                <option value="">Gender</option>
                <option value="M">Male</option>
                <option value="F">Female</option>
                <option value="O">Others</option>
              </select>
              <div className="acust-placeholder-texts">Date of Birth</div>
              <input type="date" className="form-control acust-date" placeholder="Dob" ref={DobRef} required />
              <input type="password" className="form-control" placeholder="Password" ref={PasswordRef} required />
            </div>
            <div className="col-md-6">
              <h4>Contact Information</h4>
              <div className="acust-Underline"></div>
              <input type="tel" className="form-control" placeholder="Phone"  pattern="\d{10}"   title="Please enter 10 digits." ref={PhoneRef} required />
              <input type="text" className="form-control" placeholder="Street" ref={StreetRef} required />
              <input type="text" className="form-control" placeholder="District" ref={DistrictRef} required />
              <input type="text" className="form-control" placeholder="City" ref={CityRef} required />
              <input type="text" className="form-control" placeholder="State" ref={StateRef} required />
              <input type="text" className="form-control" placeholder="Pin" min="6" max="6" pattern="\d{6}" title="Please enter 6 digits." ref={PinRef} required />
              <input type="password" className="form-control" placeholder="Confirm Password" ref={CpasswordRef} required />
            </div>
          </div>
          <div className="acust-text-center">
            <button type="submit" className="btn acust-submit-button btn-primary">
              Sign Up
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Acust;
