// =========================================
// 0. Initialize EmailJS - INSERT YOUR PUBLIC KEY HERE BRO
// =========================================
(function () {
    // --- CHANGE THIS ---
    emailjs.init("97UtIvbQ3sBr2k3sz"); // <-- PASTE YOUR REAL PUBLIC KEY HERE
})();

// =========================================
// 1. Custom Mouse Cursor
// =========================================
const cursor = document.getElementById('customCursor');
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Update interactive elements (including testimonial buttons & dots)
document.querySelectorAll('a, button, .project-card, .copy-btn, .testimonial-nav button, .dot').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
        cursor.style.backgroundColor = 'transparent';
    });
    el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursor.style.backgroundColor = 'rgba(0, 102, 204, 0.5)';
    });
});

// =========================================
// 2. Typing Effect in Hero
// =========================================
const typedTextSpan = document.getElementById('typedText');
const textArray = ["Frontend Developer", "Web Creator", "UI/UX Specialist", "IT Student"];
const typingDelay = 100;
const erasingDelay = 50;
const newTextDelay = 2000;
let textArrayIndex = 0;
let charIndex = 0;

function type() {
    if (charIndex < textArray[textArrayIndex].length) {
        typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingDelay);
    } else {
        setTimeout(erase, newTextDelay);
    }
}

function erase() {
    if (charIndex > 0) {
        typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingDelay);
    } else {
        textArrayIndex++;
        if (textArrayIndex >= textArray.length) textArrayIndex = 0;
        setTimeout(type, typingDelay + 1100);
    }
}
document.addEventListener("DOMContentLoaded", () => {
    if (textArray.length) setTimeout(type, newTextDelay + 250);
});

// =========================================
// 3. Live Metrics Counter & Skill Progress Animation
// =========================================
const counters = document.querySelectorAll('.counter');
let hasCounted = false;

function startCounters() {
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const inc = target / 100;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 20);
            } else {
                counter.innerText = target + "+";
            }
        };
        updateCount();
    });
}

// Function to handle skill progress animation
function animateSkillBars() {
    const skillFills = document.querySelectorAll('.progress-bar-fill');
    skillFills.forEach(fill => {
        const targetWidth = fill.getAttribute('data-progress');
        fill.style.width = targetWidth;
    });
}

// =========================================
// 4. Scroll Reveal Animations & Triggers
// =========================================
let hasAnimatedSkills = false;

function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');
    const windowHeight = window.innerHeight;

    reveals.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;
        const revealPoint = 120;

        if (elementTop < windowHeight - revealPoint) {
            element.classList.add('active');

            // Special: Trigger counter once
            if (element.classList.contains('metrics-section') && !hasCounted) {
                startCounters();
                hasCounted = true;
            }

            // Special: Trigger Skill Bars Animation once
            if (element.id === 'skills' && !hasAnimatedSkills) {
                animateSkillBars();
                hasAnimatedSkills = true;
            }
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // Trigger once on load to show visible sections

// =========================================
// 5. Theme Toggle (Dark / Light Mode)
// =========================================
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('i');

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    if (document.body.classList.contains('light-mode')) {
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    } else {
        themeIcon.classList.replace('fa-sun', 'fa-moon');
    }
});

// =========================================
// 6. Project Filter Feature
// =========================================
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        projectCards.forEach((card) => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.classList.remove('hide');
            } else {
                card.classList.add('hide');
            }
        });
    });
});

// =========================================
// 7. SUGGESTION 2: Testimonials Carousel Slider
// =========================================
const testimonialCards = document.querySelectorAll('.testimonial-card');
const dotsContainer = document.getElementById('testimonialDots');
const prevBtn = document.getElementById('prevTestimonial');
const nextBtn = document.getElementById('nextTestimonial');
let currentTestimonial = 0;

// Create navigation dots dynamically based on number of testimonials
testimonialCards.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    // Dot click event
    dot.addEventListener('click', () => showTestimonial(index));
    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

function showTestimonial(index) {
    // Hide all cards and dots
    testimonialCards.forEach(card => card.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    // Show selected card and dot
    testimonialCards[index].classList.add('active');
    dots[index].classList.add('active');
    currentTestimonial = index;
}

// Nav buttons events
prevBtn.addEventListener('click', () => {
    let index = currentTestimonial - 1;
    if (index < 0) index = testimonialCards.length - 1;
    showTestimonial(index);
});

nextBtn.addEventListener('click', () => {
    let index = currentTestimonial + 1;
    if (index >= testimonialCards.length) index = 0;
    showTestimonial(index);
});

// Optional: Auto-advance testimonials every 5 seconds
setInterval(() => {
    let index = currentTestimonial + 1;
    if (index >= testimonialCards.length) index = 0;
    showTestimonial(index);
}, 5000);

// =========================================
// 8. Copy Email to Clipboard
// =========================================
const copyEmailBtn = document.getElementById('copyEmailBtn');
const copyBtnText = document.getElementById('copyBtnText');
const emailAddress = "aethanmalabanan86@gmail.com";

copyEmailBtn.addEventListener('click', () => {
    // Use clipboard API
    navigator.clipboard.writeText(emailAddress).then(() => {
        // Success feedback
        copyBtnText.textContent = "Copied!";
        copyEmailBtn.style.backgroundColor = "#10b981"; // Green Success Color

        // Reset after 2 seconds
        setTimeout(() => {
            copyBtnText.textContent = "Copy Email";
            copyEmailBtn.style.backgroundColor = "var(--primary-color)";
        }, 2000);
    });
});

// =========================================
// 9. Floating Scroll to Top Button
// =========================================
const scrollTopBtn = document.getElementById('scrollTopBtn');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// =========================================
// 10. Contact Form Handler (EmailJS Connection)
// =========================================
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const statusMsg = document.getElementById('formStatus');

contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    // Add loading state (CSS spinner)
    submitBtn.classList.add('loading');
    submitBtn.querySelector('span').textContent = 'Sending...';

    // --- CHANGE THESE TWO LINES ---
    const serviceID = 'service_r4sauz5';   // <-- PASTE YOUR REAL SERVICE ID HERE
    const templateID = 'template_d9s1atv'; // <-- PASTE YOUR REAL TEMPLATE ID HERE

    // Send form data using the connected EmailJS SDK
    emailjs.sendForm(serviceID, templateID, this)
        .then(() => {
            // Success Callback
            submitBtn.classList.remove('loading');
            submitBtn.querySelector('span').textContent = 'Sent!';
            statusMsg.style.color = '#38bdf8'; // Success Blue Color
            statusMsg.textContent = 'Message sent successfully, bro!';
            contactForm.reset();

            // Reset button text back after 3 seconds
            setTimeout(() => {
                submitBtn.querySelector('span').textContent = 'Send Message';
            }, 3000);

        }, (err) => {
            // Error Callback
            submitBtn.classList.remove('loading');
            submitBtn.querySelector('span').textContent = 'Error';
            statusMsg.style.color = '#ef4444'; // Error Red Color
            statusMsg.textContent = 'Failed to send message. Try again later, bro.';
            console.log('EMAILJS CONNECTION ERROR:', err);
        });
});
// =========================================
// 3D Tilt Effect for Cards
// =========================================
const tiltCards = document.querySelectorAll('.project-card, .service-card');

tiltCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left; // Mouse position inside card
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -10; // Max tilt angle
        const rotateY = ((x - centerX) / centerX) * 10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
});