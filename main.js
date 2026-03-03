/**
 * Propofio - Premium Interaction Engine
 * Features: Mesh Background, Typing Effect, Magnetic Elements, Scroll Progress
 */

// --- 1. CONFIGURATION ---
const ROLES = ["Full-Stack Developer", "NextRole Architect", "Systems Specialist", "UI/UX Enthusiast"];
const MESH_COLOR = "rgba(99, 102, 241, 0.15)";
const PARTICLE_COUNT = 60;

// --- 2. DYNAMIC BACKGROUND (MESH) ---
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

const resizeCanvas = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
};

class Particle {
    constructor() {
        this.reset();
    }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 2 + 1;
    }
    update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = MESH_COLOR;
        ctx.fill();
    }
}

const initParticles = () => {
    particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle());
};

const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p, i) => {
        p.update();
        p.draw();
        for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
            if (dist < 150) {
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.strokeStyle = `rgba(99, 102, 241, ${0.15 * (1 - dist / 150)})`;
                ctx.lineWidth = 0.5;
                ctx.stroke();
            }
        }
    });
    requestAnimationFrame(animate);
};

window.addEventListener('resize', resizeCanvas);
resizeCanvas();
initParticles();
animate();

// --- 3. TYPING EFFECT ---
const typingText = document.getElementById('typing-text');
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

const type = () => {
    const currentRole = ROLES[roleIndex];
    const fullText = currentRole;

    if (isDeleting) {
        typingText.textContent = fullText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = fullText.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 150;

    if (!isDeleting && charIndex === fullText.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % ROLES.length;
        typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
};

// --- 4. MAGNETIC INTERACTIONS ---
const magneticElements = document.querySelectorAll('.magnetic');
magneticElements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
        const { left, top, width, height } = el.getBoundingClientRect();
        const x = e.clientX - left - width / 2;
        const y = e.clientY - top - height / 2;
        el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });
    el.addEventListener('mouseleave', () => {
        el.style.transform = `translate(0px, 0px)`;
    });
});

// --- 5. SCROLL PROGRESS & EFFECTS ---
const scrollProgress = document.getElementById('scroll-progress');
const navbar = document.getElementById('navbar');
const skillProgressBars = document.querySelectorAll('.skill-progress');
const reveals = document.querySelectorAll('.glass, .section-title, .project-card, .hero-content h1, .hero-content p, .skill-category');

const handleScroll = () => {
    // Scroll Progress
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    scrollProgress.style.width = scrolled + "%";

    // Navbar Scrolled State
    if (winScroll > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');

    // Reveal Elements
    const triggerHeight = window.innerHeight * 0.9;
    reveals.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < triggerHeight) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
            el.style.transition = 'all 1s cubic-bezier(0.175, 0.885, 0.32, 1.275)';

            // Trigger skill bars specifically if in skills section
            if (el.id === 'skills' || el.closest('#skills')) {
                skillProgressBars.forEach(bar => bar.style.transform = 'scaleX(1)');
            }
        }
    });
};

// Initial reveal state
reveals.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(50px)';
});

// --- 7. FINAL POLISH INTERACTIONS ---
const scrollTopBtn = document.getElementById('scroll-top');
const heroContent = document.querySelector('.hero-content');

if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

const handleFinalPolish = () => {
    const scrollY = window.scrollY;

    // Scroll to Top Visibility
    if (scrollY > 500) scrollTopBtn.classList.add('visible');
    else scrollTopBtn.classList.remove('visible');

    // Hero Parallax
    if (heroContent && scrollY < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrollY * 0.4}px)`;
        heroContent.style.opacity = 1 - (scrollY / (window.innerHeight * 0.8));
    }
};

// --- 9. PROJECT FILTERING ---
const initProjectFilters = () => {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.classList.remove('hidden');
                    // Small delay for staggered entrance
                    setTimeout(() => {
                        card.style.display = 'block';
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.classList.add('hidden');
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 400);
                }
            });
        });
    });
};

// --- 10. AI MATCH SCORE SIMULATION ---
const initMatchScores = () => {
    const projectCards = document.querySelectorAll('.project-card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const fill = entry.target.querySelector('.match-gauge-fill');
                const text = entry.target.querySelector('.match-score-text');

                if (fill && !fill.dataset.initialized) {
                    const targetScore = Math.floor(Math.random() * 16) + 82; // 82-97%
                    fill.style.width = targetScore + '%';
                    text.textContent = `A.I. Match Score: ${targetScore}%`;
                    fill.dataset.initialized = "true";
                }
            }
        });
    }, { threshold: 0.2 });

    projectCards.forEach(card => observer.observe(card));
};

window.addEventListener('scroll', () => {
    handleScroll();
    handleFinalPolish();
});

document.addEventListener('DOMContentLoaded', () => {
    type();
    handleScroll();
    handleFinalPolish();
    initProjectFilters();
    initMatchScores();
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});
// --- 6. FORM SUBMISSION HANDLING ---
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;

        // Show loading state
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        const formData = new FormData(contactForm);

        // --- Demo Mode Logic ---
        if (contactForm.action.includes('YOUR_FORM_ID')) {
            console.warn('Propofio: No Formspree ID found. Running in Demo Mode.');
            setTimeout(() => {
                submitBtn.textContent = 'Demo Mode: Sent!';
                submitBtn.style.background = '#10b981';
                contactForm.reset();
                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.style.background = '';
                    submitBtn.disabled = false;
                }, 3000);
            }, 1000);
            return;
        }

        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                submitBtn.textContent = 'Message Sent!';
                submitBtn.style.background = '#10b981'; // Success green
                contactForm.reset();
                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.style.background = '';
                    submitBtn.disabled = false;
                }, 5000);
            } else {
                throw new Error('Form submission failed');
            }
        } catch (error) {
            console.error('Submission error:', error);
            submitBtn.textContent = 'Error! Try Again';
            submitBtn.style.background = '#ef4444'; // Error red
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
            }, 5000);
        }
    });
}
