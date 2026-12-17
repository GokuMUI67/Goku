// Power Scaling Calculator for Goku Encyclopedia
// Handles form comparisons and power level calculations

// Base power level (3,000,000)
const BASE_POWER_LEVEL = 3000000;

// Parse multiplier string (e.g., "50×", "~3,000,000×", "2×")
function parseMultiplier(multiplierStr) {
  // Remove the × symbol and any ~
  let num = multiplierStr.replace('×', '').replace('~', '').replace(/,/g, '');
  return parseFloat(num);
}

// Calculate power level from multiplier
function calculatePowerLevel(multiplier) {
  const multiplierValue = parseMultiplier(multiplier);
  return BASE_POWER_LEVEL * multiplierValue;
}

// Format large numbers (e.g., 3000000 -> "3,000,000")
function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Format power levels with appropriate suffixes (K, M, B, T, etc.)
function formatPowerLevel(power) {
  if (power >= 1e12) return (power / 1e12).toFixed(1) + "T";
  if (power >= 1e9) return (power / 1e9).toFixed(1) + "B";
  if (power >= 1e6) return (power / 1e6).toFixed(1) + "M";
  if (power >= 1e3) return (power / 1e3).toFixed(1) + "K";
  return formatNumber(power);
}

// Compare two forms
function compareForms(form1, form2) {
  const power1 = calculatePowerLevel(form1.multiplier);
  const power2 = calculatePowerLevel(form2.multiplier);
  const ratio = power1 / power2;
  
  return {
    form1: form1.name,
    form2: form2.name,
    power1: power1,
    power2: power2,
    ratio: ratio,
    isStronger: power1 > power2 ? form1.name : form2.name
  };
}

// Initialize calculator UI
function initCalculator() {
  const formSelects = document.querySelectorAll('.form-selector');
  const resultDiv = document.querySelector('.comparison-result');
  
  if (formSelects.length >= 2 && resultDiv) {
    formSelects.forEach(select => {
      select.addEventListener('change', updateComparison);
    });
    updateComparison();
  }
}

function updateComparison() {
  const select1 = document.querySelector('.form-selector:first-child');
  const select2 = document.querySelector('.form-selector:nth-child(2)');
  const resultDiv = document.querySelector('.comparison-result');
  
  if (!select1 || !select2 || !resultDiv) return;
  
  const form1Id = select1.value;
  const form2Id = select2.value;
  
  // Get form data (this would come from goku-data.json)
  const forms = [
    { id: 'super-saiyan', name: 'Super Saiyan', multiplier: '50×' },
    { id: 'super-saiyan-2', name: 'Super Saiyan 2', multiplier: '100×' },
    { id: 'super-saiyan-3', name: 'Super Saiyan 3', multiplier: '400×' },
    { id: 'super-saiyan-god', name: 'Super Saiyan God', multiplier: '~60,000×' },
    { id: 'super-saiyan-blue', name: 'Super Saiyan Blue', multiplier: '~3,000,000×' },
    { id: 'ssb-kaioken-x20', name: 'SSB Kaio-ken x20', multiplier: '~60,000,000×' },
    { id: 'mastered-ultra-instinct', name: 'Mastered Ultra Instinct', multiplier: '~45,000,000,000×' }
  ];
  
  const form1 = forms.find(f => f.id === form1Id);
  const form2 = forms.find(f => f.id === form2Id);
  
  if (form1 && form2) {
    const comparison = compareForms(form1, form2);
    renderComparisonResult(resultDiv, comparison);
  }
}

function renderComparisonResult(container, data) {
  container.innerHTML = `
    <div class="comparison-grid">
      <div class="comparison-item">
        <h4>${data.form1}</h4>
        <p class="power-level">Base: ${formatNumber(BASE_POWER_LEVEL)} × ${data.power1 / BASE_POWER_LEVEL} = <strong>${formatPowerLevel(data.power1)}</strong></p>
      </div>
      <div class="comparison-item">
        <h4>${data.form2}</h4>
        <p class="power-level">Base: ${formatNumber(BASE_POWER_LEVEL)} × ${data.power2 / BASE_POWER_LEVEL} = <strong>${formatPowerLevel(data.power2)}</strong></p>
      </div>
      <div class="comparison-result-box">
        <p class="winner">${data.isStronger} is stronger by ${data.ratio.toFixed(1)}×</p>
      </div>
    </div>
  `;
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', function() {
  initCalculator();
});

// Export for modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { 
    BASE_POWER_LEVEL, 
    parseMultiplier, 
    calculatePowerLevel, 
    formatPowerLevel, 
    compareForms 
  };
}