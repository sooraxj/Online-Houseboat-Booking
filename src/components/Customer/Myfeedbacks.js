  import React, { useState, useContext, useEffect } from 'react';
  import { useNavigate, useParams } from 'react-router-dom';
  import './Myfeedbacks.css';
  import Header from '../Header';
  import Footer from '../Footer';
  import UserContext from '../UserContext';

  function Myfeedbacks() {
    const { user } = useContext(UserContext);
    const { paymentId } = useParams();
    const navigate = useNavigate();
    const customerId = user.userId;
    const [boatRating, setBoatRating] = useState(0);
    const [serviceRating, setServiceRating] = useState(0);
    const [comment, setComment] = useState('');
    const [replay, setReplay] = useState('');
    const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

    useEffect(() => {
      // Fetch feedback data from the server when the component mounts
      const fetchFeedback = async () => {
        try {
          const response = await fetch(`/api/feedback/${paymentId}`);
          if (response.ok) {
            const feedbackData = await response.json();
            // Populate the form fields with the fetched data
            setBoatRating(feedbackData.boat_rating);
            setServiceRating(feedbackData.service_rating);
            setComment(feedbackData.comment);
            setReplay(feedbackData.replay);
            setFeedbackSubmitted(true);
          } else {
            // Handle error
          }
        } catch (error) {
          // Handle error
        }
      };

      fetchFeedback();
    }, [paymentId]);

    const handleSubmit = async (e) => {
      e.preventDefault();
      // Submit feedback data to the server
      try {
        const response = await fetch('/api/submitFeedback', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            customerId,
            paymentId, 
            boatRating,
            serviceRating,
            comment
          })
        });
        if (response.ok) {
          // Display alert message
          alert('Thank you for your feedback!');
          // Redirect to /Mybookings
          navigate('/Mybookings');
        } else {
          // Handle error
        }
      } catch (error) {
        // Handle error
      }
    };

    const handleUpdate = async (e) => {
      e.preventDefault();
      // Submit edited feedback data to the server
      try {
        const response = await fetch(`/api/updateFeedback/${paymentId}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            boatRating,
            serviceRating,
            comment
          })
        });
        if (response.ok) {
          // Display alert message
          alert('Feedback updated successfully!');
          // Redirect to /Mybookings
          navigate('/Mybookings');
        } else {
          // Handle error
        }
      } catch (error) {
        // Handle error
      }
    };

    return (
      <div className="feedback-main">
        <Header />
        <div className="feedback-container">
          <h1>{feedbackSubmitted ? 'Edit Feedback' : 'Submit Feedback'}</h1>
          {feedbackSubmitted ? (
            <form onSubmit={handleUpdate}>
              <div className="rating-container">
                <label htmlFor="boatRating">Boat Rating</label>
                {[...Array(5)].map((_, index) => (
                  <span
                    key={index}
                    onClick={() => setBoatRating(index + 1)}
                    className={index < boatRating ? 'star-filled' : 'star-empty'}
                  >
                    {index < boatRating ? '★' : '☆'}
                  </span>
                ))}
              </div>
              <div className="rating-container">
                <label htmlFor="serviceRating">Service Rating</label>
                {[...Array(5)].map((_, index) => (
                  <span
                    key={index}
                    onClick={() => setServiceRating(index + 1)}
                    className={index < serviceRating ? 'star-filled' : 'star-empty'}
                  >
                    {index < serviceRating ? '★' : '☆'}
                  </span>
                ))}
              </div>
              <div className="comment-container">
                <label htmlFor="comment">Comment</label>
                <textarea
                  id="comment"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  required
                  className="comment-textarea"
                />
              </div>
              {feedbackSubmitted && (
              <div className="replay-container">
                <label htmlFor="replay">Replay</label>
                <textarea
                  id="replay"
                  value={replay}
                  disabled
                  className="replay-input"
                />
              </div>
            )}
              <button type="submit" className="submit-btn">Submit Feedback</button>
            </form>
          ) : (
            <form onSubmit={handleSubmit}>
            <div className="rating-container">
              <label htmlFor="boatRating">Boat Rating</label>
              {[...Array(5)].map((_, index) => (
                <span
                  key={index}
                  onClick={() => setBoatRating(index + 1)}
                  className={index < boatRating ? 'star-filled' : 'star-empty'}
                >
                  {index < boatRating ? '★' : '☆'}
                </span>
              ))}
            </div>
            <div className="rating-container">
              <label htmlFor="serviceRating">Service Rating</label>
              {[...Array(5)].map((_, index) => (
                <span
                  key={index}
                  onClick={() => setServiceRating(index + 1)}
                  className={index < serviceRating ? 'star-filled' : 'star-empty'}
                >
                  {index < serviceRating ? '★' : '☆'}
                </span>
              ))}
            </div>
            <div className="comment-container">
              <label htmlFor="comment">Comment</label>
              <textarea
                id="comment"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
                className="comment-textarea"
              />
            </div>
            {feedbackSubmitted && (
            <div className="replay-container">
              <label htmlFor="replay">Replay</label>
              <textarea
                id="replay"
                value={replay}
                disabled
                className="replay-input"
              />
            </div>
          )}
            <button type="submit" className="submit-btn">Update Feedback</button>
          </form>         
           )}
        </div>
      </div>
    );
  }

  export default Myfeedbacks;
