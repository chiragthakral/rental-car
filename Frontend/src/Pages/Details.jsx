import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "./Details.css";

function Details() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`http://localhost:3000/car/details/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  const orderNow = (product) => {
    navigate(`/MyBooking/${product._id}`);
  };

  if (!product) return <h2 className="loading">Loading Product...</h2>;

  return (
    <div className="details-container">
      <div className="details-card fade-in">

        {/* Car Image */}
        <div className="image-section slide-left">
          <img src={product.image} alt={product.name} className="details-image" />
        </div>

        {/* Car Info */}
        <div className="info-section slide-right">
          <h1 className="car-title">{product.name}</h1>

          <div className="car-specs">
            <p><strong>Model:</strong> {product.model}</p>
            <p><strong>Rate:</strong> {product.rate}</p>
            <p><strong>Service:</strong> {product.service}</p>
            <p><strong>Quality:</strong> {product.quality}</p>
          </div>

          <p className="description">
            {product.description || "This car offers excellent comfort, performance, and service for rental use."}
          </p>

          <button className="cart-btn bounce" onClick={() => orderNow(product)}>
            🚗 Book Now
          </button>
        </div>

      </div>
    </div>
  );
}

export default Details;
