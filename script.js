// ==================== PRELOADER ====================
window.addEventListener('load', () => {
    setTimeout(() => {
        document.querySelector('.preloader')?.classList.add('hidden');
    }, 1500);
});

// ==================== CUSTOM CURSOR ====================
const cursor = document.querySelector('.custom-cursor');
if (cursor) {
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
    });

    document.querySelectorAll('a, button, .service-full-card, .faq-question').forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('active'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
    });
}

// ==================== NAVBAR SCROLL ====================
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar?.classList.add('scrolled');
    } else {
        navbar?.classList.remove('scrolled');
    }
});

// ==================== HAMBURGER MENU ====================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close on link click
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger?.classList.remove('active');
        navMenu?.classList.remove('active');
    });
});

// ==================== BACK TO TOP ====================
const backToTop = document.querySelector('.back-to-top');
window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTop?.classList.add('visible');
    } else {
        backToTop?.classList.remove('visible');
    }
});

backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ==================== REVEAL ON SCROLL ====================
const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

const revealOnScroll = () => {
    revealElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (elementTop < windowHeight - 80) {
            el.classList.add('revealed');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// ==================== COUNTER ANIMATION ====================
const counters = document.querySelectorAll('.stat-number');
let counterStarted = false;

const startCounters = () => {
    if (counterStarted) return;
    const statsSection = document.querySelector('.stats-bar') || document.querySelector('.stats-grid');
    if (!statsSection) return;

    const rect = statsSection.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
        counterStarted = true;
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'));
            const suffix = counter.getAttribute('data-suffix') || '';
            let current = 0;
            const increment = target / 60;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                counter.textContent = Math.floor(current) + suffix;
            }, 25);
        });
    }
};

window.addEventListener('scroll', startCounters);
window.addEventListener('load', startCounters);

// ==================== TESTIMONIAL SLIDER ====================
const testimonialTrack = document.querySelector('.testimonials-track');
const testimonialItems = document.querySelectorAll('.testimonial-item');
const prevBtn = document.querySelector('.testimonial-prev');
const nextBtn = document.querySelector('.testimonial-next');
const dots = document.querySelectorAll('.testimonial-dot');
let currentTestimonial = 0;

const updateTestimonial = (index) => {
    if (!testimonialTrack || testimonialItems.length === 0) return;
    currentTestimonial = index;
    testimonialTrack.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
};

prevBtn?.addEventListener('click', () => {
    const newIndex = currentTestimonial === 0 ? testimonialItems.length - 1 : currentTestimonial - 1;
    updateTestimonial(newIndex);
});

nextBtn?.addEventListener('click', () => {
    const newIndex = currentTestimonial === testimonialItems.length - 1 ? 0 : currentTestimonial + 1;
    updateTestimonial(newIndex);
});

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => updateTestimonial(index));
});

// Auto slide
if (testimonialItems.length > 0) {
    setInterval(() => {
        const newIndex = currentTestimonial === testimonialItems.length - 1 ? 0 : currentTestimonial + 1;
        updateTestimonial(newIndex);
    }, 5000);
}

