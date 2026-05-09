const Listing = require("../models/listing");
const sendEmail = require("../utils/email");

/* =========================
   INDEX
========================= */
module.exports.index = async (req, res) => {
  let allListings = await Listing.find();
  return res.render("./listings/index.ejs", { allListings });
};

/* =========================
   NEW FORM
========================= */
module.exports.renderNewForm = (req, res) => {
  res.render("listings/new.ejs");
};

/* =========================
   SHOW LISTING
========================= */
module.exports.showListing = async (req, res) => {
  let { id } = req.params;

  let listing = await Listing.findById(id)
    .populate({ path: "reviews", populate: { path: "author" } })
    .populate("owner");

  if (!listing) {
    req.flash("error", "Listing does not exist!");
    return res.redirect("/listings");
  }

  res.render("listings/show.ejs", { listing });
};

/* =========================
   CREATE
========================= */
module.exports.createListing = async (req, res) => {
  let url = req.file.path;
  let filename = req.file.filename;

  const newListing = new Listing(req.body.listing);
  newListing.owner = req.user._id;
  newListing.image = { url, filename };

  await newListing.save();

  req.flash("success", "New listing created!");
  res.redirect("/listings");
};

/* =========================
   EDIT FORM
========================= */
module.exports.renderEditForm = async (req, res) => {
  let { id } = req.params;

  let listing = await Listing.findById(id);

  if (!listing) {
    req.flash("error", "Listing not found!");
    return res.redirect("/listings");
  }

  res.render("listings/edit.ejs", { listing });
};

/* =========================
   UPDATE
========================= */
module.exports.updateListing = async (req, res) => {
  let { id } = req.params;

  let listing = await Listing.findByIdAndUpdate(id, {
    ...req.body.listing,
  });

  if (req.file) {
    listing.image = {
      url: req.file.path,
      filename: req.file.filename,
    };
    await listing.save();
  }

  req.flash("success", "Listing updated!");
  res.redirect(`/listings/${id}`);
};

/* =========================
   DELETE
========================= */
module.exports.destroyListing = async (req, res) => {
  let { id } = req.params;

  await Listing.findByIdAndDelete(id);

  req.flash("success", "Listing deleted!");
  res.redirect("/listings");
};

/* =========================
   FILTER
========================= */
module.exports.filter = async (req, res) => {
  let { id } = req.params;

  let allListings = await Listing.find({ category: { $all: [id] } });

  if (allListings.length !== 0) {
    return res.render("listings/index.ejs", { allListings });
  }

  req.flash("error", "No listings found!");
   return res.redirect("/listings");
};

/* =========================
   SEARCH
========================= */
module.exports.search = async (req, res) => {
  let input = req.query.q;

  let allListings = await Listing.find({
    title: { $regex: input, $options: "i" },
  });

  res.render("listings/index.ejs", { allListings });
};

/* =========================
   RESERVE
========================= */
module.exports.reserveListing = async (req, res) => {
  let { id } = req.params;

  let listing = await Listing.findById(id);

  try {
    await sendEmail(req.user.email, listing);
    req.flash("success", "Booking confirmation email sent!");
  } catch (err) {
    console.log(err);
    req.flash("error", "Email failed to send");
  }

  res.redirect(`/listings/${id}`);
};