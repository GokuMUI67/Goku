// Placeholder Image Handler for Goku Encyclopedia
// Handles the data-placeholder attribute for image replacement

document.addEventListener('DOMContentLoaded', function() {
  // Find all elements with data-placeholder attribute
  const placeholders = document.querySelectorAll('[data-placeholder]');
  
  placeholders.forEach(function(element) {
    const placeholderUrl = element.getAttribute('data-placeholder');
    
    if (placeholderUrl) {
      // Create a placeholder SVG or solid color for now
      // Actual images would be loaded when available
      const placeholderSvg = createPlaceholderSVG(placeholderUrl);
      
      // Set background image or display placeholder
      if (element.tagName === 'DIV' || element.tagName === 'IMG') {
        element.style.backgroundImage = `url('${placeholderSvg}')`;
        element.style.backgroundSize = 'cover';
        element.style.backgroundPosition = 'center';
      }
      
      // Add placeholder class for styling
      element.classList.add('js-placeholder');
    }
  });
});

function createPlaceholderSVG(description) {
  // Generate a simple SVG placeholder
  const width = 400;
  const height = 225;
  const color1 = '#1a1a2e';
  const color2 = '#ff6b00';
  const textColor = '#ffffff';
  
  const svg = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <defs>
        <linearGradient id="placeholderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${color1}"/>
          <stop offset="100%" stop-color="${color2}"/>
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#placeholderGrad)"/>
      <rect x="20" y="20" width="${width - 40}" height="${height - 40}" fill="none" stroke="${color1}" stroke-width="2" rx="8"/>
      <text x="${width/2}" y="${height/2 + 6}" font-family="Rajdhani, system-ui, sans-serif" font-size="16" fill="${textColor}" text-anchor="middle" font-weight="500">Image coming soon</text>
    </svg>
  `)}`;
  
  return svg;
}

// Function to swap placeholder with actual image when available
function swapPlaceholder(element, imageSrc) {
  const placeholder = element.querySelector('.placeholder') || element;
  
  if (imageSrc) {
    placeholder.style.backgroundImage = `url('${imageSrc}')`;
    placeholder.classList.add('has-image');
  } else {
    // Keep showing placeholder
    placeholder.style.backgroundImage = `url('${createPlaceholderSVG()}')`;
    placeholder.classList.remove('has-image');
  }
}

// Load actual images when they become available
function loadImage(url, callback) {
  const img = new Image();
  img.onload = function() { callback(true); };
  img.onerror = function() { callback(false); };
  img.src = url;
}

// Export for modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { createPlaceholderSVG, swapPlaceholder, loadImage };
}