// Create floating hearts with messages
const loveMessages = [
    "Love you betu",
    "My princess",
    "Are you fine cutie",
    "You're my everything",
    "Thinking of you",
    "Miss you baby",
    "My heart beats for you",
    "Forever yours",
    "You complete me",
    "My beautiful Aadya",
    "Can't wait to see you",
    "You're my dream",
    "Love you endlessly",
    "My sweetheart",
    "You're perfect"
];

function createFloatingHearts() {
    const container = document.querySelector('.floating-hearts');
    
    for (let i = 0; i < 50; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = '❤';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heart.style.animationDelay = Math.random() * 5 + 's';
        heart.style.animationDuration = (Math.random() * 10 + 10) + 's';
        
        // Add random message
        const message = loveMessages[Math.floor(Math.random() * loveMessages.length)];
        heart.title = message;
        
        // Add click event
        heart.addEventListener('click', function() {
            showMessage(message);
        });
        
        container.appendChild(heart);
    }
}

// Show message popup
function showMessage(message) {
    // Remove existing message if any
    const existing = document.querySelector('.message-popup');
    if (existing) existing.remove();
    
    // Create new message
    const popup = document.createElement('div');
    popup.className = 'message-popup';
    popup.innerHTML = `
        <div class="message-content">
            <span class="close-message">&times;</span>
            <p>${message}</p>
        </div>
    `;
    
    document.body.appendChild(popup);
    
    // Add styles for popup
    const style = document.createElement('style');
    style.textContent = `
        .message-popup {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            background: rgba(0, 0, 0, 0.5);
            backdrop-filter: blur(5px);
        }
        
        .message-content {
            background: linear-gradient(135deg, #ff6b8b, #9d4edd);
            padding: 40px;
            border-radius: 20px;
            text-align: center;
            position: relative;
            animation: popIn 0.3s ease-out;
            max-width: 300px;
            border: 2px solid white;
        }
        
        @keyframes popIn {
            from {
                transform: scale(0.5);
                opacity: 0;
            }
            to {
                transform: scale(1);
                opacity: 1;
            }
        }
        
        .message-content p {
            color: white;
            font-size: 1.5rem;
            font-family: 'Dancing Script', cursive;
            margin: 0;
        }
        
        .close-message {
            position: absolute;
            top: 10px;
            right: 15px;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
        }
    `;
    
    document.head.appendChild(style);
    
    // Close on click
    popup.querySelector('.close-message').addEventListener('click', function() {
        popup.remove();
        style.remove();
    });
    
    // Auto close after 3 seconds
    setTimeout(() => {
        if (popup.parentNode) {
            popup.remove();
            style.remove();
        }
    }, 3000);
}

// Music player
const loveSong = document.getElementById('loveSong');
const musicBtn = document.querySelector('.music-btn');

function toggleMusic() {
    if (loveSong.paused) {
        loveSong.play();
        musicBtn.innerHTML = '<i class="fas fa-pause"></i>';
        musicBtn.style.background = 'linear-gradient(135deg, #ff6b8b, #ffafcc)';
    } else {
        loveSong.pause();
        musicBtn.innerHTML = '<i class="fas fa-music"></i>';
        musicBtn.style.background = 'linear-gradient(135deg, #ff6b8b, #9d4edd)';
    }
}

// Smooth scrolling
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth'
        });
    }
}

// Parallax effect for images
function initParallax() {
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.full-image-container img');
        
        parallaxElements.forEach(element => {
            const rate = scrolled * 0.5;
            element.style.transform = `translateY(${rate}px)`;
        });
    });
}

// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', function() {
    createFloatingHearts();
    initParallax();
    
    // Add hover effect to nav buttons
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Add scroll animation for sections
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(section);
    });
});

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Space to toggle music
    if (e.code === 'Space') {
        e.preventDefault();
        toggleMusic();
    }
    
    // Escape to close any open message
    if (e.code === 'Escape') {
        const popup = document.querySelector('.message-popup');
        if (popup) popup.remove();
    }
});

// Add touch support for mobile
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', function(e) {
    touchStartY = e.changedTouches[0].screenY;
});

document.addEventListener('touchend', function(e) {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
});

function handleSwipe() {
    const swipeLength = touchEndY - touchStartY;
    
    // Swipe up (scroll down)
    if (swipeLength < -50) {
        const currentSection = getCurrentSection();
        if (currentSection && currentSection.nextElementSibling) {
            currentSection.nextElementSibling.scrollIntoView({
                behavior: 'smooth'
            });
        }
    }
    
    // Swipe down (scroll up)
    if (swipeLength > 50) {
        const currentSection = getCurrentSection();
        if (currentSection && currentSection.previousElementSibling) {
            currentSection.previousElementSibling.scrollIntoView({
                behavior: 'smooth'
            });
        }
    }
}

function getCurrentSection() {
    const sections = document.querySelectorAll('section');
    let currentSection = sections[0];
    let minDistance = Infinity;
    
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        const distance = Math.abs(rect.top);
        
        if (distance < minDistance) {
            minDistance = distance;
            currentSection = section;
        }
    });
    
    return currentSection;
}
