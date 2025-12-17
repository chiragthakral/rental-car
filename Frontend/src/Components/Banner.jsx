import React from 'react';
import './Banner.css';

function Banner() {
  return (
    <div className="banner-container">

      <div className="banner-content">
        <div className="stats">
          <h2>100+</h2>
          <p>Types of machines</p>
          <h2>20k+</h2>
          <p>Clients served</p>
        </div>

        <div className="center-content">
          <h1>Rent the best cars</h1>
          <img src="https://th.bing.com/th/id/OIP.ESR8DThXgWibyKgPlSrxMgHaDe?w=317&h=163&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3" alt="car" className="car-image" />
          <button className="catalog-btn">Booking Car</button>
        </div>

        <div className="description">
          <p>
            We want you to have a stress-free rental experience, so we make it easy to hire a car — by providing
            simple search tools, customer reviews and plenty of pick-up locations across the city.
          </p>
        </div>
      </div>

      <div className="search-box">
        <div className="search-field">
          <label>Choose a location</label>
          <p>London, Great Britain</p>
        </div>
        <div className="search-field">
          <label>Pick-up date</label>
          <p>Dec 08, 10:00 PM</p>
        </div>
        <div className="search-field">
          <label>Return date</label>
          <p>Dec 08, 10:00 PM</p>
        </div>
        <button className="search-btn">Search</button>
      </div>
    </div>
  );
}

export default Banner;