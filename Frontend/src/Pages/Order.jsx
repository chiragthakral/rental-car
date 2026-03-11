import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Order.css";
import axios from "axios";

export default function Order() {
  const [orderHistory, setOrderHistory] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = () => {
    axios
      .get("http://localhost:3000/order")
      .then((res) => setOrderHistory(res.data))
      .catch((err) => console.log(err));
  };

  // DELETE ORDER
  const deleteHandle = (id)=>{
        
        axios.delete(`http://localhost:3000/delete/${id}`)
        .then((res)=>{
          console.log(res);
          setOrderHistory(orderHistory.filter((item)=>item._id!==id));
        })
        .catch((err)=>console.log(err))
    }
    console.log(orderHistory);
  return (
    <div className="order-page fade-in">
      <div className="history-section">
        <h2>Previous Orders</h2>
        <hr />

        {orderHistory.length === 0 ? (
          <p>No previous orders available.</p>
        ) : (
          <div className="history-list">
            {orderHistory.map((item) => (
              <div className="history-card" key={item._id}>
                <img src={item.carId.image} alt="" />
                <div>
                  <h3>Customer Name: {item.customerName}</h3>
                  <h3 >Car Name: {item.carId.name}</h3>
                
                 <p>Order ID: {item._id}</p>

                  <div className="button-group">
                    {/* EDIT
                    <Link to={`/edit-order/${item._id}`}>
                      <button className="edit-btn">Edit</button>
                    </Link> */}

                    {/* DELETE */}
                   <button onClick={()=>deleteHandle(item._id)}>delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
