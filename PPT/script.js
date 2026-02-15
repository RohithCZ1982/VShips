// Slide Navigation System
let currentSlide = 1;
const totalSlides = 15;

// DOM Elements
const slidesContainer = document.getElementById('slidesContainer');
const slides = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const slideCounter = document.getElementById('slideCounter');
const progressBar = document.getElementById('progressBar');

// Initialize
function init() {
    updateSlide();
    updateCounter();
    updateProgress();
}

// Navigate to specific slide
function goToSlide(slideNumber) {
    if (slideNumber < 1 || slideNumber > totalSlides) return;
    
    // Remove active class from current slide
    slides[currentSlide - 1].classList.remove('active');
    
    // Update current slide
    currentSlide = slideNumber;
    
    // Add active class to new slide
    slides[currentSlide - 1].classList.add('active');
    
    // Update UI
    updateCounter();
    updateProgress();
}

// Update slide display
function updateSlide() {
    slides.forEach((slide, index) => {
        if (index === currentSlide - 1) {
            slide.classList.add('active');
        } else {
            slide.classList.remove('active');
        }
    });
}

// Update slide counter
function updateCounter() {
    slideCounter.textContent = `${currentSlide} / ${totalSlides}`;
}

// Update progress bar
function updateProgress() {
    const progress = (currentSlide / totalSlides) * 100;
    progressBar.style.width = `${progress}%`;
}

// Previous slide
function previousSlide() {
    if (currentSlide > 1) {
        goToSlide(currentSlide - 1);
    }
}

// Next slide
function nextSlide() {
    if (currentSlide < totalSlides) {
        goToSlide(currentSlide + 1);
    }
}

// Event Listeners
prevBtn.addEventListener('click', previousSlide);
nextBtn.addEventListener('click', nextSlide);

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        previousSlide();
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
    } else if (e.key === 'Home') {
        goToSlide(1);
    } else if (e.key === 'End') {
        goToSlide(totalSlides);
    }
});

// Touch/Swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

slidesContainer.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

slidesContainer.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swiped left - next slide
            nextSlide();
        } else {
            // Swiped right - previous slide
            previousSlide();
        }
    }
}

// Mouse wheel navigation (optional)
let wheelTimeout;
slidesContainer.addEventListener('wheel', (e) => {
    clearTimeout(wheelTimeout);
    wheelTimeout = setTimeout(() => {
        if (e.deltaY > 0) {
            nextSlide();
        } else {
            previousSlide();
        }
    }, 100);
});

// Initialize on load
init();

// Presentation mode (F11 or fullscreen)
document.addEventListener('keydown', (e) => {
    if (e.key === 'F11') {
        e.preventDefault();
        toggleFullscreen();
    }
});

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        }
    }
}

// Auto-save current slide position
window.addEventListener('beforeunload', () => {
    localStorage.setItem('flexidesk-current-slide', currentSlide);
});

// Restore slide position on load
window.addEventListener('load', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const slideParam = urlParams.get('slide');
    
    if (slideParam) {
        goToSlide(parseInt(slideParam));
    } else {
        const savedSlide = localStorage.getItem('flexidesk-current-slide');
        if (savedSlide) {
            goToSlide(parseInt(savedSlide));
        }
    }
});

console.log('FlexiDesk Presentation Loaded - Use Arrow Keys or Click to Navigate');
