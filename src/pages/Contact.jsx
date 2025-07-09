import React, { useState } from "react";
import "./Contact.css";

function Contact() {
  const [isOpen, setIsOpen] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent! We'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  if (!isOpen) return null;

  return (
    <div className="contact-page">
      <div className="contact-card">
        {/* Close Button */}
        <button className="close-button" onClick={() => setIsOpen(false)}>
          &times;
        </button>

        <h1 className="contact-title">Contact Us</h1>
        <p className="contact-subtitle">
          Have questions, suggestions, or need help with a booking?
        </p>

        {/* Email Info */}
        <p className="contact-email">
          Or contact us directly at{" "}
          <a href="mailto:parisairbnb@gmail.com">parisairbnb@gmail.com</a>
        </p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Your Name
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              required
            />
          </label>

          <label>
            Email Address
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </label>

          <label>
            Message
            <textarea
              name="message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your message here..."
              required
            ></textarea>
          </label>

          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;

