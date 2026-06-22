// DOM Elements
const body = document.body;
const searchToggle = document.getElementById('search-toggle');
const searchForm = document.querySelector('.search-form');
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('i');
const menuToggle = document.getElementById('menu-toggle');
const navbar = document.querySelector('.navbar');
const newTipBtn = document.getElementById('new-tip-btn');
const emailInput = document.getElementById('email');
const newsletterForm = document.querySelector('.newsletter-form');
const categoryButtons = document.querySelectorAll('.btn-category');
const tooltips = document.querySelectorAll('[data-tooltip]');

// Check for saved theme preference or use system preference
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'dark') {
        activateDarkMode();
    } else if (savedTheme === 'light') {
        activateLightMode();
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        // If no saved preference, use system preference
        activateDarkMode();
    }
}

// Apply dark mode
function activateDarkMode() {
    body.classList.add('dark-mode');
    themeIcon.classList.remove('fa-moon');
    themeIcon.classList.add('fa-sun');
    localStorage.setItem('theme', 'dark');
    
    // Add styles for dark mode
    document.documentElement.style.setProperty('--primary', '#81C784');
    document.documentElement.style.setProperty('--primary-light', '#4CAF50');
    document.documentElement.style.setProperty('--primary-dark', '#A5D6A7');
    document.documentElement.style.setProperty('--secondary', '#1e2a30');
    document.documentElement.style.setProperty('--secondary-dark', '#2d3c42');
    document.documentElement.style.setProperty('--text', '#e0e0e0');
    document.documentElement.style.setProperty('--text-light', '#b0b0b0');
    document.documentElement.style.setProperty('--white', '#202124');
    document.documentElement.style.setProperty('--gray', '#a0a0a0');
    document.documentElement.style.setProperty('--gray-light', '#444');
}

// Apply light mode
function activateLightMode() {
    body.classList.remove('dark-mode');
    themeIcon.classList.remove('fa-sun');
    themeIcon.classList.add('fa-moon');
    localStorage.setItem('theme', 'light');
    
    // Reset to default light mode variables
    document.documentElement.style.setProperty('--primary', '#4CAF50');
    document.documentElement.style.setProperty('--primary-light', '#81C784');
    document.documentElement.style.setProperty('--primary-dark', '#388E3C');
    document.documentElement.style.setProperty('--secondary', '#f0f4f8');
    document.documentElement.style.setProperty('--secondary-dark', '#d8e2e8');
    document.documentElement.style.setProperty('--text', '#333');
    document.documentElement.style.setProperty('--text-light', '#666');
    document.documentElement.style.setProperty('--white', '#fff');
    document.documentElement.style.setProperty('--gray', '#666');
    document.documentElement.style.setProperty('--gray-light', '#e0e0e0');
}

// Toggle search form
function toggleSearch() {
    const isExpanded = searchToggle.getAttribute('aria-expanded') === 'true';
    searchToggle.setAttribute('aria-expanded', !isExpanded);
    searchForm.setAttribute('aria-hidden', isExpanded);
    
    if (!isExpanded) {
        // Focus the search box when opened
        setTimeout(() => document.getElementById('search-box').focus(), 100);
    }
}

// Toggle mobile menu
function toggleMenu() {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', !isExpanded);
    
    if (isExpanded) {
        navbar.classList.remove('show');
        menuToggle.querySelector('i').classList.remove('fa-times');
        menuToggle.querySelector('i').classList.add('fa-bars');
    } else {
        navbar.classList.add('show');
        menuToggle.querySelector('i').classList.remove('fa-bars');
        menuToggle.querySelector('i').classList.add('fa-times');
    }
}

// Toggle theme
function toggleTheme() {
    if (body.classList.contains('dark-mode')) {
        activateLightMode();
    } else {
        activateDarkMode();
    }
}

// Daily tip rotation function
function getNewTip() {
    const tips = [
        "Take a 10-minute walk in nature to reset your mind.",
        "Practice box breathing: 4 seconds inhale, 4 seconds hold, 4 seconds exhale, 4 seconds hold.",
        "Try to eat one mindful meal today, focusing only on your food and the experience.",
        "Set a specific time to check email/messages rather than constantly throughout the day.",
        "Write down three things you're grateful for before bed tonight.",
        "Schedule short breaks between study sessions to maintain productivity.",
        "Stay hydrated! Dehydration can affect your mood and energy levels.",
        "Set a screen curfew 1 hour before bedtime to improve sleep quality.",
        "Practice the 20-20-20 rule: Every 20 minutes, look at something 20 feet away for 20 seconds to reduce eye strain.",
        "If you're feeling overwhelmed, try listing tasks in order of priority."
    ];
    
    // Find the daily tip element
    const tipElement = document.querySelector('.daily-tip p');
    if (!tipElement) return;
    
    // Get a random tip from the array
    const randomIndex = Math.floor(Math.random() * tips.length);
    const newTip = tips[randomIndex];
    
    // Apply a fade out animation
    tipElement.style.opacity = 0;
    
    // Change the tip and fade back in
    setTimeout(() => {
        tipElement.textContent = newTip;
        tipElement.style.opacity = 1;
    }, 300);
}

