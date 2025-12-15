import React, { useRef, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Sign-up.css';
import 'bootstrap/dist/css/bootstrap.min.css';

function Signup() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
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
    password: '',
    cpassword: '',
  });
  const [errorMessage, setErrorMessage] = useState('');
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
  const handleNext = () => {
    setCurrentStep((prevStep) => prevStep + 1);
  };

  const handlePrev = () => {
    setCurrentStep((prevStep) => prevStep - 1);
  };

  const handleInputChange = (field, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [field]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (formData.password !== formData.cpassword) {
      setErrorMessage('Password mismatch. Please check your password and confirm password.');
      return;
    }

    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*()_+={}[\]:;<>,.?~\\/-]).{8,}/.test(formData.password)) {
      setErrorMessage('Invalid password. It should contain at least 1 uppercase, 1 lowercase, 1 special symbol, and be 8 characters or more.');
      return;
    }

    try {
      const response = await fetch('http://localhost:3000/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const responseData = await response.json();

      if (response.ok) {
        if (responseData.success) {
          alert('Registered Successfully');
          navigate('/Login');
        } else {
          setErrorMessage(responseData.message);
        }
      } else {
        console.error(`HTTP error! Status: ${response.status}`, responseData);
        setErrorMessage(responseData.message);
      }
    } catch (error) {
      console.error('Error:', error);
      setErrorMessage('An error occurred. Please try again later.');
    }
  };

  return (
    <div className="signup-container">
      <header className="header-area header-sticky">
        <div className="index-container">
          <div className="row">
            <div className="col-12">
              <nav className="main-nav">
                <a href="" className="logo">
                </a>
                <ul className="nav">
                  <li><Link to="/" className="active">Home</Link></li>
                  <li><Link to="/About">About</Link></li>
                  <li><Link to="/Login">Boats</Link></li>

                  <li><Link to="/Contact">Contact Us</Link></li>
                </ul>
                <a className='menu-trigger'>
                  </a>

                <div className="welcome-message2">
               <Link className="button-link-nav" to="/Login">Login</Link>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </header>
      <div className="signup-wrapper">
        <form className="signup-form" onSubmit={handleSubmit}>
          <div className="signup-navigation-button">
            <Link to="/Login">
              <button className="btn signup-button btn-secondary signup-left">Login</button>
            </Link>
            <Link to="/Sign-up">
              <button className="btn signup-button btn-secondary signup-right">Sign Up</button>
            </Link>
          </div>
          <h1 className="signup-gradient-text">Sign-Up</h1>
          <div className="">
            {currentStep === 1 && (
              <div className="">
                <h4>Personal Information</h4>
                <div className="signup-Underline"></div>
                <input
                  type="email"
                  className="form-control form-row"
                  placeholder="Username"
                  ref={UsernameRef}
                  value={formData.username}
                  onChange={(e) => handleInputChange('username', e.target.value)}
                  required
                />
                <input
                  type="text"
                  className="form-control form-row"
                  placeholder="First Name"
                  ref={FnameRef}
                  value={formData.fname}
                  onChange={(e) => handleInputChange('fname', e.target.value)}
                  required
                />
                <input
                  type="text"
                  className="form-control form-row"
                  placeholder="Middle Name"
                  ref={MnameRef}
                  value={formData.mname}
                  onChange={(e) => handleInputChange('mname', e.target.value)}
                />
                <input
                  type="text"
                  className="form-control form-row"
                  placeholder="Last Name"
                  ref={LnameRef}
                  value={formData.lname}
                  onChange={(e) => handleInputChange('lname', e.target.value)}
                  required
                />
                <select
                  className="form-control form-row"
                  ref={GenderRef}
                  value={formData.gender}
                  onChange={(e) => handleInputChange('gender', e.target.value)}
                  required
                >
                  <option value="">Gender</option>
                  <option value="M">Male</option>
                  <option value="F">Female</option>
                  <option value="O">Others</option>
                </select>
                <input
                  type="date"
                  className="form-control form-row signup-date"
                  placeholder="Dob"
                  ref={DobRef}
                  value={formData.dob}
                  onChange={(e) => handleInputChange('dob', e.target.value)}
                  required
                />
                <div className="signup-placeholder-texts">Date of Birth</div>
              </div>
            )}
            {currentStep === 2 && (
              <div className="">
                <h4>Contact Information</h4>
                <div className="signup-Underline"></div>
                <input
                  type="tel"
                  className="form-control form-row"
                  placeholder="Phone"
                  pattern="\d{10}"
                  title="Please enter 10 digits."
                  ref={PhoneRef}
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  required
                />
                <input
                  type="text"
                  className="form-control form-row"
                  placeholder="Street"
                  ref={StreetRef}
                  value={formData.street}
                  onChange={(e) => handleInputChange('street', e.target.value)}
                  required
                />
                <input
                  type="text"
                  className="form-control form-row"
                  placeholder="District"
                  ref={DistrictRef}
                  value={formData.dist}
                  onChange={(e) => handleInputChange('dist', e.target.value)}
                  required
                />
                <input
                  type="text"
                  className="form-control form-row"
                  placeholder="City"
                  ref={CityRef}
                  value={formData.city}
                  onChange={(e) => handleInputChange('city', e.target.value)}
                  required
                />
                <input
                  type="text"
                  className="form-control form-row"
                  placeholder="State"
                  ref={StateRef}
                  value={formData.state}
                  onChange={(e) => handleInputChange('state', e.target.value)}
                  required
                />
                <input
                  type="text"
                  className="form-control form-row"
                  placeholder="Pin"
                  min="6"
                  max="6"
                  pattern="\d{6}"
                  title="Please enter 6 digits."
                  ref={PinRef}
                  value={formData.pin}
                  onChange={(e) => handleInputChange('pin', e.target.value)}
                  required
                />
              </div>
            )}
            {currentStep === 3 && (
              <div className="">
                <h4>Password</h4>
                <div className="signup-Underline"></div>
                <input
                  type="password"
                  className="form-control form-row"
                  placeholder="Password"
                  ref={PasswordRef}
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  required
                />
                <input
                  type="password"
                  className="form-control form-row"
                  placeholder="Confirm Password"
                  ref={CpasswordRef}
                  value={formData.cpassword}
                  onChange={(e) => handleInputChange('cpassword', e.target.value)}
                  required
                />
              </div>
            )}
          </div>
          {errorMessage && <div className="error-message">{errorMessage}</div>}
          <div className="signup-button-container">
            {currentStep > 1 && (
              <button type="button" className="btn signup-button1 btn-primary signup-prev" onClick={handlePrev}>
                Back
              </button>
            )}
            {currentStep < 3 && (
              <button type="button" className="btn signup-button1 btn-primary signup-center-button " onClick={handleNext}>
                Next
              </button>
            )}
            {currentStep === 3 && (
              <button type="submit" className="btn signup-button1 btn-primary signup-center-button">
                Submit
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default Signup;
