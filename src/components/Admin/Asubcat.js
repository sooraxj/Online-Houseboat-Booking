import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Asubcat.css';

function Asubcat() {
  const navigate = useNavigate();
  const subcatNameRef = useRef();
  const subcatDescRef = useRef();
  const categoryRef = useRef();

  const [categories, setCategories] = useState([]);

  useEffect(() => {
    // Fetch existing categories from the server
    const fetchCategories = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/Categories');
        const data = await response.json();
        setCategories(data.data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };

    fetchCategories();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const data = {
      subcatName: subcatNameRef.current.value,
      subcatDesc: subcatDescRef.current.value,
      categoryName: categoryRef.current.value,
    };

    try {
      const response = await fetch('http://localhost:3000/api/Asubcat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const responseData = await response.json();

      if (response.ok) {
        if (responseData.success) {
          alert('Subcategory Added Successfully');
          navigate('/admin/admin/Boats/Boats/Subcategory');
        } else {
          alert(responseData.message);
        }
      } else {
        console.error(`HTTP error! Status: ${response.status}`, responseData);
        alert(responseData.message);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred. Please try again later.');
    }
  };

  return (
    <div className="wrapper">
      <form className="asubcat-form" onSubmit={handleSubmit}>
        <div className="asubcat-container">
          <h1 className="asubcat-gradient-text">Add Subcategory</h1>
          <div className="asubcat-Underline"></div>
          <div className="row">
            <div className="col-md-12">
            <select className="form-control form-row" ref={categoryRef} required>
                <option value="" >Select Category</option>
                {categories.map((category) => (
                  <option key={category.cat_id} value={category.cat_name}>
                    {category.cat_name}
                  </option>
                ))}
              </select>
              <input type="text" className="form-control form-row" placeholder="Subcategory Name" ref={subcatNameRef} required />
              <textarea rows={2} cols={2} className="form-control form-row" placeholder="Subcategory Description" ref={subcatDescRef} required />
            </div>
          </div>
          <div className="button-container">
            <button type="submit" className="btn asubcat-submit-button btn-primary">
              Add Subcategory
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default Asubcat;
