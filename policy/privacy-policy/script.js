
// Theme Toggle
const themeBtn = document.getElementById('themeBtn');
const html = document.documentElement;

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', savedTheme);

// Update button position based on current theme
updateThemeToggle();

themeBtn.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';

    // Add transition class to body for smooth color changes
    document.body.classList.add('theme-transition');

    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);

    updateThemeToggle();

    // Remove transition class after animation completes
    setTimeout(() => {
        document.body.classList.remove('theme-transition');
    }, 500);
});

function updateThemeToggle() {
    const currentTheme = html.getAttribute('data-theme');
    if (currentTheme === 'dark') {
        themeBtn.style.backgroundColor = 'var(--primary-dark)';
    } else {
        themeBtn.style.backgroundColor = 'var(--primary)';
    }
}

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');
const navOverlay = document.getElementById('navOverlay');

mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    navOverlay.classList.toggle('active');
    mobileMenuBtn.classList.toggle('active');

    // Change icon
    if (navLinks.classList.contains('active')) {
        mobileMenuBtn.innerHTML = '<i class="fas fa-times"></i>';
    } else {
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    }
});

// Close menu when clicking overlay or links
navOverlay.addEventListener('click', () => {
    navLinks.classList.remove('active');
    navOverlay.classList.remove('active');
    mobileMenuBtn.classList.remove('active');
    mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        navOverlay.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        // Only prevent default if it's an anchor link
        if (this.getAttribute('href').startsWith('#')) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }

            // Close mobile menu if open
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                navOverlay.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            }
        }
    });
});

// Back to Top Button
document.addEventListener('DOMContentLoaded', function () {
    const backToTop = document.getElementById('backToTop');

    // Show/hide button on scroll
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('active');
        } else {
            backToTop.classList.remove('active');
        }
    });

    // Smooth scroll to top when clicked
    backToTop.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});

// Status Indicator Animation
const statusIndicator = document.querySelector('.status-indicator');

window.addEventListener('load', () => {
    statusIndicator.classList.add('active');
    setTimeout(() => {
        statusIndicator.classList.remove('active');
    }, 1000);
});

// Color Picker Functionality
const colorPickerBtn = document.getElementById('colorPickerBtn');
const colorPickerPanel = document.getElementById('colorPickerPanel');
const colorOptions = document.querySelectorAll('.color-option');
const customColorInput = document.getElementById('customColor');

// Toggle color picker panel
if (colorPickerBtn && colorPickerPanel) {
    colorPickerBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        colorPickerPanel.classList.toggle('active');
    });

    // Close color picker when clicking outside
    document.addEventListener('click', (e) => {
        if (!colorPickerPanel.contains(e.target)) {
            colorPickerPanel.classList.remove('active');
        }
    });

    // Set theme color from predefined options
    colorOptions.forEach(option => {
        option.addEventListener('click', () => {
            const color = option.getAttribute('data-color');
            setThemeColor(color);

            // Update custom color input to match
            customColorInput.value = color;

            // Remove active class from all options
            colorOptions.forEach(opt => opt.classList.remove('active'));
            // Add active class to selected option
            option.classList.add('active');
        });
    });

    // Set theme color from custom color input
    customColorInput.addEventListener('input', () => {
        const color = customColorInput.value;
        setThemeColor(color);

        // Remove active class from all predefined options
        colorOptions.forEach(opt => opt.classList.remove('active'));
    });

    // Function to set theme color
    function setThemeColor(color) {
        // Calculate darker and lighter variants
        const darkerColor = shadeColor(color, -20);
        const lighterColor = shadeColor(color, 20);

        // Set CSS variables
        document.documentElement.style.setProperty('--primary', color);
        document.documentElement.style.setProperty('--primary-dark', darkerColor);
        document.documentElement.style.setProperty('--primary-light', lighterColor);

        // Save to localStorage
        localStorage.setItem('primaryColor', color);
        localStorage.setItem('primaryDarkColor', darkerColor);
        localStorage.setItem('primaryLightColor', lighterColor);

        // Update theme toggle button color
        updateThemeToggle();
    }

    // Helper function to shade colors
    function shadeColor(color, percent) {
        let R = parseInt(color.substring(1, 3), 16);
        let G = parseInt(color.substring(3, 5), 16);
        let B = parseInt(color.substring(5, 7), 16);

        R = parseInt(R * (100 + percent) / 100);
        G = parseInt(G * (100 + percent) / 100);
        B = parseInt(B * (100 + percent) / 100);

        R = (R < 255) ? R : 255;
        G = (G < 255) ? G : 255;
        B = (B < 255) ? B : 255;

        R = Math.round(R);
        G = Math.round(G);
        B = Math.round(B);

        const RR = ((R.toString(16).length == 1) ? "0" + R.toString(16) : R.toString(16));
        const GG = ((G.toString(16).length == 1) ? "0" + G.toString(16) : G.toString(16));
        const BB = ((B.toString(16).length == 1) ? "0" + B.toString(16) : B.toString(16));

        return "#" + RR + GG + BB;
    }

    // Load saved color theme if exists
    const savedPrimaryColor = localStorage.getItem('primaryColor');
    if (savedPrimaryColor) {
        document.documentElement.style.setProperty('--primary', savedPrimaryColor);
        document.documentElement.style.setProperty('--primary-dark', localStorage.getItem('primaryDarkColor'));
        document.documentElement.style.setProperty('--primary-light', localStorage.getItem('primaryLightColor'));

        // Update custom color input
        customColorInput.value = savedPrimaryColor;

        // Mark active color option if it matches
        colorOptions.forEach(option => {
            if (option.getAttribute('data-color') === savedPrimaryColor) {
                option.classList.add('active');
            }
        });
    }
}

// Add active class to current page in navigation
document.addEventListener('DOMContentLoaded', function () {
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-links a, .footer-links a');

    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});

// Scroll animation for fade-in elements
document.addEventListener('DOMContentLoaded', function () {
    const fadeElements = document.querySelectorAll('.fade-in');

    function checkFade() {
        fadeElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;

            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('visible');
            }
        });
    }

    // Check on load and scroll
    window.addEventListener('scroll', checkFade);
    checkFade(); // Initial check
});