// Newsletter form validation
function validateNewsletterForm(e) {
    if (emailInput) {
        const email = emailInput.value;
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!emailPattern.test(email)) {
            e.preventDefault();
            alert('Please enter a valid email address.');
            emailInput.focus();
            return false;
        }
        
        // If valid, show success message
        e.preventDefault();
        const formElement = e.target;
        formElement.innerHTML = '<p class="success-message">Thank you for subscribing to our wellness tips!</p>';
    }
}

// Smooth scrolling for category buttons
function smoothScroll(e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    
    if (targetElement) {
        window.scrollTo({
            top: targetElement.offsetTop - 100, // Offset for fixed header
            behavior: 'smooth'
        });
        
        // Set focus to the section heading for accessibility
        const sectionHeading = targetElement.querySelector('h2');
        if (sectionHeading) {
            sectionHeading.setAttribute('tabindex', '-1');
            sectionHeading.focus();
        }
    }
}

// Pomodoro timer functionality
function initPomodoroTimer() {
    const startTimerBtn = document.querySelector('a.btn[href="#"]:not(.btn-link)');
    if (startTimerBtn && startTimerBtn.textContent.includes('Start Timer')) {
        startTimerBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Check if timer is already running
            if (this.classList.contains('timer-active')) {
                clearInterval(window.pomodoroInterval);
                this.textContent = 'Start Timer';
                this.classList.remove('timer-active');
                return;
            }
            
            // Set up variables
            let minutes = 25;
            let seconds = 0;
            this.textContent = `${minutes}:${seconds < 10 ? '0' + seconds : seconds}`;
            this.classList.add('timer-active');
            
            // Start the interval
            window.pomodoroInterval = setInterval(() => {
                if (seconds === 0) {
                    if (minutes === 0) {
                        // Timer done
                        clearInterval(window.pomodoroInterval);
                        this.textContent = 'Start Timer';
                        this.classList.remove('timer-active');
                        
                        // Play a sound and notify
                        const audio = new Audio('https://cdnjs.cloudflare.com/ajax/libs/sound-effects/1.0.0/notification.mp3');
                        audio.play();
                        alert('Pomodoro session complete! Take a 5-minute break.');
                        return;
                    }
                    minutes--;
                    seconds = 59;
                } else {
                    seconds--;
                }
                
                this.textContent = `${minutes}:${seconds < 10 ? '0' + seconds : seconds}`;
            }, 1000);
        });
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Initialize theme
    initTheme();
    
    // Search toggle
    if (searchToggle) {
        searchToggle.addEventListener('click', toggleSearch);
    }
    
    // Theme toggle
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Menu toggle for mobile
    if (menuToggle) {
        menuToggle.addEventListener('click', toggleMenu);
    }
    
    // Daily tip button
    if (newTipBtn) {
        newTipBtn.addEventListener('click', getNewTip);
    }
    
    // Newsletter form
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', validateNewsletterForm);
    }
    
    // Smooth scrolling for category buttons
    categoryButtons.forEach(button => {
        button.addEventListener('click', smoothScroll);
    });
    
    // Initialize Pomodoro timer
    initPomodoroTimer();
    
    // Add responsive navigation for mobile
    addResponsiveNavigation();
    
    // Initialize audio player controls
    initAudioPlayers();
});

// Additional helper functions
function addResponsiveNavigation() {
    // Add CSS for responsive navigation
    const style = document.createElement('style');
    style.textContent = `
        @media (max-width: 767px) {
            .navbar {
                display: none;
                width: 100%;
                text-align: center;
                padding: 1rem 0;
            }
            
            .navbar.show {
                display: block;
                animation: fadeIn 0.3s ease-in-out;
            }
            
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
        }
    `;
    document.head.appendChild(style);
}

// Audio player functionality
function initAudioPlayers() {
    const audioPlayers = document.querySelectorAll('.tip-audio');
    
    audioPlayers.forEach(player => {
        // Add styling for custom audio players
        player.style.backgroundColor = 'var(--secondary)';
        player.style.borderRadius = 'var(--border-radius)';
    });
}

// Add keyboard support for interactive elements
document.addEventListener('keydown', function(e) {
    // Escape key to close search
    if (e.key === 'Escape' && searchForm.getAttribute('aria-hidden') === 'false') {
        toggleSearch();
    }
});

// Handle search form submission
const searchFormElement = document.querySelector('.search-form form');
if (searchFormElement) {
    searchFormElement.addEventListener('submit', function(e) {
        e.preventDefault();
        const searchInput = document.getElementById('search-box');
        
        if (searchInput && searchInput.value.trim() !== '') {
            alert(`Search functionality would search for: "${searchInput.value}"`);
            // In a real implementation, this would redirect to search results
            searchInput.value = '';
            toggleSearch();
        }
    });
}

// Add a small easter egg for fun
console.log('%c 🧠 Student Mental Health Support', 'font-size: 20px; font-weight: bold; color: #4CAF50;');
console.log('%c Taking care of your mental health is important!', 'font-size: 14px; color: #388E3C;');