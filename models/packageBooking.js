const mongoose = require("mongoose");

const packageBookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  package: { type: mongoose.Schema.Types.ObjectId, ref: "Package", required: true },
  travelers: { type: Number, required: true, min: 1 },
  totalPrice: { type: Number, required: true },
  travelDate: { type: Date, required: true },
  bookingId: { type: String, unique: true },
  status: {
    type: String,
    enum: ["confirmed", "cancelled", "pending"],
    default: "confirmed"
  },
}, { timestamps: true });

packageBookingSchema.pre("save", function (next) {
  if (!this.bookingId) {
    this.bookingId = "PKG" + Date.now();
  }
  next();
});

module.exports = mongoose.model("PackageBooking", packageBookingSchema);