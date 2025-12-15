import React, { useEffect, useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Header from './Header'
import Footer from './Footer'
import UserContext from './UserContext';
import './Contact.css'

function Contact() {
  const navigate = useNavigate();
  const { user } = useContext(UserContext);
  
  if (!user) {
    navigate('/Login');
  }
  return (
    <div className="Contact-container">
 <Header/>
  <div class="second-page-heading">
    <div class="container">
      <div class="row">
        <div class="col-lg-12">
          <h4>Book Prefered Deal Here</h4>
          <h2>Contact Us</h2>
          <p></p>
          <div class="main-button"><a href="#Contact">Click Here</a></div>

        </div>
      </div>
    </div>
  </div>

  <div id="Contact"class="more-info reservation-info">
    <div class="container">
      <div class="row">
        <div class="col-lg-4 col-sm-6">
          <div class="info-item">
            <i class="bi bi-phone"></i>
            <h4>Make a Phone Call</h4>
            <a href="+919995993395">+91 9995 9933 95</a>
          </div>
        </div>  
        <div class="col-lg-4 col-sm-6">
          <div class="info-item">
            <i class="bi bi-envelope"></i>
            <h4>Contact Us via Email</h4>
            <a href="#">info@aquaholic.com</a>
          </div>
        </div>
        <div class="col-lg-4 col-sm-6">
          <div class="info-item">
            <i class="bi bi-geo-alt-fill"></i>
            <h4>Visit Our Offices</h4>
            <a href="#">Sector 2 Near Finishing point Alappuzha, Kerala</a>
          </div>
        </div>
      </div>
    </div>
  </div>
  <Footer/>
    </div>
  )
}

export default Contact