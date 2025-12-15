import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Card, Button } from 'react-bootstrap';
import './Customers.css';

function FP() {
  const [fpData, setFpData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/FP');
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        setFpData(data.data);
      } catch (error) {
        console.error('Error fetching Food data:', error);
      }
    };

    fetchData();
  }, []);

  const handleEdit = (pkgcId) => {
    console.log(`Edit pkg with ID: ${pkgcId}`);
    navigate(`FP/Ufp/${pkgcId}`);
  };

  const handleAdd = () => {
    console.log('Add new Food Package');
  };

  return (
    <div className="cust-container f mt-4">
      <Card>
        <Card.Header>
          <h1 className="cust-tblHeading mb-0">Package Foods</h1>
          <Link to="FP/Afp">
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
                  <th scope="col">Package Name</th>
                  <th scope="col">Food Name</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {fpData.map((packagec, index) => (
                  <tr key={packagec.pkg_child_id}>
                    <td scope="row">{index + 1}</td>
                    <td>{packagec.pkg_name}</td>
                    <td>{packagec.food_name}</td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => handleEdit(packagec.pkg_child_id)}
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

export default FP;
