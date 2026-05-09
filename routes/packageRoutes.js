const express = require("express");
const router = express.Router();
const Package = require("../models/package");
const PackageBooking = require("../models/packageBooking");
const { isLoggedIn } = require("../middlewares");

/* =========================
   ALL PACKAGES PAGE
========================= */
router.get("/packages", async (req, res) => {
  try {
    const { category } = req.query;
    let filter = {};
    if (category && category !== "All") {
      filter.category = category;
    }
    const packages = await Package.find(filter).sort({ isPopular: -1, totalBookings: -1 });
    const categories = ["All", "Beach", "Mountain", "Heritage", "Adventure", "Pilgrimage", "Honeymoon"];
    res.render("packages/index.ejs", { packages, categories, selectedCategory: category || "All" });
  } catch (err) {
    console.log(err);
    req.flash("error", "Could not load packages");
    res.redirect("/");
  }
});

/* =========================
   SINGLE PACKAGE PAGE
========================= */
router.get("/packages/:id", async (req, res) => {
  try {
    const pkg = await Package.findById(req.params.id);
    if (!pkg) {
      req.flash("error", "Package not found");
      return res.redirect("/packages");
    }
    res.render("packages/show.ejs", { pkg });
  } catch (err) {
    console.log(err);
    req.flash("error", "Could not load package");
    res.redirect("/packages");
  }
});

/* =========================
   BOOK PACKAGE → PAYMENT
========================= */
router.post("/packages/:id/book", isLoggedIn, async (req, res) => {
  try {
    const { travelers, travelDate } = req.body;
    const pkg = await Package.findById(req.params.id);

    if (!pkg) {
      req.flash("error", "Package not found");
      return res.redirect("/packages");
    }

    const totalPrice = pkg.price * Number(travelers);

    return res.render("payment", {
      booking: {
        title: pkg.name,
        price: totalPrice,
        type: "Package",
      },
      packageData: {
        packageId: pkg._id,
        travelers,
        travelDate,
        totalPrice,
      },
    });
  } catch (err) {
    console.log(err);
    req.flash("error", "Something went wrong");
    res.redirect("/packages");
  }
});

/* =========================
   CONFIRM PACKAGE BOOKING
========================= */
router.post("/packages/confirm", isLoggedIn, async (req, res) => {
  try {
    const { packageId, travelers, travelDate, totalPrice } = req.body;

    const pkg = await Package.findById(packageId);
    if (!pkg) {
      req.flash("error", "Package not found");
      return res.redirect("/packages");
    }

    await PackageBooking.create({
      user: req.user._id,
      package: pkg._id,
      travelers: Number(travelers),
      totalPrice: Number(totalPrice),
      travelDate: new Date(travelDate),
    });

    // increment booking count
    pkg.totalBookings += 1;
    await pkg.save();

    req.flash("success", `Package "${pkg.name}" booked successfully! 🎉`);
    return res.redirect("/mybookings");
  } catch (err) {
    console.log(err);
    req.flash("error", "Something went wrong");
    res.redirect("/packages");
  }
});

module.exports = router;