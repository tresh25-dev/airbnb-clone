import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AirbnbListings from "./components/AirbnbListings";
import ListingDetails from "./components/ListingDetails";
import PaymentPage from "./pages/PaymentPage";
import Contact from "./pages/Contact";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AirbnbListings />} />
        <Route path="/listing/:id" element={<ListingDetails />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;

