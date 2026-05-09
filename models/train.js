const mongoose = require("mongoose");

const trainSchema = new mongoose.Schema({
  name: String,
  from: String,
  to: String,
  departureTime: String,
  arrivalTime: String,

  seats: {
    SL: Number,
    AC3: Number,
    AC2: Number
  },

  price: {
    SL: Number,
    AC3: Number,
    AC2: Number
  }
});

module.exports = mongoose.model("Train", trainSchema);