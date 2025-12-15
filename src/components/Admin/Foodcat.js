import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Card, Button } from 'react-bootstrap';
import './Customers.css';

function Foodcat() {
  const [foodCategoryData, setFoodcategoryData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/Foodcategory');
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        setFoodcategoryData(data.data);
      } catch (error) {
        console.error('Error fetching Foodcategory data:', error);
      }
    };

    fetchData();
  }, []);

  const handleEdit = (fcatId) => {
    console.log(`Edit foodcategory with ID: ${fcatId}`);
    navigate(`Fcategory/Foods/Ufoodcat/${fcatId}`);
  };

  const handleAdd = () => {
    console.log('Add new Food Category');
  };

  return (
    <div className="cust-container c mt-4">
      <Card>
        <Card.Header>
          <h1 className="cust-tblHeading mb-0">Food Category</h1>
          <Link to="Fcategory/Foods/Afoodcat">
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
                  <th scope="col">Category Name</th>
                  <th scope="col">Category Description</th>
                  <th scope="col">Status</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {foodCategoryData.map((fcategory, index) => (
                  <tr key={fcategory.fcat_id}>
                    <td scope="row">{index + 1}</td>
                    <td>{fcategory.fcat_name}</td>
                    <td>{fcategory.fcat_desc}</td>
                    <td>{fcategory.fcat_status ? 'Active' : 'Inactive'}</td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => handleEdit(fcategory.fcat_id)}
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

export default Foodcat;
