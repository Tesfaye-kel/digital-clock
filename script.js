/* ================================================
   NEON DIGITAL CLOCK - JAVASCRIPT
   ================================================ */

// DOM Elements
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const ampmEl = document.getElementById('ampm');
const dayNameEl = document.getElementById('dayName');
const monthEl = document.getElementById('month');
const dateEl = document.getElementById('date');
const yearEl = document.getElementById('year');
const timezoneEl = document.getElementById('timezone');
const weekNumberEl = document.getElementById('weekNumber');
const dayOfYearEl = document.getElementById('dayOfYear');
const toggleFormatBtn = document.getElementById('toggleFormat');
const particlesContainer = document.getElementById('particles');

// State
let is24HourFormat = false;
let previousSeconds = -1;

// Day names
const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

// Month names
const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

// Initialize clock
function initClock() {
    updateClock();
    setInterval(updateClock, 1000);
    createParticles();
    setupEventListeners();
}

// Update clock display
function updateClock() {
    const now = new Date();
    
    // Get time components
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    
    // Convert to 12-hour format if needed
    let displayHours = hours;
    if (!is24HourFormat) {
        displayHours = hours % 12;
        displayHours = displayHours ? displayHours : 12;
    }
    
    // Add leading zeros
    const hoursStr = String(displayHours).padStart(2, '0');
    const minutesStr = String(minutes).padStart(2, '0');
    const secondsStr = String(seconds).padStart(2, '0');
    
    // Update time display with animation
    updateWithAnimation(hoursEl, hoursStr);
    updateWithAnimation(minutesEl, minutesStr);
    updateWithAnimation(secondsEl, secondsStr);
    
    // Update AM/PM
    ampmEl.textContent = ampm;
    
    // Update date
    const dayIndex = now.getDay();
    const monthIndex = now.getMonth();
    
    dayNameEl.textContent = dayNames[dayIndex];
    monthEl.textContent = monthNames[monthIndex];
    dateEl.textContent = now.getDate();
    yearEl.textContent = now.getFullYear();
    
    // Update timezone
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    timezoneEl.textContent = timezone.split('/').pop().replace('_', ' ');
    
    // Update week number
    const weekNumber = getWeekNumber(now);
    weekNumberEl.textContent = `Week ${weekNumber}`;
    
    // Update day of year
    const dayOfYear = getDayOfYear(now);
    dayOfYearEl.textContent = `Day ${dayOfYear}`;
}

// Update element with animation
function updateWithAnimation(element, newValue) {
    if (element.textContent !== newValue) {
        element.classList.add('changing');
        setTimeout(() => {
            element.textContent = newValue;
            element.classList.remove('changing');
        }, 150);
    }
}

// Get week number
function getWeekNumber(date) {
    const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
    const pastDaysOfYear = (date - firstDayOfYear) / 86400000;
    return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
}

// Get day of year
function getDayOfYear(date) {
    const start = new Date(date.getFullYear(), 0, 0);
    const diff = date - start;
    const oneDay = 86400000;
    return Math.floor(diff / oneDay);
}

// Create particles
function createParticles() {
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random position
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        // Random animation delay
        particle.style.animationDelay = Math.random() * 3 + 's';
        
        // Random size
        const size = Math.random() * 4 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        // Random color
        const colors = ['#00f3ff', '#ff00ff', '#ffff00', '#00ff00', '#ff0066'];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        particlesContainer.appendChild(particle);
    }
}

// Setup event listeners
function setupEventListeners() {
    toggleFormatBtn.addEventListener('click', () => {
        is24HourFormat = !is24HourFormat;
        
        // Toggle button styling
        toggleFormatBtn.classList.toggle('format-24');
        
        const toggleTexts = toggleFormatBtn.querySelectorAll('.toggle-text');
        toggleTexts[0].classList.toggle('active');
        toggleTexts[1].classList.toggle('active');
        
        // Update clock immediately
        updateClock();
    });
    
    // Add keyboard shortcut (press 'T' to toggle format)
    document.addEventListener('keydown', (e) => {
        if (e.key === 't' || e.key === 'T') {
            toggleFormatBtn.click();
        }
    });
}

// Start the clock
document.addEventListener('DOMContentLoaded', initClock);
