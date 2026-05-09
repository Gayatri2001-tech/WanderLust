require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/user");

mongoose.connect(process.env.MONGO_URL).then(async () => {
  const users = await User.find({});
  console.log("All users:");
  users.forEach(u => console.log(" -", u.username, u.email));

  // Change "YourUsername" to your actual username
  const target = await User.findOneAndUpdate(
    { username: "gayatrinalawade" },
    { isAdmin: true },
    { new: true }
  );

  if (target) {
    console.log("✅ Admin granted to:", target.username);
  } else {
    console.log("❌ User not found. Check username above and update the script.");
  }

  mongoose.connection.close();
});