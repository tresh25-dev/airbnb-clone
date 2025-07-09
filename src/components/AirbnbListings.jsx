import React from "react";
import "./AirbnbListings.css";
import { NavLink, useNavigate } from "react-router-dom";

const heroImage = "/images/airbnb.jpg";

const listings = [
  {
    id: 1,
    title: "Charm and comfort in Paris",
    price: 550,
    image: "/images/airbnb1.jpg",
    images: [
      "/images/airbnb1-1.jpg",
      "/images/airbnb1-2.jpg",
      "/images/airbnb1-3.jpg",
      "/images/airbnb1-4.jpg",
    ],
    description: "A beautiful cabin with nature views and a cozy fireplace.",
  },
  {
    id: 2,
    title: "Condo in Paris",
    price: 850,
    image: "/images/airbnb2.jpg",
    images: [
      "/images/airbnb2-1.jpg",
      "/images/airbnb2-3.jpg",
      "/images/airbnb2-4.jpg",
      "/images/airbnb2-5.jpg",
      "/images/airbnb2-6.jpg",
      "/images/airbnb2-7.jpg",
      "/images/airbnb2-8.jpg",
      "/images/airbnb2-9.jpg",
      "/images/airbnb2-10.jpg",
      "/images/airbnb2-11.jpg",
    ],
    description:
      "Charming Paris condo with cozy living space and fully equipped kitchen.",
  },
  {
    id: 3,
    title: "Retro ethnic style apartment paris centre",
    price: 800,
    image: "/images/airbnb3.jpg",
    images: [
      "/images/airbnb3-1.jpg",
      "/images/airbnb3-2.jpg",
      "/images/airbnb3-4.jpg",
      "/images/airbnb3-5.jpg",
      "/images/airbnb3-6.jpg",
      "/images/airbnb3-7.jpg",
      "/images/airbnb3-8.jpg",
      "/images/airbnb3-9.jpg",
      "/images/airbnb3-10.jpg",
      "/images/airbnb3-11.jpg",
      "/images/airbnb3-12.jpg",
      "/images/airbnb3-13.jpg",
    ],
    description:
      "A serene bungalow by the beach with modern interior design.",
  },
  {
    id: 4,
    title: "Photo Tour Condo",
    price: 699,
    image: "/images/airbnb4.jpg",
    images: [
      "/images/airbnb4-1.jpg",
      "/images/airbnb4-2.jpg",
      "/images/airbnb4-3.jpg",
      "/images/airbnb4-4.jpg",
      "/images/airbnb4-5.jpg",
      "/images/airbnb4-6.jpg",
      "/images/airbnb4-7.jpg",
    ],
    description:
      "Beautiful townhouse with bright spaces and modern kitchen.",
  },
  {
    id: 5,
    title: "City Loft with Balcony",
    price: 750,
    image: "/images/airbnb5.jpg",
    images: [
      "/images/airbnb5-1.jpg",
      "/images/airbnb5-2.jpg",
      "/images/airbnb5-3.jpg",
      "/images/airbnb5-4.jpg",
      "/images/airbnb5-5.jpg",
      "/images/airbnb5-6.jpg",
      "/images/airbnb5-7.jpg",
      "/images/airbnb5-8.jpg",
      "/images/airbnb5-9.jpg",
      "/images/airbnb5-10.jpg",
      "/images/airbnb5-11.jpg",
    ],
    description:
      "Stylish loft in the heart of the city with balcony views.",
  },
  {
    id: 6,
    title: "Charming Place + view & balcony",
    price: 999,
    image: "/images/airbnb6.jpg",
    images: [
      "/images/airbnb6-1.jpg",
      "/images/airbnb6-2.jpg",
      "/images/airbnb6-3.jpg",
      "/images/airbnb6-4.jpg",
      "/images/airbnb6-5.jpg",
      "/images/airbnb6-6.jpg",
      "/images/airbnb6-7.jpg",
      "/images/airbnb6-8.jpg",
      "/images/airbnb6-9.jpg",
      "/images/airbnb6-10.jpg",
      "/images/airbnb6-11.jpg",
      "/images/airbnb6-12.jpg",
      "/images/airbnb6-13.jpg",
    ],
    description:
      "Charming getaway with cozy decor and full amenities.",
  },
  {
    id: 7,
    title: "Paris Centre Eiffel Tower",
    price: 899,
    image: "/images/airbnb7.jpg",
    images: [
      "/images/airbnb7-1.jpg",
      "/images/airbnb7-2.jpg",
      "/images/airbnb7-3.jpg",
      "/images/airbnb7-4.jpg",
      "/images/airbnb7-5.jpg",
      "/images/airbnb7-6.jpg",
      "/images/airbnb7-7.jpg",
      "/images/airbnb7-8.jpg",
      "/images/airbnb7-9.jpg",
      "/images/airbnb7-10.jpg",
      "/images/airbnb7-11.jpg",
    ],
    description: "Calm and view from the terrace of the Eiffel Tower",
  },
  {
    id: 8,
    title: "Elegant studio with balcony - 2P - Trocadéro/Passy",
    price: 1199,
    image: "/images/airbnb8.jpg",
    images: [
      "/images/airbnb8-1.jpg",
      "/images/airbnb8-3.jpg",
      "/images/airbnb8-4.jpg",
      "/images/airbnb8-5.jpg",
      "/images/airbnb8-6.jpg",
      "/images/airbnb8-7.jpg",
      "/images/airbnb8-8.jpg",
      "/images/airbnb8-9.jpg",
      "/images/airbnb8-10.jpg",
      "/images/airbnb8-11.jpg",
      "/images/airbnb8-12.jpg",
      "/images/airbnb8-13.jpg",
    ],
    description:
      "Luxury space perfect for family vacations or romantic escapes.",
  },
  {
    id: 9,
    title: "Mini-loft de charme",
    price: 780,
    image: "/images/airbnb9.jpg",
    images: [
      "/images/airbnb9-bathroom.jpg",
      "/images/airbnb9-bathroomdec.jpg",
      "/images/airbnb9-kitchen.jpg",
      "/images/airbnb9-kitchendec.jpg",
      "/images/airbnb9-livingroom.jpg",
      "/images/airbnb9-livingroomdec.jpg",
    ],
    description:
      "Modern retreat with everything you need for a comfortable stay.",
  },
  {
    id: 10,
    title: "Appartement au coeur de Paris 45m2",
    price: 750,
    image: "/images/airbnb10.jpg",
    images: [
      "/images/airbnb10-1.jpg",
      "/images/airbnb10-2.jpg",
      "/images/airbnb10-3.jpg",
      "/images/airbnb10-4.jpg",
      "/images/airbnb10-5.jpg",
      "/images/airbnb10-6.jpg",
      "/images/airbnb10-7.jpg",
    ],
    description:
      "Spacious and clean apartment close to downtown attractions.",
  },
  {
    id: 11,
    title: "More Cozy",
    price: 1200,
    image: "/images/airbnb11.jpg",
    images: [
      "/images/airbnb11-1.jpg",
      "/images/airbnb11-2.jpg",
      "/images/airbnb11-3.jpg",
      "/images/airbnb11-4.jpg",
      "/images/airbnb11-5.jpg",
      "/images/airbnb11-6.jpg",
      "/images/airbnb11-7.jpg",
      "/images/airbnb11-8.jpg",
      "/images/airbnb11-9.jpg",
      "/images/airbnb11-10.jpg",
      "/images/airbnb11-11.jpg",
      "/images/airbnb11-12.jpg",
    ],
    description:
      "Affordable and comfy home for quick or long stays.",
  },
  {
    id: 12,
    title: "With My Man",
    price: 999,
    image: "/images/airbnb12.jpg",
    images: [
      "/images/airbnb12-1.jpg",
      "/images/airbnb12-2.jpg",
      "/images/airbnb12-3.jpg",
      "/images/airbnb12-4.jpg",
      "/images/airbnb12-5.jpg",
      "/images/airbnb12-7.jpg",
      "/images/airbnb12-8.jpg",
      "/images/airbnb12-9.jpg",
      "/images/airbnb12-10.jpg",
      "/images/airbnb12-11.jpg",
    ],
    description: "Perfect couples' retreat with breathtaking amenities.",
  },
];

