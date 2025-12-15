import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUsers, faBed } from '@fortawesome/free-solid-svg-icons';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Boatpkg.css';
import UserContext from '../UserContext';
import Header from '../Header'

function Boatpkg() {
  const { user } = useContext(UserContext);
  
  if (!user) {
    navigate('/Login');
  }
  const { cat_id } = useParams();
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();


  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const response = await fetch(`/api/Boatpkg/${cat_id}`);
        const data = await response.json();

        if (response.ok) {
          setPackages(data.data || []);
        } else {
          setError(data.message || 'Error fetching Package details');
        }
      } catch (error) {
        setError('Error fetching Package details');
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, [cat_id]);

  const handleKnowMoreClick = (packageId) => {
    navigate(`/knowmore/${packageId}`);
  };

  const handleBookingClick = (packageId) => {
    navigate(`/booking/${packageId}`);
  };

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div>
      <Header/>
    <div className="Boatpkg-cont">
      {packages.map((pkg) => (
        <div key={pkg.pkg_mast_id} className="">
          <div className="b-wrapper">

         <div class="overviewInfo">
         <div class="productinfo">

           <div class="productImage">
           <img
            src={`data:image/jpeg;base64,${arrayBufferToBase64(pkg.pkg_image.data)}`}
            alt={`Package Image: ${pkg.pkg_name}`}
            style={{ width: '400px', height: '200px' }} 
          />

          </div>
          </div>
          </div>
          <div className="productSpecifications">   
          <h1>{pkg.pkg_name}</h1>
          <h3>{pkg.cat_name}</h3>

          <div className="productFeatures">
            <div className="feature">
              <div className="featureIcon"><FontAwesomeIcon icon={faUsers} style={{ fontSize: '2em', color: 'white' }} /></div>
              <div className="featureText">
                <p>
                  <strong>{pkg.no_persons}</strong>
                </p>
                <p>Persons</p>
              </div>
            </div>
            <div className="feature">
            <div className="featureIcon"><FontAwesomeIcon icon={faBed} style={{ fontSize: '2em', color: 'white' }} /></div>
              <div className="featureText">
                <p>
                  <strong>{pkg.subcat_name}</strong>
                </p>
                <p>(Bedroom)</p>
              </div>
            </div>
  
          </div>
          <a className="knowMoreButton" onClick={() => handleKnowMoreClick(pkg.pkg_mast_id)}>
                Know More
          </a>      

          <div className="checkoutButton">
            <div className="priceTag">
              <span>₹ </span>
                  {pkg.pkg_price}
            </div>
            <button className="preorder" onClick={() => handleBookingClick(pkg.pkg_mast_id)}>
                  Book now
            </button>
          </div>
          </div>
          </div>
        </div>
      ))}
    </div>
    </div>
  );
}

function arrayBufferToBase64(buffer) {
  let binary = '';
  const bytes = new Uint8Array(buffer);
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export default Boatpkg;
