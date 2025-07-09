import React, { useState } from "react";
import "./payment.css";
import CardForm from "./CardForm.jsx";
import DigitalWallet from "./DigitalWallet";


const Payment = () => {
  const [section, setSection] = useState(null);
  const [modal, setModal] = useState(null);
  const [cardError, setCardError] = useState(false);
  const [cardForm, setCardForm] = useState({
    name: "",
    number: "",
    expiry: "",
    cvv: "",
  });

  const handleCardInput = (e) => {
    setCardForm({ ...cardForm, [e.target.name]: e.target.value });
    setCardError(false);
  };

  const handleCardSubmit = (e) => {
    e.preventDefault();
    const { name, number, expiry, cvv } = cardForm;
    if (name && number && expiry && cvv) {
      setCardError(true);
    }
  };

  return (
    <div className="payment-container">
      <h2>Select Payment Method</h2>
      <div className="payment-options">
        <button onClick={() => setSection("cardForm")}>Debit/Credit Card</button>
        <button onClick={() => setSection("digitalWallet")}>Digital Wallet</button>
        <button onClick={() => setModal("mobileModal")}>Mobile Payment</button>
      </div>

      {section === "cardForm" && (
        <CardForm
          cardForm={cardForm}
          setCardForm={setCardForm}
          cardError={cardError}
          handleCardInput={handleCardInput}
          handleCardSubmit={handleCardSubmit}
        />
      )}

        {section === "digitalWallet" && <DigitalWallet />}

      {modal === "btcModal" && (
        <div className="modal" style={{ display: "block" }}>
          <div className="modal-content">
            <span className="close" onClick={() => setModal(null)}>&times;</span>
            <h3>Bitcoin Wallet Address</h3>
            <p>bc1qjgz9sask7v9w4lntheyy036wwky0gx3wqqkjn3</p>
          </div>
        </div>
      )}

      {modal === "usdtModal" && (
        <div className="modal" style={{ display: "block" }}>
          <div className="modal-content">
            <span className="close" onClick={() => setModal(null)}>&times;</span>
            <h3>USDT Wallet Address</h3>
            <p>6HD5RkdwaHdvauKFymRmepKE6VrjTw7DKbJoi7Sw7F8o</p>
          </div>
        </div>
      )}

      {modal === "mobileModal" && (
        <div className="modal" style={{ display: "block" }}>
          <div className="modal-content">
            <span className="close" onClick={() => setModal(null)}>&times;</span>
            <h3>Notice!!</h3>
            <p>Sorry! This payment method is not available in your country.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Payment;