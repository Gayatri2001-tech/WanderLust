const mongoose = require("mongoose");

const packageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, default: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800" },
  destination: { type: String, required: true },
  duration: { type: Number, required: true }, // in days
  price: { type: Number, required: true },
  originalPrice: { type: Number }, // for showing discount
  includes: {
    hotel: { type: Boolean, default: false },
    flight: { type: Boolean, default: false },
    train: { type: Boolean, default: false },
  },
  highlights: [{ type: String }], // e.g. ["3 nights stay", "Airport pickup"]
  category: {
    type: String,
    enum: ["Beach", "Mountain", "Heritage", "Adventure", "Pilgrimage", "Honeymoon"],
    default: "Beach"
  },
  rating: { type: Number, default: 4.5 },
  totalBookings: { type: Number, default: 0 },
  isPopular: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model("Package", packageSchema);