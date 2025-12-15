
import React, { useRef, useState,useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faLock } from '@fortawesome/free-solid-svg-icons';
import './Login.css';
import UserContext from './UserContext';

function Login() {
  const navigate = useNavigate();
  const { user, setUser } = useContext(UserContext); 
  const [errorMessage, setErrorMessage] = useState('');

  const UsernameRef = useRef();
  const PasswordRef = useRef();

  const handleSubmit = async (event) => {
    event.preventDefault();

    const data = {
      username: UsernameRef.current.value,
      password: PasswordRef.current.value,
    };

    try {
      const response = await fetch('http://localhost:3000/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const responseData = await response.json();

      if (response.ok) {
        if (responseData.success) {
          let firstname;
          if (responseData.userType === 'Admin') {
            firstname = 'admin';
          } else {
            firstname = responseData.fname; 
          }
      
          setUser({
            userId: responseData.userId,
            username: data.username,
            userType: responseData.userType,
            firstname: firstname,
          });

          switch (responseData.userType) {
            case 'Admin':
              navigate('/admin/*');
              break;
            case 'Staff':
              navigate('/StHome');
              break;
            case 'Customer':
              navigate('/Home');
              break;
            default:
              break;
          }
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
    <div className="login-container">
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
    <div className="login-wrapper">
    <form className="login-form" onSubmit={handleSubmit}>
    <div className="login-navigation-button">
        <Link to="/Login">
          <button className="btn login-button btn-secondary login-left">Sign In</button>
        </Link>
        <Link to="/Sign-up">
          <button className="btn login-button btn-secondary login-right">Sign Up</button>
        </Link>
      </div>
      <h1 className="login-gradient-text">Login</h1>
      <div className="login-Underline"></div>
      <div className="">
        <div className="login-input-container">
          <FontAwesomeIcon icon={faUser} className="icon" />
          <input
            type="email"
            className="form-control form-row"
            placeholder="Username"
            ref={UsernameRef}
            required
          />
        </div>
        <div className="login-input-container">
          <FontAwesomeIcon icon={faLock} className="icon" />
          <input
            type="password"
            className="login-form-control login-form-row"
            placeholder="Password"
            ref={PasswordRef}
            required
          />
        </div>
      </div>
      {errorMessage && <div className="error-message">{errorMessage}</div>}
      <div className="login-button-container">
        <button type="submit" className="btn login-submit-button btn-primary">
          Login
        </button>
      </div>
    </form>
  </div>
  </div>
  
);
}

export default Login;