// ========================================
// HAMBURGER MENU
// ========================================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ========================================
// SMOOTH SCROLLING
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// NAVBAR SCROLL EFFECT
// ========================================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ========================================
// HERO CAROUSEL (ELIMINADO - Solo hay 1 slide)
// ========================================
// El código del carousel fue eliminado ya que solo hay una diapositiva estática

// ========================================
// ANIMATED COUNTERS
// ========================================
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// ========================================
// TESTIMONIAL CAROUSEL
// ========================================
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial');
const testimonialTrack = document.querySelector('.testimonial-track');
const prevBtn = document.getElementById('prevTestimonial');
const nextBtn = document.getElementById('nextTestimonial');
const testimonialDotsContainer = document.getElementById('testimonialDots');

// Create dots for testimonials
testimonials.forEach((_, index) => {
    const dot = document.createElement('span');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => showTestimonial(index));
    testimonialDotsContainer.appendChild(dot);
});

const testimonialDots = testimonialDotsContainer.querySelectorAll('.dot');

function showTestimonial(index) {
    currentTestimonial = index;
    const offset = -index * 100;
    testimonialTrack.style.transform = `translateX(${offset}%)`;

    testimonialDots.forEach(dot => dot.classList.remove('active'));
    testimonialDots[index].classList.add('active');
}

prevBtn.addEventListener('click', () => {
    currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
    showTestimonial(currentTestimonial);
});

nextBtn.addEventListener('click', () => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
});

// Touch support for testimonials
let testimonialTouchStartX = 0;
let testimonialTouchEndX = 0;

const testimonialCarousel = document.querySelector('.testimonial-carousel');

testimonialCarousel.addEventListener('touchstart', (e) => {
    testimonialTouchStartX = e.changedTouches[0].screenX;
});

testimonialCarousel.addEventListener('touchend', (e) => {
    testimonialTouchEndX = e.changedTouches[0].screenX;
    handleTestimonialSwipe();
});

function handleTestimonialSwipe() {
    if (testimonialTouchEndX < testimonialTouchStartX - 50) {
        nextBtn.click();
    }
    if (testimonialTouchEndX > testimonialTouchStartX + 50) {
        prevBtn.click();
    }
}

// ========================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ========================================
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');

            // Trigger counter animation for stats
            if (entry.target.classList.contains('stat-card')) {
                const numberElement = entry.target.querySelector('.stat-number');
                const target = parseInt(numberElement.getAttribute('data-target'));
                if (!numberElement.classList.contains('counted')) {
                    numberElement.classList.add('counted');
                    animateCounter(numberElement, target);
                }
            }
        }
    });
}, observerOptions);

// Observe all animated elements
const animatedElements = document.querySelectorAll(
    '.slide-in-left, .slide-in-right, .slide-in-bottom, ' +
    '.fade-up, .zoom-in, .flip-in, .bounce-in, .rotate-in, ' +
    '.scale-in, .scale-rotate, .pulse-in, .wave-in, .pop-in, .stat-card'
);

animatedElements.forEach(el => observer.observe(el));

// ========================================
// STAGGER ANIMATIONS FOR GRIDS
// ========================================
const cardGrids = document.querySelectorAll('.card-grid, .stats-grid, .gallery-grid, .logos-grid');

cardGrids.forEach(grid => {
    const items = grid.children;
    Array.from(items).forEach((item, index) => {
        const animatedChild = item.querySelector('[class*="in"], [class*="up"]') || item;

        const staggerObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('visible');

                        // Trigger counter for stats
                        if (entry.target.classList.contains('stat-card')) {
                            const numberElement = entry.target.querySelector('.stat-number');
                            const target = parseInt(numberElement.getAttribute('data-target'));
                            if (!numberElement.classList.contains('counted')) {
                                numberElement.classList.add('counted');
                                animateCounter(numberElement, target);
                            }
                        }
                    }, index * 150);
                    staggerObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);

        staggerObserver.observe(animatedChild);
    });
});

// ========================================
// GALLERY CLICK EFFECT
// ========================================
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function () {
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1.05)';
        }, 100);
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 200);
    });
});

// ========================================
// ACCESSIBILITY
// ========================================
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('[class*="animation"]').forEach(el => {
        el.style.animation = 'none';
    });
}

