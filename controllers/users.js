const User = require("../models/user.js");

module.exports.renderSignupForm = (req, res) => {
  res.render("users/signup.ejs");
};

module.exports.signup = async (req, res, next) => {
  try {
    console.log("📝 Signup attempt:", req.body);
    let { username, email, password } = req.body;
    let newUser = new User({ email, username });

    const registeredUser = await User.register(newUser, password);
console.log("✅ User registered:", registeredUser);
    req.login(registeredUser, (err) => {
      if (err) return next(err);
console.log("❌ Login error:", err);
      req.flash("success", "Welcome to WanderLust!");
      return res.redirect("/listings");
    });

  } catch (error) {
    console.log("❌ Signup error:", error.message);
    req.flash("error", error.message);
    return res.redirect("/signup");
  }
};

module.exports.renderLoginForm = (req, res) => {
  res.render("users/login.ejs");
};


module.exports.login = (req, res) => {
  console.log("🔐 Login - req.user:", req.user);  // DEBUG
  console.log("🔐 Login - session:", req.session); // DEBUG
  req.flash("success", "Welcome back to WanderLust!");
  const redirectUrl = res.locals.redirectUrl || "/listings";
  res.redirect(redirectUrl);
};

module.exports.logout = (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);

    req.flash("success", "You are logged out!");
    res.redirect("/listings");
  });
};