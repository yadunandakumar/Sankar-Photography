
const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true
    },

    phone: {
      type: String,
      required: true,
      trim: true
    },

    photographyService: {
      type: String,
      required: true,
      enum: ["Wedding", "Portrait", "Events", "Commercial"]
    },

    eventType: {
      type: String,
      required: true,
      trim: true
    },

    customEventType: {
      type: String,
      trim: true
    },

    eventDetails: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    },

    eventDate: {
      type: Date,
      required: true
    },

    startTime: {
      type: String,
      required: true
    },

    venue: {
      type: String,
      required: true,
      trim: true
    },

    city: {
      type: String,
      required: true,
      trim: true
    },

    expectedGuests: {
      type: Number,
      min: 1,
      required: true
    },

    durationHours: {
      type: Number,
      min: 1,
      max: 24,
      required: true
    },

    coverageType: {
      type: String,
      enum: ["Photography", "Photography + Videography"],
      required: true
    },

    additionalRequirements: {
      type: String,
      trim: true,
      maxlength: 2000
    },

    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Rejected", "Completed"],
      default: "Pending"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Booking", bookingSchema);
