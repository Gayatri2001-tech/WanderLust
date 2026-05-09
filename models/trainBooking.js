const mongoose = require("mongoose");

const trainBookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  train: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Train",
    required: true,
  },
  coach: {
    type: String,
    enum: ["SL", "AC3", "AC2"],
    required: true,
  },
  seats: {
    type: Number,
    required: true,
    min: 1,
  },
  pnr: {
    type: String,
    required: true,
    unique: true,
  },
}, { timestamps: true });

module.exports = mongoose.model("TrainBooking", trainBookingSchema);