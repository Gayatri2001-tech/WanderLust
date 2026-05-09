const express = require("express");
const router = express.Router();
const axios = require("axios");

router.get("/flights", async (req, res) => {
  try {
    const { from, to, date } = req.query;

    const response = await axios.get(
      "http://api.aviationstack.com/v1/flights?access_key=112ae9e0933cd69bf3925335bc212594"
    );

    console.log("QUERY:", req.query);
    console.log("TOTAL API FLIGHTS:", response.data.data.length);

    let flights = response.data.data || [];

    // ✅ FILTER FIRST
    if (from) {
      flights = flights.filter(f =>
        (f.departure.iata || "").toLowerCase() === from.toLowerCase()
      );
    }

    if (to) {
      flights = flights.filter(f =>
        (f.arrival.iata || "").toLowerCase() === to.toLowerCase()
      );
    }

    if (date) {
      flights = flights.filter(f =>
        f.flight_date && f.flight_date.includes(date)
      );
    }

    // ✅ SLICE LAST (VERY IMPORTANT)
    flights = flights.slice(0, 20);

    console.log("FILTERED FLIGHTS:", flights.length);

    return res.render("flights", { flights });

  } catch (err) {
    console.log(err);
    res.send("Flight API Error ❌");
  }
});

console.log("Flights route loaded ✅");
module.exports = router;