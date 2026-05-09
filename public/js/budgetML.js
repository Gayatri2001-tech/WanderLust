

(function () {

  // ── Training Data ──────────────────────────────────────────────
  // Each row: [destIndex, nights, groupSize, seasonIndex, budgetType, actualCost]
  // Costs are realistic Indian travel budgets (₹ per person total)
  const TRAINING_DATA = [
    // Goa (dest=1) — various combos
    [1, 3, 2, 1, 0, 9500],   // budget, peak, 2ppl, 3 nights
    [1, 5, 2, 1, 1, 28000],  // mid, peak
    [1, 7, 4, 1, 2, 98000],  // luxury, peak
    [1, 3, 1, 0, 0, 7500],   // budget, off-peak
    [1, 4, 3, 0, 1, 22000],  // mid, off-peak
    [1, 6, 2, 1, 2, 84000],  // luxury, peak

    // Rajasthan (dest=2)
    [2, 5, 2, 1, 0, 10000],
    [2, 7, 2, 1, 1, 35000],
    [2, 5, 4, 0, 2, 80000],
    [2, 3, 1, 0, 0, 6000],
    [2, 6, 3, 1, 1, 30000],
    [2, 8, 2, 1, 2, 128000],

    // Kerala (dest=3)
    [3, 4, 2, 1, 0, 8800],
    [3, 6, 2, 0, 1, 30000],
    [3, 5, 4, 1, 2, 75000],
    [3, 3, 1, 0, 0, 6600],
    [3, 7, 3, 1, 1, 35000],
    [3, 5, 2, 0, 2, 75000],

    // Manali (dest=4)
    [4, 4, 2, 1, 0, 7000],
    [4, 5, 4, 1, 1, 22000],
    [4, 3, 2, 0, 0, 5500],
    [4, 6, 2, 1, 2, 60000],
    [4, 4, 3, 0, 1, 20000],

    // Ladakh (dest=5)
    [5, 6, 2, 1, 0, 14000],
    [5, 8, 4, 1, 1, 48000],
    [5, 5, 2, 0, 2, 72000],
    [5, 6, 3, 1, 0, 21000],
    [5, 7, 2, 1, 1, 42000],

    // Varanasi (dest=6)
    [6, 3, 2, 0, 0, 4500],
    [6, 4, 2, 1, 1, 16000],
    [6, 3, 4, 0, 2, 30000],
    [6, 2, 1, 0, 0, 3000],
    [6, 5, 2, 1, 1, 20000],

    // Mumbai (dest=7)
    [7, 3, 2, 0, 0, 5400],
    [7, 4, 2, 1, 1, 18000],
    [7, 3, 4, 1, 2, 52000],
    [7, 5, 2, 0, 0, 9000],
    [7, 4, 3, 1, 1, 22500],

    // Delhi (dest=8)
    [8, 3, 2, 0, 0, 4200],
    [8, 5, 2, 1, 1, 20000],
    [8, 4, 4, 0, 2, 48000],
    [8, 3, 1, 0, 0, 3200],
    [8, 5, 3, 1, 1, 22000],

    // Ooty (dest=9)
    [9, 3, 2, 0, 0, 5000],
    [9, 4, 2, 1, 1, 14000],
    [9, 3, 4, 0, 2, 36000],

    // Andaman (dest=10)
    [10, 5, 2, 1, 0, 20000],
    [10, 7, 2, 1, 1, 48000],
    [10, 5, 4, 1, 2, 100000],
    [10, 4, 2, 0, 0, 15000],
    [10, 6, 3, 1, 1, 45000],
  ];

  // ── Destination encoding map ───────────────────────────────────
  const DEST_INDEX = {
    goa: 1, rajasthan: 2, kerala: 3, manali: 4, ladakh: 5,
    varanasi: 6, mumbai: 7, delhi: 8, ooty: 9, andaman: 10
  };

  // Season encoding: peak months (Oct-Mar) = 1, off-peak = 0
  const PEAK_MONTHS = [10, 11, 12, 1, 2, 3]; // Oct–Mar

  // ── Linear Regression (Gradient Descent) ──────────────────────
  class LinearRegression {
    constructor(learningRate = 0.0000001, iterations = 10000) {
      this.lr = learningRate;
      this.iterations = iterations;
      this.weights = null; // [w0, w1, w2, w3, w4, w5]
    }

    // Normalize features to [0,1] for stability
    _normalize(data) {
      const n = data[0].length;
      this.mins = Array(n).fill(Infinity);
      this.maxs = Array(n).fill(-Infinity);
      data.forEach(row => row.forEach((v, i) => {
        if (v < this.mins[i]) this.mins[i] = v;
        if (v > this.maxs[i]) this.maxs[i] = v;
      }));
      return data.map(row => row.map((v, i) =>
        this.maxs[i] === this.mins[i] ? 0 : (v - this.mins[i]) / (this.maxs[i] - this.mins[i])
      ));
    }

    _normalizeRow(row) {
      return row.map((v, i) =>
        this.maxs[i] === this.mins[i] ? 0 : (v - this.mins[i]) / (this.maxs[i] - this.mins[i])
      );
    }

    _predict(x, w) {
      return w[0] + x.reduce((sum, xi, i) => sum + xi * w[i + 1], 0);
    }

    train(data) {
      // Extract features and labels
      const X = data.map(r => r.slice(0, 5));
      const Y = data.map(r => r[5]);

      // Normalize features
      const Xn = this._normalize(X);

      // Normalize labels too
      this.yMin = Math.min(...Y);
      this.yMax = Math.max(...Y);
      const Yn = Y.map(y => (y - this.yMin) / (this.yMax - this.yMin));

      const m = Xn.length;
      // Init weights to small random values
      this.weights = [0, 0, 0, 0, 0, 0];

      for (let iter = 0; iter < this.iterations; iter++) {
        const grads = Array(6).fill(0);
        let totalError = 0;

        for (let i = 0; i < m; i++) {
          const pred = this._predict(Xn[i], this.weights);
          const err = pred - Yn[i];
          totalError += err * err;
          grads[0] += err;
          Xn[i].forEach((xi, j) => { grads[j + 1] += err * xi; });
        }

        // Update weights
        this.weights = this.weights.map((w, j) => w - (this.lr / m) * grads[j]);
      }
      return this;
    }

    predict(features) {
      const xn = this._normalizeRow(features);
      const yn = this._predict(xn, this.weights);
      // Denormalize output
      return yn * (this.yMax - this.yMin) + this.yMin;
    }
  }

  // ── Train the model on page load ──────────────────────────────
  const model = new LinearRegression(0.000001, 20000);
  model.train(TRAINING_DATA);

  // ── Public API ────────────────────────────────────────────────
  window.BudgetML = {
    /**
     * Predict total trip cost per person
     * @param {string} destination - e.g. "goa"
     * @param {number} nights      - number of nights
     * @param {number} groupSize   - number of people
     * @param {number} month       - travel month (1–12)
     * @param {string} budgetType  - "budget" | "mid" | "luxury"
     * @returns {object} { predicted, breakdown, confidence, range }
     */
    predict(destination, nights, groupSize, month, budgetType) {
      const destIdx = DEST_INDEX[destination.toLowerCase()] || 5;
      const seasonIdx = PEAK_MONTHS.includes(parseInt(month)) ? 1 : 0;
      const budgetIdx = { budget: 0, mid: 1, luxury: 2 }[budgetType] || 1;

      const features = [destIdx, nights, groupSize, seasonIdx, budgetIdx];
      const raw = model.predict(features);
      const predicted = Math.max(1000, Math.round(raw / 100) * 100);

      // Confidence band ±12%
      const low = Math.round(predicted * 0.88 / 100) * 100;
      const high = Math.round(predicted * 1.12 / 100) * 100;

      // Breakdown percentages by budget type
      const breakdowns = {
        budget: { accommodation: 35, food: 25, transport: 20, activities: 15, misc: 5 },
        mid:    { accommodation: 40, food: 22, transport: 18, activities: 15, misc: 5 },
        luxury: { accommodation: 50, food: 18, transport: 15, activities: 12, misc: 5 },
      };
      const pct = breakdowns[budgetType] || breakdowns.mid;
      const breakdown = {};
      for (const [k, v] of Object.entries(pct)) {
        breakdown[k] = Math.round((predicted * v) / 100 / 100) * 100;
      }

      // Saving tip
      const tips = seasonIdx === 1
        ? "📅 You're travelling in peak season — consider shifting dates by 4–6 weeks to save 20–30%."
        : "✅ Off-peak travel! You're already saving 20–30% vs peak season.";

      return { predicted, low, high, breakdown, tips, isPeak: seasonIdx === 1 };
    }
  };

})();
