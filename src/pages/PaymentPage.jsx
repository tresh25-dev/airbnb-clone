import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import Payment from "../components/payment"; // Adjust path if needed

const PaymentPage = () => {
  const location = useLocation();
  const { title, price } = location.state || {};
  const [showPayment, setShowPayment] = useState(false);

  return (
    <div className="payment-page">
      <h1>Payment for: {title}</h1>
      <p>Price: €{price}</p>
      {!showPayment ? (
        <button onClick={() => setShowPayment(true)}>Pay Now</button>
      ) : (
        <Payment />
      )}
    </div>
  );
};

export default PaymentPage;