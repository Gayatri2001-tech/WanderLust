require("dotenv").config();

const express = require("express");
const app = express();

const mongoose = require("mongoose");
const path = require("path");




const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");

const ExpressError = require("./utils/ExpressError.js");

const session = require("express-session");
const { MongoStore } = require("connect-mongo"); // v3 syntax
const flash = require("connect-flash");

const passport = require("passport");
const LocalStrategy = require("passport-local");

const User = require("./models/user.js");

if (!process.env.MONGO_URL) {
  console.error("❌ MONGO_URL is not set! Check your .env file.");
  process.exit(1);
}


/* =======================
   DB CONNECTION
======================= */
const dbUrl = process.env.MONGO_URL;

mongoose
  .connect(dbUrl)
  .then(() => console.log("connected to DB"))
  .catch((err) => console.log("DB Error:", err));

/* =======================
   REQUEST LOGGER
======================= */
app.use((req, res, next) => {
  console.log("➡️ START:", req.method, req.originalUrl);
  res.on("finish", () => {
    console.log("✔ FINISH:", req.method, req.originalUrl, res.statusCode);
  });
  next();
});

/* =======================
   BASIC SETUP
======================= */
app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

/* =======================
   SESSION STORE
======================= */

const store = MongoStore.create({
  mongoUrl: process.env.MONGO_URL,
  secret: process.env.SECRET || "secretcode",
  touchAfter: 24 * 3600,
  ttl: 7 * 24 * 60 * 60,
});
store.on("connected", () => console.log("✅ Session Store Connected!"));
store.on("error", (err) => console.log("❌ Session Store Error:", err));

store.on("error", (err) => {
  console.log("SESSION STORE ERROR:", err);
});

/* =======================
   SESSION CONFIG
======================= */
app.use(
  session({
    store,
    secret: process.env.SECRET || "secretcode",
    resave: true,           // ✅ CHANGED to true for v3 compatibility
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      maxAge: 7 * 24 * 60 * 60 * 1000,
    },
  })
);

app.use(flash());

/* =======================
   PASSPORT CONFIG
======================= */


passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser((user, done) => {
  done(null, user._id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (err) {
    done(err);
  }
});
app.use(passport.initialize());
app.use(passport.session());

/* =======================
   GLOBAL VARIABLES
======================= */
app.use((req, res, next) => {
    console.log("👤 req.user:", req.user);
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user || null;
  res.locals.navBookings = [];
  next();
});
app.get("/", (req, res) => {
  res.render("home");
});
/* =======================
   ROUTES
======================= */
const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");

const flightRouter = require("./routes/apiRoutes");
const bookingRouter = require("./routes/booking");
const trainRouter = require("./routes/train");
const packageRouter = require("./routes/packageRoutes");
const chatbotRouter = require("./routes/chatbot");
const weatherRouter = require("./routes/weather");
const adminRouter = require("./routes/adminRoutes");
const plannerRouter = require('./routes/planner');


app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewRouter);
app.use("/", userRouter);
app.use("/", flightRouter);
app.use("/", bookingRouter);
app.use("/", trainRouter);
app.use("/", packageRouter);
app.use("/chatbot", chatbotRouter);
app.use("/weather", weatherRouter);
app.use("/", adminRouter);
app.use('/planner', plannerRouter);


/* =======================
   HOME
======================= */

// app.get("/", (req, res) => {
//   res.redirect("/listings");
// });

/* =======================
   ERROR HANDLING
======================= */
app.all("*", (req, res, next) => {
  next(new ExpressError(404, "Page Not Found!"));
});

app.use((err, req, res, next) => {
  let { statusCode = 500, message = "Some Error Occurred!" } = err;
  return res.status(statusCode).render("./listings/error.ejs", { message });
});

/* =======================
   SERVER START
======================= */
const http = require("http");
const socketIo = require("socket.io");

const server = http.createServer(app);
const io = socketIo(server);

// store locked seats in memory (temporary)
let lockedSeats = {};

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // lock seat when user clicks
  socket.on("lock-seat", (data) => {
    const { trainId, seatNo } = data;

    lockedSeats[seatNo] = {
      trainId,
      lockedBy: socket.id,
      time: Date.now()
    };

    io.emit("seat-locked", { seatNo });
  });

  // confirm booking
  socket.on("confirm-seat", (data) => {
    const { seatNo } = data;

    delete lockedSeats[seatNo];

    io.emit("seat-booked", { seatNo });
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

server.listen(8080, () => {
  console.log("🚆 IRCTC-style Train System Running");
});