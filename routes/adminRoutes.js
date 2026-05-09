const express = require("express");
const router = express.Router();
const { isAdmin } = require("../adminMiddleware");

const User = require("../models/user");
const Booking = require("../models/booking");
const TrainBooking = require("../models/trainBooking");
const PackageBooking = require("../models/packageBooking");
const Listing = require("../models/listing");
const Train = require("../models/train");
const Package = require("../models/package");

/* =========================
   ADMIN DASHBOARD
========================= */
router.get("/admin", isAdmin, async (req, res) => {
  try {
    // ── COUNTS ──
    const totalUsers       = await User.countDocuments();
    const totalListings    = await Listing.countDocuments();
    const totalTrains      = await Train.countDocuments();
    const totalPackages    = await Package.countDocuments();

    // ── BOOKINGS ──
    const flightBookings   = await Booking.find({}).populate("user").sort({ createdAt: -1 });
    const trainBookings    = await TrainBooking.find({}).populate("user").populate("train").sort({ createdAt: -1 });
    const packageBookings  = await PackageBooking.find({}).populate("user").populate("package").sort({ createdAt: -1 });

    // ── REVENUE ──
    const flightRevenue  = flightBookings.reduce((s, b) => s + (Number(b.price) || 0), 0);
    const trainRevenue   = trainBookings.reduce((s, b) => s + (b.seats * (b.coach === "SL" ? 300 : b.coach === "AC3" ? 700 : 1100)), 0);
    const packageRevenue = packageBookings.reduce((s, b) => s + (Number(b.totalPrice) || 0), 0);
    const totalRevenue   = flightRevenue + trainRevenue + packageRevenue;

    // ── MONTHLY REVENUE (last 6 months) ──
    const now = new Date();
    const monthlyData = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const label = d.toLocaleString("default", { month: "short" });
      const start = new Date(d.getFullYear(), d.getMonth(), 1);
      const end   = new Date(d.getFullYear(), d.getMonth() + 1, 1);

      const fRev = flightBookings
        .filter(b => b.createdAt >= start && b.createdAt < end)
        .reduce((s, b) => s + (Number(b.price) || 0), 0);
      const tRev = trainBookings
        .filter(b => b.createdAt >= start && b.createdAt < end)
        .reduce((s, b) => s + (b.seats * (b.coach === "SL" ? 300 : b.coach === "AC3" ? 700 : 1100)), 0);
      const pRev = packageBookings
        .filter(b => b.createdAt >= start && b.createdAt < end)
        .reduce((s, b) => s + (Number(b.totalPrice) || 0), 0);

      monthlyData.push({ label, flight: fRev, train: tRev, package: pRev, total: fRev + tRev + pRev });
    }

    // ── RECENT USERS ──
    const recentUsers = await User.find({}).sort({ createdAt: -1 }).limit(8);

    // ── BOOKING TYPE BREAKDOWN ──
    const bookingBreakdown = {
      flight:  flightBookings.length,
      train:   trainBookings.length,
      package: packageBookings.length,
    };

    // ── RECENT BOOKINGS (all types merged) ──
    const recentBookings = [
      ...flightBookings.slice(0, 5).map(b => ({ type: "Flight",  title: b.title,          price: b.price,       user: b.user, date: b.createdAt })),
      ...trainBookings.slice(0, 5).map(b  => ({ type: "Train",   title: b.train?.name,    price: b.seats * (b.coach === "SL" ? 300 : b.coach === "AC3" ? 700 : 1100), user: b.user, date: b.createdAt })),
      ...packageBookings.slice(0, 5).map(b=> ({ type: "Package", title: b.package?.name,  price: b.totalPrice,  user: b.user, date: b.createdAt })),
    ].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 10);

    res.render("admin/dashboard.ejs", {
      totalUsers, totalListings, totalTrains, totalPackages,
      totalRevenue, flightRevenue, trainRevenue, packageRevenue,
      totalBookings: flightBookings.length + trainBookings.length + packageBookings.length,
      monthlyData: JSON.stringify(monthlyData),
      bookingBreakdown: JSON.stringify(bookingBreakdown),
      recentUsers,
      recentBookings,
    });

  } catch (err) {
    console.log(err);
    req.flash("error", "Could not load admin dashboard");
    res.redirect("/listings");
  }
});

/* =========================
   MANAGE USERS
========================= */
router.get("/admin/users", isAdmin, async (req, res) => {
  const users = await User.find({}).sort({ createdAt: -1 });
  res.render("admin/users.ejs", { users });
});

router.post("/admin/users/:id/toggle-admin", isAdmin, async (req, res) => {
  const user = await User.findById(req.params.id);
  if (user) {
    user.isAdmin = !user.isAdmin;
    await user.save();
    req.flash("success", `${user.username} admin status updated`);
  }
  res.redirect("/admin/users");
});

router.post("/admin/users/:id/delete", isAdmin, async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  req.flash("success", "User deleted");
  res.redirect("/admin/users");
});

/* =========================
   MANAGE LISTINGS
========================= */
router.get("/admin/listings", isAdmin, async (req, res) => {
  const listings = await Listing.find({}).populate("owner").sort({ createdAt: -1 });
  res.render("admin/listings.ejs", { listings });
});

router.post("/admin/listings/:id/delete", isAdmin, async (req, res) => {
  await Listing.findByIdAndDelete(req.params.id);
  req.flash("success", "Listing deleted");
  res.redirect("/admin/listings");
});

module.exports = router;