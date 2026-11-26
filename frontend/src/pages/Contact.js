
import React, { useState } from "react";
import api from "../services/api";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  subject: "",
  message: ""
};

function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const updateField = (name, value) => {
    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const response = await api.post("/contacts", formData);

      setSuccess(
        `${response.data.message}. Reference ID: ${response.data.contact._id}`
      );

      setFormData(initialForm);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to submit your enquiry. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact-section">
      <div className="contact-heading">
        <p className="section-subtitle">GET IN TOUCH</p>

        <h2>LET'S TELL YOUR STORY.</h2>

        <p>
          Have a photography project in mind? Send us an enquiry.
          We'd love to hear about it.
        </p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <h3>Send Us an Enquiry</h3>

        <div className="contact-grid">
          <div className="contact-field">
            <label htmlFor="contactName">Full Name *</label>
            <input
              id="contactName"
              type="text"
              value={formData.fullName}
              onChange={(e) => updateField("fullName", e.target.value)}
              placeholder="Enter your name"
              maxLength="100"
              required
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contactPhone">Mobile Number *</label>
            <input
              id="contactPhone"
              type="tel"
              value={formData.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              placeholder="10-digit mobile number"
              pattern="[0-9]{10}"
              title="Enter a valid 10-digit mobile number"
              required
            />
          </div>

          <div className="contact-field contact-full">
            <label htmlFor="contactEmail">Email Address *</label>
            <input
              id="contactEmail"
              type="email"
              value={formData.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="Enter your email address"
              required
            />
          </div>

          <div className="contact-field contact-full">
            <label htmlFor="contactSubject">Subject *</label>
            <select
              id="contactSubject"
              value={formData.subject}
              onChange={(e) => updateField("subject", e.target.value)}
              required
            >
              <option value="">Select a subject</option>
              <option value="Wedding Photography">Wedding Photography</option>
              <option value="Portrait Photography">Portrait Photography</option>
              <option value="Event Photography">Event Photography</option>
              <option value="Commercial Photography">
                Commercial Photography
              </option>
              <option value="General Enquiry">General Enquiry</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="contact-field contact-full">
            <label htmlFor="contactMessage">Your Message *</label>
            <textarea
              id="contactMessage"
              rows="6"
              maxLength="3000"
              value={formData.message}
              onChange={(e) => updateField("message", e.target.value)}
              placeholder="Tell us how we can help..."
              required
            />
          </div>
        </div>

        {error && (
          <p className="booking-message booking-error" role="alert">
            {error}
          </p>
        )}

        {success && (
          <p className="booking-message booking-success" role="status">
            {success}
          </p>
        )}

        <button
          type="submit"
          className="primary-btn contact-submit"
          disabled={loading}
        >
          {loading ? "SENDING..." : "SEND ENQUIRY →"}
        </button>

        <p className="contact-disclaimer">
          We'll get back to you to discuss your photography requirements.
        </p>
      </form>
    </section>
  );
}

export default Contact;
