import React from "react";
import "./Cars.css";

export default function Cars() {
  const showrooms = [
    {
      id: 1,
      name: "TATA Motors Showroom",
      location: "Delhi, India",
      image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgtFT9kMLxllr3f-h6m0G20x6Q93wUvjdfD65Jq7KkYCpoenGl3ZVdR0FA1QUv5hPkZceHGIiZYghYvFmLJjsVpbqeyQRhzw04VwGyfn0yiN7Rs5NwQBTUuAihfTgPpM2TxMS2weoKTJGfOmlcf1HT9-gIwC-9nf30-y82IwbCR2BoIsQEhR0L7ioIzxCw/w451-h241/Tata%20Motors%20Showroom%20in%20Delhi.jpg",
      timing: "9:00 AM - 9:00 PM",
      details: "Deals in luxury cars like BMW, Audi, Mercedes."
    },
    {
      id: 2,
      name: "Toyato  Motors",
      location: "Mumbai, India",
      image: "https://th.bing.com/th?q=India+Motor+Saikilcampani&w=120&h=120&c=1&rs=1&qlt=70&o=7&cb=1&dpr=1.5&pid=InlineBlock&rm=3&mkt=en-IN&cc=IN&setlang=en&adlt=moderate&t=1&mw=247",
      timing: "10:00 AM - 8:00 PM",
      details: "Best collection of SUV and Sedan cars."
    },
    {
      id: 3,
      name: "BYD showroom",
      location: "Bangalore, India",
      image: "https://i.pinimg.com/originals/98/de/d4/98ded43f2ed567cc0f8e3ae9d645386a.jpg",
      timing: "9:30 AM - 8:30 PM",
      details: "Known for premium electric cars."
    },
    {
      id: 4,
      name: "Cityline Cars",
      location: "Hyderabad, India",
      image: "https://dotyumzonirqv.cloudfront.net/publish/wp-content/uploads/2022/11/JCT600-Ferrari-Leeds.jpg",
      timing: "9:00 AM - 8:00 PM",
      details: "Multiple brands under one roof."
    },
    {
      id: 5,
      name: "DriveMax Auto",
      location: "Chennai, India",
      image: "https://news.remaxdoors.com/hubfs/2015_images/Blogging/new_car_showroom.jpg",
      timing: "9:00 AM - 9:00 PM",
      details: "Sedans, Hatchbacks and Electric vehicles."
    },
    {
      id: 6,
      name: "Prime Car Hub",
      location: "Pune, India",
      image: "https://tadvantagegroupprod-com.cdn-convertus.com/uploads/sites/238/2021/10/Inventory-image-scaled.jpg",
      timing: "10:00 AM - 8:00 PM",
      details: "Affordable and premium car collections."
    },
    {
      id: 7,
      name: "Luxury Ride Motors",
      location: "Karnal, India",
      image: "https://resize.indiatvnews.com/en/resize/newbucket/715_-/2021/06/luxury-ride3-1624981546.jpg",
      timing: "9:00 AM - 9:00 PM",
      details: "Imported luxury vehicles available."
    },
    {
      id: 8,
      name: "Auto World Galaxy",
      location: "Kolkata, India",
      image: "https://www.financialexpress.com/wp-content/uploads/2022/07/Okinawa-Autotech-Galaxy-Store-Navi-Mumbai.jpeg?w=1024",
      timing: "9:30 AM - 8:30 PM",
      details: "Top-class SUVs and latest models."
    },
    {
      id: 9,
      name: "Platnium Showroom",
      location: "Jaipur, India",
      image: "https://tse4.mm.bing.net/th/id/OIP.gWYLzulIuKydhn5uYPz0ZwHaFj?rs=1&pid=ImgDetMain&o=7&rm=3",
      timing: "10:00 AM - 9:00 PM",
      details: "Popular for family-friendly cars."
    },
    {
      id: 10,
      name: "Elite Auto Zone",
      location: "Surat, India",
      image: "https://th.bing.com/th/id/OIP.jl1eMzUnSZ_xfZVSPVjgKQHaFj?w=260&h=195&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
      timing: "9:00 AM - 8:00 PM",
      details: "Sport and performance cars."
    },
    {
      id: 11,
      name: "Massy Motors",
      location: "Lucknow, India",
      image: "https://th.bing.com/th/id/OIP.rMytvVT-DkubVT4ZofVKTwHaEo?w=268&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
      timing: "10:00 AM - 8:30 PM",
      details: "SUV specialists and new car models."
    },
    {
      id: 12,
      name: "SuperDrive Cars",
      location: "Indore, India",
      image: "https://th.bing.com/th/id/OIP.UquUGMK2GzM3izhNk5jAzQHaFj?w=244&h=183&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
      timing: "9:00 AM - 8:00 PM",
      details: "New and certified used cars."
    },
    {
      id: 13,
      name: "Galaxy Motors",
      location: "Nagpur, India",
      image: "https://th.bing.com/th/id/OIP.iIT9cgmENAqFgGFEC_qqiQHaFj?w=202&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
      timing: "9:00 AM - 9:00 PM",
      details: "Best-selling hatchbacks and sedans."
    },
    {
      id: 14,
      name: "AutoStar Showroom",
      location: "Bhopal, India",
      image: "https://th.bing.com/th/id/OIP.mQoG_u-VYGTAMBIV8WgACQAAAA?w=161&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
      timing: "10:00 AM - 8:00 PM",
      details: "Sports cars and premium SUVs."
    },
    {
      id: 15,
      name: "Wheely World",
      location: "Patna, India",
      image: "https://th.bing.com/th/id/OIP.at_aVqU9fH8oTMO5Tc55uAHaE8?w=274&h=183&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
      timing: "9:30 AM - 8:00 PM",
      details: "Family, economy and luxury cars."
    },
    {
      id: 16,
      name: "AutoMart India",
      location: "Chandigarh, India",
      image: "https://th.bing.com/th/id/R.eb92c873b49223f63d76c827e0991aa3?rik=VcJOuhSrHSc6rQ&riu=http%3a%2f%2fwww.retail4growth.com%2fpublic%2fuploads%2feditor%2f2020-09-24%2f1600923902.jpeg&ehk=uBPb8RbyQoY4RliQLugb9Hisbe1AnKaLlHyiYD1wHX4%3d&risl=&pid=ImgRaw&r=0",
      timing: "9:00 AM - 8:30 PM",
      details: "Brand new models and test drives."
    },
    {
      id: 17,
      name: "Vroom Car House",
      location: "Goa, India",
      image: "https://i2-prod.manchestereveningnews.co.uk/incoming/article17929752.ece/ALTERNATES/s810/0_CSNewc-PR-Feb-2020.jpg",
      timing: "10:00 AM - 9:00 PM",
      details: "Beach lifestyle SUVs and luxury cars."
    },
    {
      id: 18,
      name: "AutoNation Showroom",
      location: "Noida, India",
      image: "https://th.bing.com/th/id/OIP._LFULVb6zisyd9r40mDiygHaEc?w=302&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
      timing: "9:00 AM - 9:00 PM",
      details: "Every latest model available."
    },
    {
      id: 19,
      name: "CityRide Motors",
      location: "Gurgaon, India",
      image: "https://tse1.mm.bing.net/th/id/OIP.fIAWkX5t6RFyUqbgnoDX-AHaCZ?rs=1&pid=ImgDetMain&o=7&rm=3",
      timing: "9:30 AM - 8:00 PM",
      details: "Specialized in premium corporate cars."
    },
    {
      id: 20,
      name: "Maruti Suzuki",
      location: "Kanpur, India",
      image: "https://th.bing.com/th/id/OIP.oTtSMHrXlXobg5fG6A3xOgHaEK?w=324&h=182&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
      timing: "10:00 AM - 8:00 PM",
      details: "New launches and upcoming models."
    }
  ];

  return (
    <div className="cars-container">
      <h1 className="cars-heading">Car Showrooms (20)</h1>

      <div className="cars-grid">
        {showrooms.map((item) => (
          <div className="car-card" key={item.id}>
            <img src={item.image} alt={item.name} className="car-img" />

            <h2 className="car-title">{item.name}</h2>
            <p className="car-location"><strong>Location:</strong> {item.location}</p>
            <p className="car-timing"><strong>Timing:</strong> {item.timing}</p>
            <p className="car-details">{item.details}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
