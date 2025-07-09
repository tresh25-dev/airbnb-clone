// src/components/CardForm.jsx
import React from "react";
import "./CardForm.css"; // Ensure this file exists

const CardForm = ({
  cardForm,
  handleCardInput,
  handleCardSubmit,
  cardError,
}) => {
  return (
    <form onSubmit={handleCardSubmit} className="card-form">
      <h3>Enter Card Details</h3>
      <input
        type="text"
        name="name"
        placeholder="Cardholder Name"
        value={cardForm.name}
        onChange={handleCardInput}
        required
      />
      <input
        type="text"
        name="number"
        placeholder="Card Number"
        value={cardForm.number}
        onChange={handleCardInput}
        required
      />
      <input
        type="text"
        name="expiry"
        placeholder="MM/YY"
        value={cardForm.expiry}
        onChange={handleCardInput}
        required
      />
      <input
        type="text"
        name="cvv"
        placeholder="CVV"
        value={cardForm.cvv}
        onChange={handleCardInput}
        required
      />
      {cardError && <p className="error-msg">Please fill all fields correctly.</p>}
      <button type="submit" className="submit-payment">
        Pay Now
      </button>
      {cardError && (
        <div className="card-error-message" role="alert">
          Payment declined: This card is not recognized by the European payment system.
        </div>
      )}
    </form>
  );
};

export default CardForm;
