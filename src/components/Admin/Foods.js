import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Card, Button } from 'react-bootstrap';
import './Customers.css';

function Foods() {
  const [foodData, setFoodData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/Foods');
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        setFoodData(data.data);
      } catch (error) {
        console.error('Error fetching Food data:', error);
      }
    };

    fetchData();
  }, []);

  const handleEdit = (foodId) => {
    console.log(`Edit food with ID: ${foodId}`);
    navigate(`Foods/Ufood/${foodId}`);
  };

  const handleAdd = () => {
    console.log('Add new Food');
  };

  return (
    <div className="cust-container f mt-4">
      <Card>
        <Card.Header>
          <h1 className="cust-tblHeading mb-0">Food Items</h1>
          <Link to="Foods/Afood">
            <Button className="add" variant="success" onClick={handleAdd}>
              Add
            </Button>
          </Link>
        </Card.Header>
        <Card.Body>
          <div className="table-responsive">
            <table className="table table-hover table-light">
              <thead>
                <tr>
                  <th scope="col">Sl.No</th>
                  <th scope="col">Food Name</th>
                  <th scope="col">Food Category</th>
                  <th scope="col">Food Description</th>
                  <th scope="col">Status</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {foodData.map((food, index) => (
                  <tr key={food.food_id}>
                    <td scope="row">{index + 1}</td>
                    <td>{food.food_name}</td>
                    <td>{food.fcat_name}</td>
                    <td>{food.food_desc}</td>
                    <td>{food.food_status ? 'Active' : 'Inactive'}</td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => handleEdit(food.food_id)}
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
}

export default Foods;