const AirbnbListings = () => {
  const navigate = useNavigate();

  return (
    <div className="container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-logo">Airbnb Paris</div>

        <input type="text" placeholder="Search" className="navbar-search" />

        <ul className="navbar-links">
          <li>
            <NavLink to="/" className="nav-link" end>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className="nav-link">
              Contact
            </NavLink>
          </li>
        </ul>
      </nav>

      {/* Headings */}
      <h1 className="heading">Welcome to Paris</h1>
      <div className="slogan-wrapper">
        <span className="airbnb-slogan">Book comfort, not just places.</span>
      </div>

      {/* Hero */}
      <div className="hero-split">
        <img src={heroImage} alt="Welcome" className="hero-img" />
      </div>

      {/* Benefits */}
      <div className="benefits-section">
        <h2 className="benefits-title">Why Guests Love Booking With Us</h2>
        <div className="benefits-grid">
          <div className="benefit-box">
            <h3>⚡ Instant Booking, No Hassle</h3>
            <p>Book instantly and lock in your dream stay with just a few clicks.</p>
          </div>
          <div className="benefit-box">
            <h3>💬 Hosts Who Care</h3>
            <p>Get support from friendly, responsive hosts who go the extra mile.</p>
          </div>
          <div className="benefit-box">
            <h3>🎒 Designed for Every Traveler</h3>
            <p>Couples, families, solo adventurers — find the perfect space for your style or group.</p>
          </div>
          <div className="benefit-box">
            <h3>🔒 Safe, Secure Payments</h3>
            <p>All transactions are encrypted and secure with Airbnb’s protection.</p>
          </div>
        </div>
      </div>

      {/* Listings Grid */}
      <div className="grid">
        {listings.map((item) => (
          <div key={item.id} className="card">
            <img src={item.image} alt={item.title} className="card-img" />
            <div className="card-body">
              <h2 className="card-title">{item.title}</h2>
              <span className="card-price">€{item.price} / week</span>
              <button
                className="book-btn"
                onClick={() => navigate(`/listing/${item.id}`, { state: item })}
              >
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Airbnb Paris. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default AirbnbListings;
