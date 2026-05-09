/* ============================================
   WanderLust Travel Planner — routes/planner.js
   Add to app.js:
     const plannerRouter = require('./routes/planner');
     app.use('/planner', plannerRouter);
   ============================================ */

const express = require('express');
const router = express.Router();

// GET /planner
router.get('/', (req, res) => {
  res.render('planner', { title: 'Travel Planner — WanderLust' });
});

module.exports = router;