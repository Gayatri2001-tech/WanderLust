require("dotenv").config();
const mongoose = require("mongoose");
const Train = require("./models/train");

mongoose.connect(process.env.MONGO_URL).then(async () => {
  await Train.deleteMany({});
  await Train.insertMany([
    {
      name: "Mumbai Express",
      from: "Mumbai",
      to: "Pune",
      departureTime: "06:00 AM",
      seats: { SL: 100, AC3: 50, AC2: 30 }
    },
    {
      name: "Kolhapur Express",
      from: "Kolhapur",
      to: "Mumbai",
      departureTime: "08:30 AM",
      seats: { SL: 80, AC3: 40, AC2: 20 }
    },
    {
      name: "Deccan Queen",
      from: "Pune",
      to: "Mumbai",
      departureTime: "07:15 AM",
      seats: { SL: 120, AC3: 60, AC2: 25 }
    }
  ]);
  console.log("✅ Trains seeded!");
  mongoose.connection.close();
});