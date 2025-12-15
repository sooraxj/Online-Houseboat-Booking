import React, { useEffect, useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Carousel } from 'react-bootstrap';
import Header from '../Header'
import Footer from '../Footer';
import '../Customer/Home.css'
import UserContext from '../UserContext';

function Home() {
  const navigate = useNavigate();
  const { user } = useContext(UserContext);

  if (!user) {
    navigate('/Login');
  }
  
  return (
    <div>
      <Header/>
      <section id="section-1">

      <div className="video-container">
      <video autoPlay loop muted>
      <source src="/Videos/Boat.mp4" type="video/mp4" />
     </video>
     <div className="search-container">
              <div className="row">
                <div className="col-lg-12">
                  <div className="more-info">
                    <div className="row">
                      <div className="col-lg-5 col-sm-6 col-6">
                        <input type="text" id="searchField1" placeholder="Category" autocomplete="off"/>
                      </div>
                      <div className="col-lg-5 col-sm-6 col-6">
                        <input type="text" id="searchField2" placeholder="Rooms" autocomplete="off"/>
                      </div>
                      <div className="col-lg-2 col-sm-6 col-6">
                        <div className="main-button">
                          <button>Search</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
     </div>


    


     
  
        <div className="content-slider">

        <input type="radio" id="banner1" className="sec-1-input" name="banner" checked/>
      <input type="radio" id="banner2" className="sec-1-input" name="banner"/>
      <input type="radio" id="banner3" className="sec-1-input" name="banner"/>
      <input type="radio" id="banner4" className="sec-1-input" name="banner"/>
      <div class="slider">
        <div id="top-banner-1" className="banner">
          <div className="banner-inner-wrapper header-text">
            <div className="main-caption">
              <h2>Take a Glimpse Into The Beauty Of</h2>
              <h1>Kerala</h1>
              <div className="border-button"><a>Go There</a></div>
            </div>
            
          </div>
        </div>
        <div id="top-banner-2" className="banner">
          <div className="banner-inner-wrapper header-text">
            <div className="main-caption">
              <h2>Explore the Beauty of Houseboats</h2>
              <h1>Alappuzha</h1>
              <div className="border-button"><a>Go There</a></div>
            </div>
          </div>
        </div>
        <div id="top-banner-3" className="banner">
          <div className="banner-inner-wrapper header-text">
            <div className="main-caption">
              <h2>Explore the Beauty of Houseboats</h2>
              <h1>Kumarakom</h1>
              <div className="border-button"><a>Go There</a></div>
            </div>
          </div>
        </div>
        <div id="top-banner-4" className="banner">
          <div className="banner-inner-wrapper header-text">
            <div className="main-caption">
              <h2>Explore the Beauty of Houseboats</h2>
              <h1>Kuttanad</h1>
              <div className="border-button"><a>Go There</a></div>
            </div>
          </div>
        </div>
      </div>
      <nav>
        <div className="controls">
          <label for="banner1"><span className="progressbar"><span className="progressbar-fill"></span></span><span className="text">1</span></label>
          <label for="banner2"><span className="progressbar"><span className="progressbar-fill"></span></span><span className="text">2</span></label>
          <label for="banner3"><span className="progressbar"><span className="progressbar-fill"></span></span><span className="text">3</span></label>
          <label for="banner4"><span className="progressbar"><span className="progressbar-fill"></span></span><span className="text">4</span></label>
        </div>
      </nav>
        </div>
        
      </section>

    

      
      <section className="why-us">
      <div className="feat bg-gray pt-5 pb-5">
    <div className="container">
      <div className="row">
        <div className="section-head col-sm-12">
          <h4><span>Why Choose</span> Us?</h4>
          <p>When you choose us for your houseboat getaway, you tap into a decade of expertise in crafting exceptional maritime experiences. We understand the intricacies of the waterways, ensuring a smooth and delightful journey. </p>
        </div>
      </div>
    </div>
  </div>
  <div className="circle-container">
  <div className="row">
     <div className="card card-circle">
        <div className="card-icon">
           <i className="fas fa-apple-alt"></i>
        </div>
        <div className="card-body">
           <h5 className="card-title">24/7 Customer Service</h5>
           <a href="#" className="btn btn-primary"></a>
           <p className="card-text"><li>Responsive support day and night.</li></p>
           <p className="card-text"><li>Instant assistance around the clock.</li></p>
        </div>
     </div>
     <div className="card card-circle">
        <div className="card-icon">
           <i className="fas fa-cookie"></i>
        </div>
        <div className="card-body">
           <h5 className="card-title">Fair Pricing</h5>
           <a href="#" className="btn btn-primary"></a>
           <p className="card-text"><li>Affordable prices, exceptional value.</li></p>
           <p className="card-text"><li>Competitive rates within the market.</li></p>
        </div>
     </div>
     <div className="card card-circle ">
        <div className="card-icon">
           <i className="fas fa-carrot"></i>
        </div>
        <div className="card-body">
           <h5 className="card-title">Quality Service</h5>
           <a href="#" className="btn btn-primary"></a>
           <p className="card-text"><li>Impeccable houseboat cleanliness and maintenance.</li></p>
           <p className="card-text"><li>Outstanding amenities for guest comfort.</li></p>
        </div>
     </div>
  </div>
  </div>
  </section>




      
      <section className="package-section">
      <div class="package-heading">
        <h2>Our Packages</h2>
    </div>
            <div className="package-container">
            <div className="col-xs-12 col-sm-6 col-md-4">
                <div className="image-flip" >
                    <div className="mainflip flip-0">
                        <div className="frontside">
                            <div className="card">
                                <div className="card-body text-center">
                                    <p><img className=" img-fluid" src="/images/Deluxe.jpg" alt="card image"/></p>
                                    <h4 className="card-title">Deluxe</h4>
                                    <p className="card-text">Deluxe houseboats offer comfort and upgraded amenities for serene waterside living and leisure.</p>
                                    <a href="https://placekitten.com/300/206" className="btn btn-primary btn-sm"><i className="fa fa-plus"></i></a>
                                </div>
                            </div>
                        </div>
                        <div className="backside">
                            <div className="card">
                                <div className="card-body text-center mt-4">
                                    <h4 className="card-title">Deluxe</h4>
                                    <p className="card-text">Equipped with amenities including a living area, A/C bedrooms, attached bathrooms, viewing decks and kitchen, Deluxe houseboats in Alleppey are a pocket friendly option to enjoy the waters of Alleppey with standard facilities. Book the best deluxe houseboats with us.</p>
                                   
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="col-xs-12 col-sm-6 col-md-4">
                <div className="image-flip" ontouchstart="this.classNameList.toggle('hover');">
                    <div className="mainflip">
                        <div className="frontside">
                            <div className="card">
                                <div className="card-body text-center">
                                    <p><img className=" img-fluid" src="/images/Premium.jpg" alt="card image"/></p>
                                    <h4 className="card-title">Premium</h4>
                                    <p className="card-text">Premium houseboats blend elegance, spaciousness, and personalized luxury for relaxation.</p>
                                    <a href="https://www.fiverr.com/share/qb8D02" className="btn btn-primary btn-sm"><i className="fa fa-plus"></i></a>
                                </div>
                            </div>
                        </div>
                        <div className="backside">
                            <div className="card">
                                <div className="card-body text-center mt-4">
                                    <h4 className="card-title">Premium</h4>
                                    <p className="card-text">Premium houseboats in Alleppey are available at affordable rates for tourists to enjoy the best of Alleppey backwaters with top- end facilities. Bedrooms and living area complete with wooden ceilings and hand-crafted décor ensure a traditional ambience.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
         
            <div className="col-xs-12 col-sm-6 col-md-4">
                <div className="image-flip" ontouchstart="this.classNameList.toggle('hover');">
                    <div className="mainflip">
                        <div className="frontside">
                            <div className="card">
                                <div className="card-body text-center">
                                    <p><img className=" img-fluid" src="/images/Luxury.jpg" alt="card image"/></p>
                                    <h4 className="card-title">Luxury</h4>
                                    <p className="card-text">Luxury houseboats epitomize opulence, boasting top-tier amenities and unparalleled waterfront indulgence.</p>
                                    <a href="https://www.fiverr.com/share/qb8D02" className="btn btn-primary btn-sm"><i className="fa fa-plus"></i></a>
                                </div>
                            </div>
                        </div>
                        <div className="backside">
                            <div className="card">
                                <div className="card-body text-center mt-4">
                                    <h4 className="card-title">Luxury</h4>
                                    <p className="card-text">Luxury houseboats in Alleppey offer the best service and spectacular interiors and is nothing short in its grandeur from a five-star resort. With complete glass windows constituting a major portion of its walls, they offer unhindered view of the mesmerising backwaters.</p>                                  
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            </div>
            </section>


      <section className="testimonial text-center">
      <div className="container">
        <div className="heading white-heading">Testimonials</div>
        <Carousel id="testimonial4" interval={5000} pause="hover" wrap={true}>
          <Carousel.Item>
            <div className="testimonial4_slide">
              <img src="/images/Women.png" className="img-circle img-responsive" alt="Client 1" />
              <p><i>“Unforgettable houseboat stay! Gentle rocking, stunning sunrise views, and cozy interiors. Attentive staff and magical atmosphere. Cherishing the memories. A must for a unique getaway!”</i></p>
              <h4>Sarah</h4>
            </div>
          </Carousel.Item>
          <Carousel.Item>
            <div className="testimonial4_slide">
              <img src="/images/Man.png" className="img-circle img-responsive" alt="Client 2" />
              <p><i>“Exceeded expectations! Tranquil water, well-appointed rooms, and spacious decks for sunset dinners. A perfect blend of relaxation and adventure. Can't wait for the next trip!”</i></p>
              <h4>Sanjay</h4>
            </div>
          </Carousel.Item>
          <Carousel.Item>
            <div className="testimonial4_slide">
              <img src="/images/Man.png" className="img-circle img-responsive" alt="Client 3" />
              <p><i>“Ideal nature escape! Waking up to nature sounds, kayaking in serene waters, and eco-friendly features. A paradise for nature lovers. Excited for more outdoor adventures on the houseboat!”</i></p>
              <h4>Aadhil</h4>
            </div>
          </Carousel.Item>
        </Carousel>
      </div>
    </section>
      



      <div className="call-to-action">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <h2>Are You Looking To Travel ?</h2>
              <h4>Make A Reservation By Clicking The Button</h4>
            </div>
            <div className="col-lg-4">
              <div className="border-button">
                <a href="">Book Yours Now</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer/>
    </div>
  );
};

export default Home;
