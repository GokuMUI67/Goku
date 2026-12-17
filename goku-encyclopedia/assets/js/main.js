// Main JavaScript file for Goku Encyclopedia
// Handles theme toggle and page data loading

// Theme Toggle Functionality
const themeToggle = document.querySelector('.theme-toggle');
const sunIcon = document.querySelector('.sun-icon');
const moonIcon = document.querySelector('.moon-icon');

function setTheme(theme) {
  document.body.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  updateToggleIcons(theme);
}

function updateToggleIcons(theme) {
  if (theme === 'dark') {
    sunIcon.classList.remove('active');
    moonIcon.classList.add('active');
  } else {
    sunIcon.classList.add('active');
    moonIcon.classList.remove('active');
  }
}

function toggleTheme() {
  const currentTheme = document.body.getAttribute('data-theme') || 'light';
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  setTheme(newTheme);
}

// Initialize theme
document.addEventListener('DOMContentLoaded', function() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  setTheme(savedTheme);
  
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }
});

// Page Data Loading
function loadPageData(pagePath) {
  const pageName = pagePath.split('/').pop().replace('.html', '');
  const dataPath = 'data/goku-data.json';
  
  fetch(dataPath)
    .then(response => response.json())
    .then(data => {
      switch(pageName) {
        case 'transformations':
          renderTransformations(data.transformations.forms);
          break;
        case 'power-scaling':
          renderPowerScaling(data.powerScaling.forms);
          break;
        case 'battles':
          renderBattles(data.battles.arcs);
          break;
        case 'gallery':
          renderGallery(data.gallery.categories);
          break;
        default:
          break;
      }
    })
    .catch(error => console.error('Error loading page data:', error));
}

function renderTransformations(forms) {
  // Data is already rendered in HTML, this serves as a backup
  console.log('Rendering transformations:', forms);
}

function renderPowerScaling(forms) {
  // Data is already rendered in HTML, this serves as a backup
  console.log('Rendering power scaling:', forms);
}

function renderBattles(arcs) {
  // Data is already rendered in HTML, this serves as a backup
  console.log('Rendering battles:', arcs);
}

function renderGallery(categories) {
  // Data is already rendered in HTML, this serves as a backup
  console.log('Rendering gallery:', categories);
}

// Export for modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { setTheme, toggleTheme, loadPageData };
}