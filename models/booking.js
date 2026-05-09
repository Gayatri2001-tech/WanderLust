const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  title: String,
  price: Number,
  type: String,
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Booking", bookingSchema);