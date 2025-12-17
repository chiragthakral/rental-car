import React, { useEffect, useState } from "react";
import "./MyBooking.css";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

export default function MyBooking() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`http://localhost:3000/${id}`)
      .then((res) => {
        setProduct(res.data);
        setFormData({
          carId: id,
          carName: res.data.name,
          carModel: res.data.model,
          customerName: "",
          email: "",
          phone: "",
          address: "",
          bookingDate: "",
          pickupLocation: "",
          dropLocation: "",
        });
      })
      .catch((err) => console.log(err));
  }, [id]);

  const [formData, setFormData] = useState({
    carId: "",
    customerName: "",
    email: "",
    phone: "",
    address: "",
    carName: "",
    carModel: "",
    bookingDate: "",
    pickupLocation: "",
    dropLocation: "",
  });

  // ✅ ADD THIS
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post('http://localhost:3000/orders',formData)
    .then((res)=>console.log(res))
    .catch((err)=>console.log(err))

    console.log("Booking Submitted Successfully!");

    // Redirect & send booking details
    // navigate("/Order", { state: formData });

    // Reset form
    setFormData({
      carId: "",
      customerName: "",
      email: "",
      phone: "",
      address: "",
      carName: "",
      carModel: "",
      bookingDate: "",
      pickupLocation: "",
      dropLocation: "",
    });
  };

  if (!product) return <h2 className="loading">Loading Product...</h2>;

  return (
    <div className="booking-container">
      <h1 className="title">Car Booking Form</h1>

      <form className="booking-form" onSubmit={handleSubmit}>
        <h2 className="section-title">Customer Profile</h2>
        <div className="input-group">
          <input type="text" name="customerName" placeholder="Full Name" value={formData.customerName} onChange={handleChange} required />
          <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
          <input type="text" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
          <input type="text" name="address" placeholder="Address" value={formData.address} onChange={handleChange} required />
        </div>

        <h2 className="section-title">Car Booking Details</h2>
        <div className="input-group">
          <input type="text" name="carName" readOnly placeholder="Car Name" value={formData.carName} onChange={handleChange} required />
          <input type="text" name="carModel" readOnly placeholder="Car Model" value={formData.carModel} onChange={handleChange} required />
          <input type="date" name="bookingDate" value={formData.bookingDate} onChange={handleChange} required />
          <input type="text" name="pickupLocation" placeholder="Pickup Location" value={formData.pickupLocation} onChange={handleChange} required />
          <input type="text" name="dropLocation" placeholder="Drop Location" value={formData.dropLocation} onChange={handleChange} required />
        </div>

        <button className="submit-btn" type="submit">Submit Booking</button>
      </form>
    </div>
  );
}
