import React, { useEffect, useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser ,faUserCircle} from '@fortawesome/free-solid-svg-icons';
import '../Components/Customer/Header.css';
import UserContext from './UserContext';

function Header() {
  const navigate = useNavigate();
  // const { user } = useContext(UserContext);
  const { user, setUser } = useContext(UserContext);

  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('/api/Categories'); 
        const data = await response.json();
        if (response.ok) {
          setCategories(data.data || []);
        } else {
          console.error('Error fetching categories:', data.message);
        }
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };

    fetchCategories();
  }, []); 

  if (!user) {
    navigate('/Login');
  }

  const handleLogout = () => {
    setUser(null); 
    navigate('/'); 
  };  

  return (
    <div>
      <header className="header-area header-sticky">
        <div className="index-container">
          <div className="row">
            <div className="col-12">
              <nav className="main-nav">
                <a href="" className="logo">
                </a>
                <ul className="nav">
                  <li><Link to="/Home" className="active">Home</Link></li>
                  <li><Link to="/About">About</Link></li>
                  <li>
                    <div className="dropdown">
                      <button className="dropbtn">Boats</button>
                      <div className="dropdown-content">
                        {categories.map(category => (
                          <Link key={category.cat_id} to={`/Boatpkg/${category.cat_id}`}>
                            {category.cat_name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </li>
                  <li><Link to="/Mybookings">Bookings</Link></li>
                  <li><Link to="/Contact">Contact Us</Link></li>
                </ul>
                <a className='menu-trigger'>
                </a>
                <div className="welcome-message3">
                {user ? (
                  <div>
                    <button onClick={handleLogout} className="button-link-nav">
                      Logout
                    </button>
                    <Link className="profile-btn" to="/Profile">
                      <FontAwesomeIcon icon={faUserCircle} /> 
                    </Link>
                  </div>
                ) : (
                  <Link className="button-link-nav" to="/Login">
                    Login
                  </Link>
                )}

                  {/* <span className="welcome-text">Welcome </span>
                  <span className="user-name">{user ? user.firstname : ''}</span> */}
                </div>
              </nav>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}

export default Header;
