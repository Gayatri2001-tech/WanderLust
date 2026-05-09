const Booking = require("../models/booking");
const express = require("express");
const router = express.Router();
const PDFDocument = require("pdfkit");
const QRCode = require("qrcode");
const { isLoggedIn } = require("../middlewares");
const wrapAsync = require("../utils/wrapAsync");

/* =========================
   PAYMENT PAGE
========================= */
router.post("/bookings", (req, res) => {
  const { title, price, type } = req.body;
  return res.render("payment", {
    booking: { title, price, type }
  });
});

/* =========================
   CONFIRM BOOKING (Flight / Hotel only)
   Train bookings go to /trains/confirm in train.js
========================= */
router.post("/confirm", isLoggedIn, async (req, res) => {
  try {
    const { title, price, type } = req.body;

    const newBooking = new Booking({
      title,
      price,
      type,
      user: req.user._id,
    });

    await newBooking.save();
    console.log("Saved Booking:", newBooking);

    return res.send(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Payment Successful - WanderLust</title>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
        <link rel="icon" href="/images/web-icon.png" />
        <style>
          body {
            background: #f0f4f8;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            font-family: 'Segoe UI', sans-serif;
          }
          .card {
            border: none;
            border-radius: 20px;
            padding: 2.5rem;
            max-width: 440px;
            width: 100%;
            box-shadow: 0 8px 30px rgba(0,0,0,0.08);
          }
          .check-circle {
            width: 72px;
            height: 72px;
            border-radius: 50%;
            background: #d1fae5;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 1.25rem;
          }
          .detail-box {
            background: #f8fafc;
            border-radius: 12px;
            padding: 1rem 1.25rem;
            margin-bottom: 1.5rem;
          }
          .detail-row {
            display: flex;
            justify-content: space-between;
            font-size: 14px;
            padding: 6px 0;
          }
          .detail-row:not(:last-child) {
            border-bottom: 1px solid #e5e7eb;
          }
          .label { color: #6b7280; }
          .value { font-weight: 500; color: #111827; }
          .value.green { color: #059669; }
          .btn-success {
            background: #059669;
            border: none;
            border-radius: 10px;
            padding: 10px;
            font-size: 14px;
            font-weight: 500;
          }
          .btn-outline-secondary {
            border-radius: 10px;
            padding: 10px;
            font-size: 14px;
            font-weight: 500;
            color: #374151;
            border-color: #d1d5db;
          }
          .btn-outline-secondary:hover { background: #f3f4f6; }
        </style>
      </head>
      <body>
        <div class="card text-center">
          <div class="check-circle">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none"
                 stroke="#059669" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          </div>

          <h5 style="font-size:20px; font-weight:600; margin-bottom:6px;">Payment Successful!</h5>
          <p style="color:#6b7280; font-size:14px; margin-bottom:1.5rem;">
            Your booking is confirmed. Have a wonderful trip!
          </p>

          <div class="detail-box text-start">
            <div class="detail-row">
              <span class="label">Booking</span>
              <span class="value">${title}</span>
            </div>
            <div class="detail-row">
              <span class="label">Type</span>
              <span class="value">${type}</span>
            </div>
            <div class="detail-row">
              <span class="label">Booking ID</span>
              <span class="value">#${newBooking._id.toString().slice(-8).toUpperCase()}</span>
            </div>
            <div class="detail-row">
              <span class="label">Amount Paid</span>
              <span class="value green">₹${price}</span>
            </div>
          </div>

          <div class="d-flex gap-2">
            <a href="/mybookings" class="btn btn-success w-50 text-white">
              My Bookings
            </a>
            <a href="/bookings/${newBooking._id}/download" class="btn btn-outline-secondary w-50">
              Download Ticket
            </a>
          </div>

          <p style="margin-top:1.25rem; font-size:13px; color:#9ca3af;">
            <a href="/listings" style="color:#6b7280; text-decoration:none;">
              &larr; Back to listings
            </a>
          </p>
        </div>
      </body>
      </html>
    `);

  } catch (err) {
    console.log(err);
    return res.status(500).send("Error saving booking ❌");
  }
});

/* =========================
   DOWNLOAD INVOICE PDF
========================= */
router.get("/bookings/:id/download", async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).send("Booking not found ❌");
    }

    const doc = new PDFDocument({ size: "A4", margin: 30 });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=ticket_${booking._id}.pdf`
    );

    doc.pipe(res);

    const qrImage = await QRCode.toDataURL(
      `Booking: ${booking._id} | ₹${booking.price}`
    );

    /* HEADER */
    doc.fontSize(22).fillColor("#0d6efd").text("WanderLust ✈️", 30, 30);
    doc.fontSize(10).fillColor("gray").text("Boarding Pass / E-Ticket", 30, 55);

    /* MAIN BOX */
    doc.roundedRect(30, 80, 530, 200, 15).fillAndStroke("#ffffff", "#0d6efd");
    doc.fillColor("black");

    /* DETAILS */
    doc.fontSize(16).text(booking.title, 50, 100);
    doc.fontSize(12).text("Passenger:", 50, 130);
    doc.text("Guest User", 140, 130);
    doc.text("Booking ID:", 50, 150);
    doc.text(booking._id.toString().slice(-8), 140, 150);
    doc.text("Date:", 50, 170);
    doc.text(new Date(booking.createdAt).toLocaleDateString(), 140, 170);

    /* ROUTE */
    doc.fontSize(28).fillColor("#0d6efd").text("DEL", 300, 110);
    doc.fontSize(18).fillColor("gray").text("→", 355, 115);
    doc.fontSize(28).fillColor("#0d6efd").text("BOM", 380, 110);
    doc.fontSize(10).fillColor("gray").text("Departure → Arrival", 300, 150);

    /* PRICE */
    doc.fontSize(14).fillColor("black").text(`₹ ${booking.price}`, 300, 180);
    doc
      .fontSize(10)
      .fillColor("white")
      .rect(450, 180, 70, 20)
      .fill("#28a745")
      .fillColor("white")
      .text("PAID", 465, 185);

    /* DASH LINE */
    doc.dash(3, { space: 3 }).moveTo(30, 300).lineTo(560, 300).stroke();
    doc.undash();

    /* QR */
    doc.image(qrImage, 50, 320, { width: 100 });
    doc.fontSize(10).fillColor("black").text("Scan for booking details", 50, 430);
    doc.text(`Flight Type: ${booking.type}`, 200, 330);
    doc.text(`Issued: ${new Date().toLocaleString()}`, 200, 350);

    /* FOOTER */
    doc
      .fontSize(10)
      .fillColor("gray")
      .text(
        "Thank you for choosing WanderLust ✈️ | Have a safe journey!",
        30,
        750,
        { align: "center" }
      );

    doc.end();

  } catch (err) {
    console.log(err);
    return res.status(500).send("Error generating Ticket ❌");
  }
});

/* =========================
   MY BOOKINGS PAGE
========================= */
router.get("/mybookings", isLoggedIn, wrapAsync(async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id });
  return res.render("bookings/mybookings", { bookings });
}));

module.exports = router;