// ==================== SERVICES FILTER ====================
const filterBtns = document.querySelectorAll('.filter-btn');
const serviceCards = document.querySelectorAll('.service-full-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        serviceCards.forEach(card => {
            const category = card.getAttribute('data-category');
            if (filter === 'all' || category === filter) {
                card.classList.remove('hidden');
                card.style.animation = 'fadeInUp 0.5s ease forwards';
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

// ==================== LIGHTBOX / BOOKING MODAL ====================
const lightboxOverlay = document.querySelector('.lightbox-overlay');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxServiceName = document.querySelector('.lightbox-service-name');
const lightboxServicePrice = document.querySelector('.lightbox-service-price');

// Open lightbox
document.querySelectorAll('.service-full-btn, .service-card-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const card = btn.closest('.service-full-card') || btn.closest('.service-card');
        const name = card?.querySelector('.service-full-title, .service-card-title')?.textContent || 'Service';
        const price = card?.querySelector('.service-full-price, .service-card-price')?.textContent || '';

        if (lightboxServiceName) lightboxServiceName.textContent = name;
        if (lightboxServicePrice) lightboxServicePrice.textContent = price ? `Starting from ${price}` : '';

        lightboxOverlay?.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

// Close lightbox
lightboxClose?.addEventListener('click', () => {
    lightboxOverlay?.classList.remove('active');
    document.body.style.overflow = '';
});

lightboxOverlay?.addEventListener('click', (e) => {
    if (e.target === lightboxOverlay) {
        lightboxOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// ==================== WHATSAPP FORM SUBMISSION ====================
const bookingForm = document.getElementById('bookingForm');
bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('bookName')?.value || '';
    const phone = document.getElementById('bookPhone')?.value || '';
    const email = document.getElementById('bookEmail')?.value || '';
    const service = document.getElementById('bookService')?.value || lightboxServiceName?.textContent || '';
    const date = document.getElementById('bookDate')?.value || '';
    const time = document.getElementById('bookTime')?.value || '';
    const message = document.getElementById('bookMessage')?.value || '';

    const whatsappNumber = '919876543210'; // ← CHANGE THIS TO YOUR WHATSAPP NUMBER

    const text = `🌸 *New Booking Request*%0A%0A` +
        `👤 *Name:* ${name}%0A` +
        `📱 *Phone:* ${phone}%0A` +
        `📧 *Email:* ${email}%0A` +
        `💅 *Service:* ${service}%0A` +
        `📅 *Date:* ${date}%0A` +
        `🕐 *Time:* ${time}%0A` +
        `📝 *Message:* ${message}%0A%0A` +
        `_Sent from Glamour Glow Website_`;

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${text}`;
    window.open(whatsappURL, '_blank');

    // Close lightbox
    lightboxOverlay?.classList.remove('active');
    document.body.style.overflow = '';
    bookingForm.reset();
});

// ==================== CONTACT FORM TO WHATSAPP ====================
const contactForm = document.getElementById('contactForm');
contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('contactName')?.value || '';
    const phone = document.getElementById('contactPhone')?.value || '';
    const email = document.getElementById('contactEmail')?.value || '';
    const subject = document.getElementById('contactSubject')?.value || '';
    const message = document.getElementById('contactMessage')?.value || '';

    const whatsappNumber = '919876543210'; // ← CHANGE THIS TO YOUR WHATSAPP NUMBER

    const text = `📩 *New Contact Inquiry*%0A%0A` +
        `👤 *Name:* ${name}%0A` +
        `📱 *Phone:* ${phone}%0A` +
        `📧 *Email:* ${email}%0A` +
        `📌 *Subject:* ${subject}%0A` +
        `📝 *Message:* ${message}%0A%0A` +
        `_Sent from Glamour Glow Website_`;

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${text}`;
    window.open(whatsappURL, '_blank');
    contactForm.reset();
});

// ==================== FAQ ACCORDION ====================
document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
        const item = btn.parentElement;
        const answer = item.querySelector('.faq-answer');
        const isActive = item.classList.contains('active');

        // Close all
        document.querySelectorAll('.faq-item').forEach(faq => {
            faq.classList.remove('active');
            faq.querySelector('.faq-answer').style.maxHeight = null;
        });

        // Open clicked
        if (!isActive) {
            item.classList.add('active');
            answer.style.maxHeight = answer.scrollHeight + 'px';
        }
    });
});

// ==================== BUTTON RIPPLE EFFECT ====================
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
        const ripple = document.createElement('span');
        ripple.classList.add('btn-ripple');
        const rect = this.getBoundingClientRect();
        ripple.style.left = e.clientX - rect.left + 'px';
        ripple.style.top = e.clientY - rect.top + 'px';
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
});

// ==================== SMOOTH SCROLL FOR ANCHOR LINKS ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    });
});

// ==================== ACTIVE NAV LINK HIGHLIGHT ====================
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
        link.classList.add('active');
    }
});