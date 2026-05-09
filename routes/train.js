const express = require("express");
const router = express.Router();

const Train = require("../models/train");
const TrainBooking = require("../models/trainBooking");
const { isLoggedIn } = require("../middlewares");

/* =========================
   SHOW ALL TRAINS
========================= */
router.get("/trains", async (req, res) => {
  const trains = await Train.find({});
  console.log("Trains found:", trains.length);
  console.log("First train:", trains[0]); // check _id exists
  res.render("trains/index.ejs", { trains });
});

/* =========================
   SEARCH TRAINS API
========================= */
router.get("/api/trains", async (req, res) => {
  const { from, to } = req.query;
  const trains = await Train.find({
    from: new RegExp(from, "i"),
    to: new RegExp(to, "i"),
  });
  res.json(trains);
});

/* =========================
   BOOK TRAIN → PAYMENT PAGE
========================= */
router.post("/trains/:id/book", isLoggedIn, async (req, res) => {
  try {
    const { coach, seats } = req.body;

    // Validate inputs
    if (!coach || !seats || Number(seats) <= 0) {
      req.flash("error", "Please select a coach and number of seats");
      return res.redirect("/trains");
    }

    const train = await Train.findById(req.params.id);

    if (!train) {
      req.flash("error", "Train not found");
      return res.redirect("/trains");
    }

    // Check seat availability
    if (train.seats[coach] < Number(seats)) {
      req.flash("error", `Only ${train.seats[coach]} seats available in ${coach}`);
      return res.redirect("/trains");
    }

    // Price calculation per seat per coach
    const priceMap = { SL: 300, AC3: 700, AC2: 1100 };
    const price = (priceMap[coach] || 500) * Number(seats);

    return res.render("payment", {
      booking: {
        title: train.name,
        price,
        type: "Train",
      },
      trainData: {
        trainId: train._id,
        coach,
        seats,
      },
    });
  } catch (err) {
    console.log(err);
    req.flash("error", "Something went wrong");
    return res.redirect("/trains");
  }
});

/* =========================
   CONFIRM TRAIN BOOKING
========================= */
router.post("/trains/confirm", isLoggedIn, async (req, res) => {
  try {
    const { title, price, type, trainId, coach, seats } = req.body;

    if (type !== "Train") {
      req.flash("error", "Invalid booking type");
      return res.redirect("/trains");
    }

    if (!trainId || !coach || !seats) {
      req.flash("error", "Missing booking details");
      return res.redirect("/trains");
    }

    const train = await Train.findById(trainId);

    if (!train) {
      req.flash("error", "Train not found");
      return res.redirect("/trains");
    }

    // Check availability again at confirm time
    if (train.seats[coach] < Number(seats)) {
      req.flash("error", `Sorry, only ${train.seats[coach]} seats left in ${coach}`);
      return res.redirect("/trains");
    }

    // Reduce seats
    train.seats[coach] = train.seats[coach] - Number(seats);
    train.markModified("seats"); // ✅ Required for Mongoose to detect nested object change
    await train.save();

    // Save booking
    await TrainBooking.create({
      user: req.user._id,
      train: train._id,
      coach,
      seats: Number(seats),
      pnr: "PNR" + Date.now(),
    });

    req.flash("success", "Train booked successfully 🚆");
    return res.redirect("/mybookings");

  } catch (err) {
    console.log(err);
    req.flash("error", "Something went wrong");
    return res.redirect("/trains");
  }
});

/* =========================
   MY TRAIN BOOKINGS
========================= */
router.get("/mytrainbookings", isLoggedIn, async (req, res) => {
  const bookings = await TrainBooking.find({ user: req.user._id }).populate("train");
  res.render("trains/mybookings.ejs", { bookings });
});

module.exports = router;