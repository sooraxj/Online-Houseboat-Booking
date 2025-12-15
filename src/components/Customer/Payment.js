// Payment.js
import React, { useEffect, useState, useContext } from 'react';
import Header from '../Header';
// import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

import { useLocation, useNavigate } from 'react-router-dom';
import UserContext from '../UserContext';
import './Payment.css';

function Payment() {
  const { user } = useContext(UserContext);
  const location = useLocation();
  const navigate = useNavigate();
  const { passengerDetails, packageId, selectedFormDate } = location.state || {};
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    cardHolder: '',
    expirationDate: '',
  });
  const [addedCards, setAddedCards] = useState([]);
  const [selectedCard, setSelectedCard] = useState(null);
  const [packageDetails, setPackageDetails] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);
  const [showAddCardForm, setShowAddCardForm] = useState(false);

  const handleToggleForm = () => {
    setShowAddCardForm((prev) => !prev);
  };

  const fetchAddedCards = async () => {
    try {
      const response = await fetch(`/api/GetAddedCardDetails?userId=${user.userId}`);
      const data = await response.json();

      if (response.ok) {
        setAddedCards(data.cardDetails || []);
      } else {
        console.error('Error fetching added cards');
        setErrorMessage('Failed to fetch added cards. Please try again later.');
      }
    } catch (error) {
      console.error('Error fetching added cards');
      setErrorMessage('Failed to fetch added cards. Please try again later.');
    }
  };

  useEffect(() => {
    const fetchPackageDetails = async () => {
      try {
        const response = await fetch(`/api/GetPackageDetails?packageId=${packageId}`);
        const data = await response.json();

        if (response.ok) {
          setPackageDetails(data.packageDetails);
        } else {
          console.error('Error fetching package details');
          setErrorMessage('Failed to fetch package details. Please try again later.');
        }
      } catch (error) {
        console.error('Error fetching package details');
        setErrorMessage('Failed to fetch package details. Please try again later.');
      }
    };

    fetchAddedCards();
    fetchPackageDetails();
  }, [user.userId, packageId]);

  const handleAddCard = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('/api/AddCard', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          customer_id: user.userId,
          cardDetails: {
            ...cardDetails,
            expDate: `${cardDetails.expirationDate}`,
          },
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setAddedCards([...addedCards, data.cardDetails]);
        setCardDetails({
          cardNumber: '',
          cardHolder: '',
          expirationDate: '',
        });

        alert('Card added successfully!');

        // Fetch added cards after the card has been successfully added
        fetchAddedCards();

        setTimeout(() => {
          navigate('/Payment', { state: { passengerDetails, packageId, selectedFormDate } });
        }, 1000);
      } else {
        console.error('Error adding card');
        if (response.status === 400 && data.message === 'Card number already exists') {
          setErrorMessage('Card number already exists. Please use a different card.');
        } else {
          setErrorMessage('Failed to add card. Please try again later.');
        }
      }
    } catch (error) {
      console.error('Error adding card', error);
      setErrorMessage('Failed to add card. Please try again later.');
    }
  };

  const handleMakePayment = async () => {
  try {
    // Step 1: Insert into tbl_booking_master
    const bookingMasterResponse = await fetch('/api/AddBookingMaster', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        customer_id: user.userId,
        pkg_mast_id: packageId,
        booking_date: selectedFormDate,
        booking_status: true, 
      }),
    });

    const bookingMasterData = await bookingMasterResponse.json();

    if (!bookingMasterResponse.ok) {
      console.error('Error adding booking master');
      setErrorMessage('Failed to complete payment. Please try again later.');
      return;
    }

    const bookingMasterId = bookingMasterData.booking_master_id;

    // Step 2: Insert into tbl_booking_child for each passenger
    for (const passenger of passengerDetails) {
      const bookingChildResponse = await fetch('/api/AddBookingChild', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          booking_master_id: bookingMasterId,
          passenger_name: passenger.name,
          age: passenger.age,
          gender: passenger.gender,
        }),
      });

      if (!bookingChildResponse.ok) {
        console.error('Error adding booking child');
        // Handle error, maybe roll back the transaction
        setErrorMessage('Failed to complete payment. Please try again later.');
        return;
      }
    }

    // Step 3: Insert into tbl_payment
    const paymentResponse = await fetch('/api/MakePayment', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        booking_master_id: bookingMasterId,
        card_id: selectedCard.card_id, 
        payment_date: new Date().toISOString().split('T')[0], 
        payment_amount: packageDetails?.pkg_price || 0, 
        refund_amount: 0, 
        payment_status: true, 
      }),
    });

    if (!paymentResponse.ok) {
      console.error('Error making payment');
      setErrorMessage('Failed to complete payment. Please try again later.');
      return;
    }

    // All operations successful
    alert('Payment successful!');
    setTimeout(() => {
      navigate('/confirmation');
    }, 1000);

    console.log('Payment successful');
  } catch (error) {
    console.error('Error making payment', error);
    setErrorMessage('Failed to complete payment. Please try again later.');
  }

  };

  return (
    <div className="pmain-container">
      <Header />
      <div className="payment-error-msg">
        {errorMessage && <p className="text-danger">{errorMessage}</p>}
      </div>
      <div className="row">
        <div className="Booking-summary col-lg-6 mb-4">
          {/* Left side: booking-summary */}
          <div className="card p-3">
            <h2 className="h4 mb-0">Summary</h2>
            <p className="mb-0 fw-bold h4">Pay ₹{packageDetails?.pkg_price}</p>
            <p className="mb-0">
              <span className="fw-bold">Package Name:</span>
              <span className="c-green">: {packageDetails?.pkg_name} - {packageDetails?.cat_name}</span>
            </p>
            <p className="mb-0">
              <span className="fw-bold">Rooms:</span>
              <span className="c-green">: {packageDetails?.subcat_name}</span>
            </p>
            <p className="mb-0">
              <span className="fw-bold">No of Persons:</span>
              <span className="c-green">: {packageDetails?.no_persons}</span>
            </p>
            <p className="mb-0">
              <span className="fw-bold">Date:</span>
              <span className="c-green">: {selectedFormDate}</span>
            </p>
            {/* Display passenger details table */}
            {passengerDetails && passengerDetails.length > 0 ? (
              <table className="pass-table table">
                <thead>
                  <tr>
                    <th scope="col">Name</th>
                    <th scope="col">Age</th>
                    <th scope="col">Gender</th>
                  </tr>
                </thead>
                <tbody>
                  {passengerDetails.map((passenger, index) => (
                    <tr key={index}>
                      <td>{passenger.name}</td>
                      <td>{passenger.age}</td>
                      <td>{passenger.gender}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p>No passenger details available</p>
            )}
            {selectedCard && (
              <div className="col-12">
                   <input
                    type="text"
                    className="pform-control"
                    placeholder="Enter CVV   "
                    required
                    />
                
                <div className="btn-primary payment-btn" onClick={handleMakePayment}>
                  Make Payment
                </div>
              </div>
            )}
          </div>
        </div>

        <div className=" fetch-card-container col-lg-6 mb-4">
          {/* Right side: fetch-card-container or addcard-form */}
          {/* Display fetched cards or Add Card Form */}
          <div className="">
            {showAddCardForm ? (
              <div className="addcard-form col-lg-12 mb-4">
                {/* Right side: addcard-form */}
                   <div className="dbut col-12 mt-3">
                  <button
                    className="btn-primary back-btn"
                    onClick={handleToggleForm}
                  >
                    Back
                  </button>
                </div>
                <div className="card p-3">
                  <h2 className="h4 mb-0">Add Card</h2>
                  <form onSubmit={handleAddCard} className="form">
                    {/* Card form input fields */}
                    <div className="row">
                      <div className="col-12">
                        <div className="form__div">
                          {/* Card Number input field */}
                          <input
                            type="text"
                            className="pform-control"
                            placeholder=" "
                            onChange={(e) => setCardDetails({ ...cardDetails, cardNumber: e.target.value })}
                            required
                          />
                          <label htmlFor="" className="form__label">
                            Card Number
                          </label>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="form__div">
                          {/* Expiry Date input field */}
                          <input
                            type="month"
                            className="pform-control"
                            placeholder=" "
                            onChange={(e) => setCardDetails({ ...cardDetails, expirationDate: e.target.value })}
                            required
                          />
                          <label htmlFor="" className="form__label">
                            MM / yy
                          </label>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="form__div">
                          {/* CVV Code input field */}
                          <input
                            type="text"
                            className="pform-control"
                            placeholder=" "
                            onChange={(e) => setCardDetails({ ...cardDetails, cvvCode: e.target.value })}
                            required
                          />
                          <label htmlFor="" className="form__label">
                            CVV Code
                          </label>
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="form__div">
                          {/* Name on the Card input field */}
                          <input
                            type="text"
                            className="pform-control"
                            placeholder=" "
                            onChange={(e) => setCardDetails({ ...cardDetails, cardHolder: e.target.value })}
                            required
                          />
                          <label htmlFor="" className="form__label">
                            Name on the Card
                          </label>
                        </div>
                      </div>
                      <div className="col-12">
                        <button type="submit" className="card-select-btn btn-primary w-100">
                          Submit
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
                {/* New button to toggle between form and fetched cards */}
               
              </div>
            ) : (
              <>
                {!showAddCardForm && (
                  <div className="dbut col-12 mt-3">
                    <button 
                      className="btn-primary add-card-btn"
                      onClick={() => setShowAddCardForm(true)}
                    >
                      Add Card
                    </button>
                  </div>
                )}

                <div className="fetch-card">
                  {addedCards.map((card) => (
                    <div className="col-lg-4 mb-lg-0 mb-3" key={card?.card_id}>
                      <div className="card p-3">
                        <div className="img-box">
                          <img src="" alt="" />
                        </div>
                        <div className="number">
                          <label className="fw-bold" htmlFor="">{`**** **** **** ${card?.card_no}`}</label>
                        </div>
                        <div className="d-flex align-items-center justify-content-between">
                          <small>
                            <span className="fw-bold">Expiry date:</span>
                            <span>{card?.exp_date}</span>
                          </small>
                          <small>
                            <span className="fw-bold">Name:</span>
                            <span>{card?.card_holder}</span>
                          </small>
                          <button
                            className="bi-arrow-right-circle-fill"
                            onClick={() => setSelectedCard(card)}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Payment;
