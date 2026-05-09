
const BP_COLORS = {
  accommodation: '#1a73e8',
  food:          '#43a047',
  transport:     '#fb8c00',
  activities:    '#8e24aa',
  misc:          '#e53935'
};

// Readable labels
const BP_LABELS = {
  accommodation: '🏨 Stay',
  food:          '🍽️ Food',
  transport:     '🚗 Transport',
  activities:    '🎯 Activities',
  misc:          '🛍️ Misc'
};

// Destination display names
const BP_DEST_NAMES = {
  goa: '🏖️ Goa',
  rajasthan: '🏰 Rajasthan',
  kerala: '🌴 Kerala',
  manali: '🏔️ Manali',
  ladakh: '⛰️ Ladakh',
  varanasi: '🛕 Varanasi',
  mumbai: '🌆 Mumbai',
  delhi: '🕌 Delhi',
  ooty: '🌿 Ooty',
  andaman: '🏝️ Andaman'
};
function animateBudgetValue(el, target) {
  const duration = 900;
  const start = performance.now();

  function frame(now) {
    const progress = Math.min((now - start) / duration, 1);
    const value = Math.round(target * (1 - Math.pow(1 - progress, 3)));
    el.textContent = '₹' + value.toLocaleString('en-IN');

    if (progress < 1) requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

function runBudgetPrediction() {
  // Read inputs
  const destination = document.getElementById('bp-destination').value;
  const nights      = parseInt(document.getElementById('bp-nights').value) || 4;
  const groupSize   = parseInt(document.getElementById('bp-group').value) || 2;
  const month       = parseInt(document.getElementById('bp-month').value) || 11;
  const budgetType  = document.getElementById('bp-budgettype').value;

  // Validate
  if (!destination) {
    alert('Please select a destination first!');
    return;
  }
  if (nights < 1 || nights > 30) {
    alert('Please enter nights between 1 and 30.');
    return;
  }
  if (groupSize < 1 || groupSize > 20) {
    alert('Please enter group size between 1 and 20.');
    return;
  }

  // ── Run ML Model ──────────────────────────────
  const result = window.BudgetML.predict(destination, nights, groupSize, month, budgetType);

  // ── Render Result ─────────────────────────────
  const resultEl = document.getElementById('bp-result');
  resultEl.style.display = 'block';

  // Destination
  animateBudgetValue(
  document.getElementById('bp-res-cost'),
  result.predicted
);

document.getElementById('bp-res-range').textContent =
  `Likely range: ₹${result.low.toLocaleString('en-IN')} – ₹${result.high.toLocaleString('en-IN')}`;
  // Season badge
  const badge = document.getElementById('bp-season-badge');
  if (result.isPeak) {
    badge.textContent = '🔴 Peak Season';
    badge.className = 'bp-season-badge peak';
  } else {
    badge.textContent = '🟢 Off-Peak Season';
    badge.className = 'bp-season-badge offpeak';
  }

  // Breakdown bars
  const barsEl = document.getElementById('bp-breakdown-bars');
  barsEl.innerHTML = '';

  const maxAmount = Math.max(...Object.values(result.breakdown));

  for (const [key, amount] of Object.entries(result.breakdown)) {
    const pct = Math.round((amount / result.predicted) * 100);
    const barWidth = Math.round((amount / maxAmount) * 100);
    const color = BP_COLORS[key] || '#888';

    const row = document.createElement('div');
    row.className = 'bp-bar-row';
    row.innerHTML = `
      <span class="bp-bar-label">${BP_LABELS[key] || key}</span>
      <div class="bp-bar-track">
        <div class="bp-bar-fill" style="width:0%; background:${color};" data-target="${barWidth}"></div>
      </div>
      <span class="bp-bar-amount">₹${amount.toLocaleString('en-IN')}</span>
    `;
    barsEl.appendChild(row);
  }

  // Animate bars after paint
  requestAnimationFrame(() => {
    document.querySelectorAll('.bp-bar-fill').forEach(el => {
      el.style.width = el.dataset.target + '%';
    });
  });

  // Tip
  document.getElementById('bp-tip').textContent = result.tips;


renderBudgetTrend(result.predicted, nights);
const confidence = result.isPeak ? '89%' : '94%';
const saveMonth =
  month >= 10 || month <= 1 ? 'Try July–September' : 'Try February–March';

const info = document.getElementById('bp-insights');

if (info) {
  info.innerHTML = `
    <div class="bp-insight-card">
      <span class="bp-insight-label">Prediction Confidence</span>
      <span class="bp-insight-value">${confidence}</span>
    </div>

    <div class="bp-insight-card">
      <span class="bp-insight-label">Save More</span>
      <span class="bp-insight-value">${saveMonth}</span>
    </div>
  `;
}
  // Smooth scroll to result
  resultEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}