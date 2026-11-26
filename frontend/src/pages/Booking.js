
import React, { useState } from "react";
import api from "../services/api";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  photographyService: "Events",
  eventType: "Birthday",
  customEventType: "",
  eventDetails: {},
  eventDate: "",
  startTime: "",
  venue: "",
  city: "",
  expectedGuests: "",
  durationHours: "",
  coverageType: "Photography",
  additionalRequirements: ""
};

function Booking() {
  const [formData, setFormData] = useState(initialForm);
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const today = new Date().toLocaleDateString("en-CA");

  const updateField = (name, value) => {
    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const updateEventDetail = (name, value) => {
    setFormData((previous) => ({
      ...previous,
      eventDetails: {
        ...previous.eventDetails,
        [name]: value
      }
    }));
  };

  const handleEventTypeChange = (value) => {
    setFormData((previous) => ({
      ...previous,
      eventType: value,
      customEventType: "",
      eventDetails: {}
    }));
  };

  const nextStep = (event) => {
    event.preventDefault();
    setError("");
    setStep((previous) => Math.min(previous + 1, 3));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const previousStep = () => {
    setError("");
    setStep((previous) => Math.max(previous - 1, 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      const response = await api.post("/bookings", {
        ...formData,
        expectedGuests: Number(formData.expectedGuests),
        durationHours: Number(formData.durationHours)
      });

      setMessage(
        `${response.data.message}. Your booking reference is ${response.data.booking._id}.`
      );

      setFormData(initialForm);
      setStep(1);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to submit your booking. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="booking-section" id="booking">
      <div className="booking-heading">
        <p className="section-subtitle">
          LET'S CREATE SOMETHING MEMORABLE
        </p>

        <h2>BOOK YOUR PHOTOGRAPHY SESSION</h2>

        <p>
          Share a few details about your event. We'll help you plan
          photography that captures every important moment.
        </p>
      </div>

      <div className="booking-wizard">
        <div className="booking-progress">
          {[1, 2, 3].map((number) => (
            <div
              className={`booking-progress-step ${
                step >= number ? "active" : ""
              }`}
              key={number}
            >
              <span>{number}</span>
              <small>
                {number === 1
                  ? "Service"
                  : number === 2
                  ? "Event Details"
                  : "Your Details"}
              </small>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="booking-form">
          {step === 1 && (
            <div className="booking-step-content">
              <h3>Choose Your Photography Service</h3>
              <p className="booking-step-description">
                What kind of photography experience are you looking for?
              </p>

              <div className="booking-grid">
                <div className="booking-field booking-full">
                  <label htmlFor="photographyService">
                    Photography Service *
                  </label>

                  <select
                    id="photographyService"
                    value={formData.photographyService}
                    onChange={(e) =>
                      updateField("photographyService", e.target.value)
                    }
                    required
                  >
                    <option value="Wedding">Wedding Photography</option>
                    <option value="Portrait">Portrait Photography</option>
                    <option value="Events">Event Photography</option>
                    <option value="Commercial">Commercial Photography</option>
                  </select>
                </div>

                <div className="booking-field booking-full">
                  <label htmlFor="eventType">Type of Event *</label>

                  <select
                    id="eventType"
                    value={formData.eventType}
                    onChange={(e) => handleEventTypeChange(e.target.value)}
                    required
                  >
                    <option value="Birthday">Birthday</option>
                    <option value="Marriage">Marriage</option>
                    <option value="Engagement">Engagement</option>
                    <option value="Reception">Reception</option>
                    <option value="Pre-wedding">Pre-wedding</option>
                    <option value="Baby Shower">Baby Shower</option>
                    <option value="Anniversary">Anniversary</option>
                    <option value="Corporate Event">Corporate Event</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {formData.eventType === "Other" && (
                  <div className="booking-field booking-full">
                    <label htmlFor="customEventType">
                      Specify Your Event *
                    </label>
                    <input
                      id="customEventType"
                      type="text"
                      value={formData.customEventType}
                      onChange={(e) =>
                        updateField("customEventType", e.target.value)
                      }
                      placeholder="Enter your event type"
                      required
                    />
                  </div>
                )}

                {formData.eventType === "Birthday" && (
                  <>
                    <div className="booking-field">
                      <label htmlFor="birthdayAge">
                        Birthday Person's Age
                      </label>
                      <input
                        id="birthdayAge"
                        type="number"
                        min="1"
                        value={formData.eventDetails.age || ""}
                        onChange={(e) =>
                          updateEventDetail("age", e.target.value)
                        }
                        placeholder="Enter age"
                      />
                    </div>

                    <div className="booking-field">
                      <label htmlFor="celebrationType">
                        Celebration Type
                      </label>
                      <select
                        id="celebrationType"
                        value={formData.eventDetails.celebrationType || ""}
                        onChange={(e) =>
                          updateEventDetail("celebrationType", e.target.value)
                        }
                      >
                        <option value="">Select celebration</option>
                        <option value="First Birthday">First Birthday</option>
                        <option value="Kids Birthday">Kids Birthday</option>
                        <option value="Adult Birthday">Adult Birthday</option>
                        <option value="Milestone Birthday">
                          Milestone Birthday
                        </option>
                      </select>
                    </div>
                  </>
                )}

                {formData.eventType === "Marriage" && (
                  <>
                    <div className="booking-field">
                      <label htmlFor="ceremonyType">
                        Marriage Ceremony
                      </label>
                      <select
                        id="ceremonyType"
                        value={formData.eventDetails.ceremonyType || ""}
                        onChange={(e) =>
                          updateEventDetail("ceremonyType", e.target.value)
                        }
                      >
                        <option value="">Select ceremony</option>
                        <option value="Traditional">Traditional</option>
                        <option value="Court Marriage">Court Marriage</option>
                        <option value="Destination Wedding">
                          Destination Wedding
                        </option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div className="booking-field">
                      <label htmlFor="marriageCoverage">
                        Marriage Coverage
                      </label>
                      <select
                        id="marriageCoverage"
                        value={formData.eventDetails.marriageCoverage || ""}
                        onChange={(e) =>
                          updateEventDetail("marriageCoverage", e.target.value)
                        }
                      >
                        <option value="">Select coverage</option>
                        <option value="Ceremony">Ceremony Only</option>
                        <option value="Reception">Reception Only</option>
                        <option value="Both">Ceremony and Reception</option>
                      </select>
                    </div>
                  </>
                )}

                {formData.eventType === "Corporate Event" && (
                  <>
                    <div className="booking-field">
                      <label htmlFor="companyName">Company Name</label>
                      <input
                        id="companyName"
                        type="text"
                        value={formData.eventDetails.companyName || ""}
                        onChange={(e) =>
                          updateEventDetail("companyName", e.target.value)
                        }
                        placeholder="Enter company name"
                      />
                    </div>

                    <div className="booking-field">
                      <label htmlFor="eventPurpose">Event Purpose</label>
                      <input
                        id="eventPurpose"
                        type="text"
                        value={formData.eventDetails.eventPurpose || ""}
                        onChange={(e) =>
                          updateEventDetail("eventPurpose", e.target.value)
                        }
                        placeholder="e.g. Annual meeting, product launch"
                      />
                    </div>
                  </>
                )}

                {formData.eventType === "Other" && (
                  <div className="booking-field booking-full">
                    <label htmlFor="otherDetails">Event Description</label>
                    <textarea
                      id="otherDetails"
                      rows="3"
                      value={formData.eventDetails.description || ""}
                      onChange={(e) =>
                        updateEventDetail("description", e.target.value)
                      }
                      placeholder="Tell us more about your event"
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="booking-step-content">
              <h3>Tell Us About Your Event</h3>
              <p className="booking-step-description">
                Help us understand when and where the photography will take place.
              </p>

              <div className="booking-grid">
                <div className="booking-field">
                  <label htmlFor="eventDate">Event Date *</label>
                  <input
                    id="eventDate"
                    type="date"
                    min={today}
                    value={formData.eventDate}
                    onChange={(e) => updateField("eventDate", e.target.value)}
                    required
                  />
                </div>

                <div className="booking-field">
                  <label htmlFor="startTime">Event Start Time *</label>
                  <input
                    id="startTime"
                    type="time"
                    value={formData.startTime}
                    onChange={(e) => updateField("startTime", e.target.value)}
                    required
                  />
                </div>

                <div className="booking-field">
                  <label htmlFor="venue">Venue / Location *</label>
                  <input
                    id="venue"
                    type="text"
                    value={formData.venue}
                    onChange={(e) => updateField("venue", e.target.value)}
                    placeholder="Enter venue or address"
                    required
                  />
                </div>

                <div className="booking-field">
                  <label htmlFor="city">City *</label>
                  <input
                    id="city"
                    type="text"
                    value={formData.city}
                    onChange={(e) => updateField("city", e.target.value)}
                    placeholder="Enter city"
                    required
                  />
                </div>

                <div className="booking-field">
                  <label htmlFor="expectedGuests">Expected Guests *</label>
                  <input
                    id="expectedGuests"
                    type="number"
                    min="1"
                    value={formData.expectedGuests}
                    onChange={(e) =>
                      updateField("expectedGuests", e.target.value)
                    }
                    placeholder="Approximate guest count"
                    required
                  />
                </div>

                <div className="booking-field">
                  <label htmlFor="durationHours">Required Hours *</label>
                  <input
                    id="durationHours"
                    type="number"
                    min="1"
                    max="24"
                    value={formData.durationHours}
                    onChange={(e) =>
                      updateField("durationHours", e.target.value)
                    }
                    placeholder="Number of hours"
                    required
                  />
                </div>

                <div className="booking-field booking-full">
                  <label htmlFor="coverageType">Coverage Required *</label>
                  <select
                    id="coverageType"
                    value={formData.coverageType}
                    onChange={(e) =>
                      updateField("coverageType", e.target.value)
                    }
                    required
                  >
                    <option value="Photography">Photography Only</option>
                    <option value="Photography + Videography">
                      Photography + Videography
                    </option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="booking-step-content">
              <h3>Your Contact Details</h3>
              <p className="booking-step-description">
                Where can we reach you to discuss your booking?
              </p>

              <div className="booking-grid">
                <div className="booking-field booking-full">
                  <label htmlFor="fullName">Full Name *</label>
                  <input
                    id="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => updateField("fullName", e.target.value)}
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="booking-field">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="Enter your email"
                    required
                  />
                </div>

                <div className="booking-field">
                  <label htmlFor="phone">Mobile Number *</label>
                  <input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    placeholder="10-digit mobile number"
                    pattern="[0-9]{10}"
                    title="Enter a valid 10-digit mobile number"
                    required
                  />
                </div>

                <div className="booking-field booking-full">
                  <label htmlFor="additionalRequirements">
                    Additional Requirements
                  </label>
                  <textarea
                    id="additionalRequirements"
                    rows="5"
                    maxLength="2000"
                    value={formData.additionalRequirements}
                    onChange={(e) =>
                      updateField("additionalRequirements", e.target.value)
                    }
                    placeholder="Tell us about special moments, preferences or other requirements..."
                  />
                </div>
              </div>

              <div className="booking-review">
                <h4>Booking Summary</h4>
                <p><strong>Service:</strong> {formData.photographyService}</p>
                <p><strong>Event:</strong> {formData.eventType === "Other" ? formData.customEventType : formData.eventType}</p>
                <p><strong>Date:</strong> {formData.eventDate}</p>
                <p><strong>City:</strong> {formData.city}</p>
                <p><strong>Coverage:</strong> {formData.coverageType}</p>
              </div>
            </div>
          )}

          {error && (
            <p className="booking-message booking-error" role="alert">
              {error}
            </p>
          )}

          {message && (
            <p className="booking-message booking-success" role="status">
              {message}
            </p>
          )}

          <div className="booking-navigation">
            {step > 1 && (
              <button
                type="button"
                className="booking-back-btn"
                onClick={previousStep}
                disabled={loading}
              >
                ← BACK
              </button>
            )}

            {step < 3 ? (
              <button
                type="button"
                className="primary-btn booking-next-btn"
                onClick={nextStep}
              >
                CONTINUE →
              </button>
            ) : (
              <button
                type="submit"
                className="primary-btn booking-submit"
                disabled={loading}
              >
                {loading ? "SUBMITTING..." : "SUBMIT BOOKING REQUEST →"}
              </button>
            )}
          </div>

          <p className="booking-disclaimer">
            Submitting a request does not confirm your booking. Our team
            will contact you to discuss availability.
          </p>
        </form>
      </div>
    </section>
  );
}

export default Booking;
