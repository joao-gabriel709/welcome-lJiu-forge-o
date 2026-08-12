// Initialize Lucide Icons
lucide.createIcons();

// Configuration
const GOOGLE_DRIVE_LINK = "https://drive.google.com/drive/folders/1wxLjsKbRanXJj5W3OH7E_153r77erz2a?usp=sharing";
const REDIRECT_DELAY_SECONDS = 8;

// Set links for all call-to-action buttons
document.querySelectorAll('a[id="gdrive-link"], .btn-secondary-placement').forEach(btn => {
    btn.href = GOOGLE_DRIVE_LINK;
});

// Auto-Redirect Countdown Logic
let timeLeft = REDIRECT_DELAY_SECONDS;
const countdownElement = document.getElementById('countdown');
const progressBar = document.getElementById('progress-bar');
let countdownInterval;

function updateCountdown() {
    timeLeft -= 0.05; // update every 50ms for smooth progress bar transition
    
    if (timeLeft <= 0) {
        clearInterval(countdownInterval);
        window.location.href = GOOGLE_DRIVE_LINK;
        return;
    }

    // Update text every whole second
    countdownElement.textContent = Math.ceil(timeLeft);
    
    // Update progress bar width
    const percentage = (timeLeft / REDIRECT_DELAY_SECONDS) * 100;
    progressBar.style.width = `${percentage}%`;
}

countdownInterval = setInterval(updateCountdown, 50);

// Stop auto-redirect if user clicks the button manually
document.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        clearInterval(countdownInterval);
    });
});


// Intersection Observer for Scroll Animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Unobserve after animating once
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all elements with reveal classes
document.querySelectorAll('.reveal-up, .reveal-fade').forEach(el => {
    observer.observe(el);
});

// Trigger fade animations immediately for initial elements in viewport
setTimeout(() => {
    document.querySelectorAll('.reveal-fade').forEach(el => {
        const rect = el.getBoundingClientRect();
        if(rect.top < window.innerHeight) {
             el.classList.add('active');
        }
    });
}, 50);


// Particles.js Configuration for subtle blue background particles
if (typeof particlesJS !== 'undefined') {
    particlesJS('particles-js', {
        "particles": {
            "number": {
                "value": 30,
                "density": {
                    "enable": true,
                    "value_area": 800
                }
            },
            "color": {
                "value": "#1D4FFF"
            },
            "shape": {
                "type": "circle",
                "stroke": {
                    "width": 0,
                    "color": "#000000"
                }
            },
            "opacity": {
                "value": 0.3,
                "random": true,
                "anim": {
                    "enable": true,
                    "speed": 0.5,
                    "opacity_min": 0.1,
                    "sync": false
                }
            },
            "size": {
                "value": 3,
                "random": true,
                "anim": {
                    "enable": true,
                    "speed": 2,
                    "size_min": 0.1,
                    "sync": false
                }
            },
            "line_linked": {
                "enable": false
            },
            "move": {
                "enable": true,
                "speed": 0.8,
                "direction": "top",
                "random": true,
                "straight": false,
                "out_mode": "out",
                "bounce": false,
                "attract": {
                    "enable": false,
                    "rotateX": 600,
                    "rotateY": 1200
                }
            }
        },
        "interactivity": {
            "detect_on": "canvas",
            "events": {
                "onhover": {
                    "enable": false
                },
                "onclick": {
                    "enable": false
                },
                "resize": true
            }
        },
        "retina_detect": true
    });
}
