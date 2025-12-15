import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Header from '../Header';
import Footer from '../Footer';
import './About.css';

function About() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000, 
  };
  return (
    <div className="about-us-page">
      <Header />
      <section className="intro-section">
        <h1>Aquaholic: The Ultimate Houseboat Experience</h1>
        <p>Welcome to Aquaholic - Your Gateway to Unforgettable Houseboat Experiences!</p>
      </section>

      <section className="slider-section">
        <Slider {...settings}>
          <div>
            <img src="/images/hb1.jpg" alt="Houseboat" />
          </div>
          <div>
            <img src="/images/hb2.jpg" alt="Houseboat" />
          </div>
          <div>
            <img src="/images/hb3.jpg" alt="Houseboat" />
          </div>
        </Slider>
      </section>


      <section className="story-section">
        <h2>Our Story</h2>
        <p>Aquaholic was established in 2020 to redefine houseboat vacations, offering accessible, luxurious, and tailored experiences.</p>
      </section>

      <section className="mission-section">
        <h2>Our Mission</h2>
        <p>Our mission is to provide seamless booking experiences and personalized itineraries, ensuring relaxation, adventure, and joy.</p>
      </section>

      <section className="highlights-section">
        <h2>What Sets Us Apart</h2>
        <ul>
          <li><strong>Comfort:</strong> Cozy bedrooms, spacious living areas, fully-equipped kitchens, and private bathrooms.</li>
          <li><strong>Personalized Experiences:</strong> Customized itineraries and packages tailored to your preferences.</li>
          <li><strong>Impeccable Service:</strong> Committed team, complimentary meals, prepared by onboard chef.</li>
        </ul>
      </section>

      <section className="join-us-section">
        <h2>Join Us on this Aquatic Adventure!</h2>
        <p>Aquaholic welcomes solo travelers, couples, and groups to embark on a journey of a lifetime.</p>
        <div className="social-media">
          <a href="https://www.facebook.com/aquaholic" target="_blank" rel="noreferrer"><i className="fab fa-facebook-f"></i></a>
          <a href="https://www.instagram.com/aquaholic" target="_blank" rel="noreferrer"><i className="fab fa-instagram"></i></a>
          <a href="https://www.twitter.com/aquaholic" target="_blank" rel="noreferrer"><i className="fab fa-twitter"></i></a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