// ========================================
// PARALLAX EFFECT FOR HERO
// ========================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroSlides = document.querySelectorAll('.hero-slide');

    heroSlides.forEach(slide => {
        const speed = 0.5;
        slide.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ========================================
// RANDOM FLOAT ANIMATION FOR LOGOS
// ========================================
const logoBadges = document.querySelectorAll('.logo-badge');
logoBadges.forEach((badge, index) => {
    const delay = index * 0.1;
    const duration = 3 + Math.random() * 2;
    badge.style.animation = `gentleFloat ${duration}s ease-in-out ${delay}s infinite`;
});

// Add gentle float keyframe if not exists
if (!document.querySelector('#gentle-float-style')) {
    const style = document.createElement('style');
    style.id = 'gentle-float-style';
    style.textContent = `
        @keyframes gentleFloat {
            0%, 100% {
                transform: translateY(0px);
            }
            50% {
                transform: translateY(-10px);
            }
        }
    `;
    document.head.appendChild(style);
}

// ========================================
// RIPPLE EFFECT ON CLICK
// ========================================
document.querySelectorAll('.card, .logo-badge, .gallery-item, .stat-card').forEach(element => {
    element.style.position = 'relative';
    element.style.overflow = 'hidden';

    element.addEventListener('click', function (e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.4);
            left: ${x}px;
            top: ${y}px;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;

        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation
if (!document.querySelector('#ripple-style')) {
    const style = document.createElement('style');
    style.id = 'ripple-style';
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// ========================================
// MAGNETIC BUTTONS EFFECT
// ========================================
document.querySelectorAll('.carousel-arrow').forEach(button => {
    button.addEventListener('mousemove', function (e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        this.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });

    button.addEventListener('mouseleave', function () {
        this.style.transform = 'translate(0, 0)';
    });
});

// ========================================
// SCROLL PROGRESS INDICATOR
// ========================================
const progressBar = document.createElement('div');
progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    background: linear-gradient(90deg, #2563eb, #7c3aed, #3b82f6);
    z-index: 10000;
    transition: width 0.1s ease;
    width: 0%;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.pageYOffset / windowHeight) * 100;
    progressBar.style.width = scrolled + '%';
});

// ========================================
// LUCIDE ICONS INITIALIZATION
// ========================================
// Inicializar todos los iconos primero
lucide.createIcons();

// Luego aumentar el tamaño de los iconos específicos
document.querySelectorAll('.card-icon svg').forEach(icon => {
    icon.setAttribute('width', '56');  // 3.5rem - Tamaño equilibrado para tarjetas
    icon.setAttribute('height', '56');
});

document.querySelectorAll('.timeline-icon svg').forEach(icon => {
    icon.setAttribute('width', '52');  // 3.25rem - Tamaño apropiado para timeline
    icon.setAttribute('height', '52');
});

document.querySelectorAll('.bento-icon svg').forEach(icon => {
    icon.setAttribute('width', '52');  // 3.25rem - Tamaño apropiado para bento grid
    icon.setAttribute('height', '52');
});

// ========================================
// FUNCIONALIDAD SABER MÁS CON MODAL
// ========================================
document.querySelectorAll('.btn-saber-mas').forEach(button => {
    button.addEventListener('click', function () {
        const targetId = this.getAttribute('data-target');
        const detailsEl = document.getElementById(targetId);
        const card = this.closest('.card');

        if (detailsEl && card) {
            // Crear modal
            const modal = document.createElement('div');
            modal.className = 'info-modal';

            // Obtener el título de la card
            const cardTitle = card.querySelector('h3').textContent;

            // Crear contenido del modal
            const modalContent = document.createElement('div');
            modalContent.className = 'modal-content';

            // Botón cerrar
            const closeBtn = document.createElement('button');
            closeBtn.className = 'modal-close';
            closeBtn.innerHTML = '×';
            closeBtn.onclick = () => modal.remove();

            // Título
            const title = document.createElement('h3');
            title.textContent = cardTitle;

            // Contenido
            const content = document.createElement('div');
            content.innerHTML = detailsEl.innerHTML;

            // Eliminar el botón cerrar del contenido si existe
            const oldCloseBtn = content.querySelector('.btn-cerrar');
            if (oldCloseBtn) oldCloseBtn.remove();

            // Ensamblar modal
            modalContent.appendChild(closeBtn);
            modalContent.appendChild(title);
            modalContent.appendChild(content);
            modal.appendChild(modalContent);
            document.body.appendChild(modal);

            // Añadir clase active con un pequeño delay para que se apliquen los estilos
            setTimeout(() => {
                modal.classList.add('active');
            }, 10);

            // Cerrar al hacer clic fuera
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.remove();
                }
            });

            // Cerrar con ESC
            const escHandler = (e) => {
                if (e.key === 'Escape') {
                    modal.remove();
                    document.removeEventListener('keydown', escHandler);
                }
            };
            document.addEventListener('keydown', escHandler);
        }
    });
});

// ========================================
// MODAL DE IMÁGENES
// ========================================
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImage');
const closeBtn = document.querySelector('.modal-close');

// Añadir evento click a las imágenes clickeables
document.querySelectorAll('.clickable-image').forEach(item => {
    item.addEventListener('click', function () {
        const imageSrc = this.getAttribute('data-image');

        // Solo abrir modal si tiene una imagen
        if (imageSrc) {
            modal.style.display = 'block';
            modalImg.src = imageSrc;
        }
    });
});

// Cerrar modal con el botón X
if (closeBtn) {
    closeBtn.addEventListener('click', function () {
        modal.style.display = 'none';
    });
}

// Cerrar modal haciendo click fuera de la imagen
if (modal) {
    modal.addEventListener('click', function (e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Cerrar modal con la tecla ESC
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal && modal.style.display === 'block') {
        modal.style.display = 'none';
    }
});

// ========================================
// NUESTRO SELLO CLICKEABLE
// ========================================
document.querySelectorAll('.clickable-sello').forEach(card => {
    card.addEventListener('click', function () {
        const imageSrc = this.style.backgroundImage ||
            window.getComputedStyle(this).backgroundImage;

        // Extraer URL de la imagen de fondo
        const urlMatch = imageSrc.match(/url\(["']?(.+?)["']?\)/);

        if (urlMatch && urlMatch[1]) {
            const imageUrl = urlMatch[1];
            const modal = document.getElementById('imageModal');
            const modalImg = document.getElementById('modalImage');

            if (modal && modalImg) {
                modal.style.display = 'block';
                modalImg.src = imageUrl;
            }
        }
    });
});