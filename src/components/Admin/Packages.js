import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Card, Button } from 'react-bootstrap';
import './Customers.css';

function Packages() {
  const [packageData, setPackageData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/Packages');
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        setPackageData(data.data);
      } catch (error) {
        console.error('Error fetching Food data:', error);
      }
    };

    fetchData();
  }, []);

  const handleEdit = (pkgmId) => {
    console.log(`Edit pkg with ID: ${pkgmId}`);
    navigate(`Packages/Upackage/${pkgmId}`);
  };

  const handleAdd = () => {
    console.log('Add new Package');
  };

  return (
    <div className="cust-container f mt-4">
      <Card>
        <Card.Header>
          <h1 className="cust-tblHeading mb-0">Packages</h1>
          <Link to="Packages/Apackage">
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
                  <th scope="col">Boat Name</th>
                  <th scope="col">Package Name</th>
                  <th scope="col">No of Persons</th>
                  <th scope="col">Price</th>
                  <th scope="col">Description</th>
                  <th scope="col">Image</th>
                  <th scope="col">Status</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {packageData.map((packagem, index) => (
                  <tr key={packagem.pkg_mast_id}>
                    <td scope="row">{index + 1}</td>
                    <td>{packagem.boat_name}</td>
                    <td>{packagem.pkg_name}</td>
                    <td>{packagem.no_persons}</td>
                    <td>{packagem.pkg_price}</td>
                    <td>{packagem.pkg_desc}</td>
                    <td>
                      {packagem.pkg_image ? (
                        <img
                          src={`data:image/jpeg;base64,${arrayBufferToBase64(packagem.pkg_image.data)}`}
                          alt={`Package ${index + 1}`}
                          style={{ maxWidth: '100px', maxHeight: '100px' }}
                        />
                      ) : (
                        'No Image'
                      )}
                    </td>
                    <td>{packagem.pkg_status ? 'Active' : 'Inactive'}</td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => handleEdit(packagem.pkg_mast_id)}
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

function arrayBufferToBase64(buffer) {
  let binary = '';
  const bytes = new Uint8Array(buffer);
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export default Packages;
