import React, { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import "./Order.css";
import axios from "axios";

export default function Order() {
  // const { state, setState} =useState([]);
  const [orderHistory, setOrderHistory] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/orders")
      .then((res) => setOrderHistory(res.data))
      .catch((err) => console.log(err));
  }, []);

  // if (!state) {
  //   return <h2>No Order Found!</h2>;
  // }

  return (
    <div className="order-page fade-in">
      
      {/* <div className="success-animation">
        <span className="checkmark">✔</span>
      </div>

      <h1 className="success-title">Order Placed Successfully!</h1>

      <div className="order-wrapper slide-up">

     
        <div className="car-image-box">
          <img src={state.carImage} alt={state.carName} />
          <h2 className="car-name">{state.carName}</h2>
          <p className="car-model">{state.carModel}</p>
        </div>

      
        <div className="order-card glass-effect">
          <h2>Booking Details</h2>
          <hr />

          <div className="details-grid">
            <p><strong>Customer Name:</strong> {state.customerName}</p>
            <p><strong>Email:</strong> {state.email}</p>
            <p><strong>Phone:</strong> {state.phone}</p>
            <p><strong>Address:</strong> {state.address}</p>

            <hr />

            <p><strong>Booking Date:</strong> {state.bookingDate}</p>
            <p><strong>Pickup Location:</strong> {state.pickupLocation}</p>
            <p><strong>Drop Location:</strong> {state.dropLocation}</p>

            <p><strong>Payment Method:</strong> {state.paymentMethod}</p>
            <p><strong>Total Amount:</strong> ₹{state.totalAmount}</p>
          </div>

          <div className="action-buttons">
            <Link to="/">
              <button className="back-btn">Book Another Car</button>
            </Link>
          </div>
        </div>
      </div> */}

     
      <div className="history-section">
        <h2>Previous Orders</h2>
        <hr />

        {orderHistory.length === 0 ? (
          <p>No previous orders available.</p>
        ) : (
  // const { carId, customerName, email, phone, address, carName, carModel, bookingDate, pickupLocation, dropLocation } = req.body;

          <div className="history-list">
            {orderHistory.map((item, index) => (
              <div className="history-card" key={index}>
                {/* <img src={item.image} alt={item.name} /> */}
                <div>
                  <h3>cust name : {item.customerName}</h3>
                  <p>Model: {item.carModel}</p>
                  {/* <p>Rate: ₹{item.rate}</p> */}
                  <p>Order ID: {item.carId}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
