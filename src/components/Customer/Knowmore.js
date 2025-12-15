import React, { useEffect, useContext, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './Knowmore.css';
import Header from '../Header';
import UserContext from '../UserContext';
function Knowmore() {
  const { user } = useContext(UserContext);
  
  if (!user) {
    navigate('/Login');
  }
  const { packageId } = useParams();
  const [packageDetails, setPackageDetails] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPackageDetails = async () => {
      try {
        const response = await fetch(`/api/knowmore/${packageId}`);
        const data = await response.json();
        if (response.ok) {
          setPackageDetails(data);
        } else {
          console.error('Error fetching package details:', data.message);
        }
      } catch (error) {
        console.error('Error fetching package details:', error);
      }
    };

    fetchPackageDetails();
  }, [packageId]);

  if (!packageDetails) {
    return <p>Loading package details...</p>;
  }

  // Group food items by category
  const groupedFoods = {};
  packageDetails.foodItems.forEach((food) => {
    if (!groupedFoods[food.fcat_name]) {
      groupedFoods[food.fcat_name] = [];
    }
    groupedFoods[food.fcat_name].push(food);
  });

  return (
    <div className="km-container">
      <Header/>
      <h1 className="pkg-name-heading">Package Details-{packageDetails.pkg_name}</h1>
      <div className="pd-table">
  <table className="table details-table">
  <tbody>
    <tr>
      <th>Package Name</th>
      <th>Category</th>
      <th>Boat</th>
      <th>Bedrooms</th>
      <th>No. of Persons</th>
      <th>Package Price</th >
    </tr>
    <tr>
    <td>{packageDetails.pkg_name}</td>
      <td>{packageDetails.cat_name}</td>
      <td>{packageDetails.boat_name}</td>
      <td>{packageDetails.subcat_name}</td>
      <td>{packageDetails.no_persons}</td>
      <td>₹ {packageDetails.pkg_price}</td>
    </tr>
  </tbody>
</table>
</div>
      <h2>Foods Included!</h2>
      <div className="table-wrapper">
      {Object.entries(groupedFoods).map(([category, foods]) => (
        <div key={category} className="tabc">
          <table className="table table-striped">
            <thead>
              <tr>
              <th scope="col" style={{ border: 'none' }}>{category}</th>
              </tr>
            </thead>
            <tbody>
              {foods.map((food) => (
                <tr key={food.food_id}>
                  <td>{food.food_name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
    </div>
  );
}

export default Knowmore;
