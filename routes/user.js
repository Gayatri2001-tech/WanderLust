const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middlewares.js");
const userController = require("../controllers/users.js");

/* ======================
   SIGNUP
====================== */
router
  .route("/signup")
  .get(userController.renderSignupForm)
  .post(wrapAsync(userController.signup));

/* ======================
   LOGIN (FIXED FLOW)
====================== */
router
  .route("/login")
  .get(userController.renderLoginForm)
  .post(
    saveRedirectUrl,
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true,
    }),
    userController.login   // ✅ IMPORTANT FIX (no more login here)
  );

/* ======================
   LOGOUT
====================== */
router.get("/logout", userController.logout);

module.exports = router;