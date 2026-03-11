import React, { useEffect, useState } from 'react';
import './Product.css';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Product() {
  const [products, setproducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`http://localhost:3000/car`)
      .then((res) => setproducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  if (!products) return null;

  // When clicking Rent Now
  const handleRent = (id) => {
    navigate(`/MyBooking/${id}`);
  };

  return (
    <div className="product-container">
      <h1 className="title">Available Rental Cars</h1>
      <div className="car-grid">
        {products.map((car) => (
          <div key={car._id} className="car-card">
            <Link to={`/Details/${car._id}`}>
              <img src={car.image} alt={car.name} className="car-image" />
            </Link>
            <h2>{car.name}</h2>
            <p><strong>Model:</strong> {car.model}</p>
            <p><strong>Rate: ₹</strong> {car.rate}/day</p>
            <p><strong>Service:</strong> {car.service}</p>
            <p><strong>Quality:</strong> {car.quality}</p>

          
            <button className="rent-btn" onClick={() => handleRent(car._id)}>
              Rent Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Product;
