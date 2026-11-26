
const Contact = require("../models/Contact");

const createContact = async (req, res) => {
  try {
    const contact = await Contact.create(req.body);

    res.status(201).json({
      success: true,
      message: "Your enquiry has been submitted successfully",
      contact
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    console.error("Contact error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to submit your enquiry"
    });
  }
};

module.exports = { createContact };
