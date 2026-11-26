
const Booking = require("../models/Booking");

const createBooking = async (req, res) => {
  try {
    const booking = await Booking.create(req.body);

    res.status(201).json({
      success: true,
      message: "Booking request submitted successfully",
      booking
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    console.error("Booking error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to submit booking request"
    });
  }
};

module.exports = { createBooking };
