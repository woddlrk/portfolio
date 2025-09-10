// Initialize GSAP
gsap.registerPlugin(ScrollTrigger);

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            gsap.to(window, {
                duration: 1.2,
                scrollTo: target,
                ease: "power2.inOut"
            });
        }
    });
});

// Hero section animations
gsap.timeline()
    .from(".hero-tag", { 
        duration: 0.8, 
        y: 30, 
        opacity: 0, 
        ease: "power2.out" 
    })
    .from(".hero-title", { 
        duration: 1, 
        y: 50, 
        opacity: 0, 
        ease: "power2.out" 
    }, "-=0.4")
    .from(".hero-cta", { 
        duration: 0.8, 
        y: 30, 
        opacity: 0, 
        ease: "power2.out" 
    }, "-=0.3")
    .from(".trust-section", { 
        duration: 0.8, 
        y: 30, 
        opacity: 0, 
        ease: "power2.out" 
    }, "-=0.3")
    .from(".portrait-img", { 
        duration: 1.2, 
        scale: 0.8, 
        opacity: 0, 
        ease: "power2.out" 
    }, "-=0.8");

// Navbar scroll effect
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const currentScrollY = window.scrollY;
    
    if (currentScrollY > 100) {
        navbar.style.background = 'rgba(240, 240, 240, 0.98)';
        navbar.style.backdropFilter = 'blur(20px)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(240, 240, 240, 0.95)';
        navbar.style.boxShadow = 'none';
    }
    
    // Hide/show navbar on scroll
    if (currentScrollY > lastScrollY && currentScrollY > 200) {
        gsap.to(navbar, { 
            duration: 0.3, 
            y: -80, 
            ease: "power2.out" 
        });
    } else {
        gsap.to(navbar, { 
            duration: 0.3, 
            y: 0, 
            ease: "power2.out" 
        });
    }
    
    lastScrollY = currentScrollY;
});

// Scroll-triggered animations for sections
gsap.utils.toArray('.about-section, .services-section, .projects-section, .articles-section, .contact-section').forEach(section => {
    gsap.fromTo(section.querySelector('h2'), 
        { 
            y: 50, 
            opacity: 0 
        },
        {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
                end: "bottom 20%",
                toggleActions: "play none none reverse"
            }
        }
    );
});

// Service cards animation
gsap.utils.toArray('.service-card').forEach((card, index) => {
    gsap.fromTo(card,
        {
            y: 60,
            opacity: 0
        },
        {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: index * 0.1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        }
    );
});

// Project cards animation
gsap.utils.toArray('.project-card').forEach((card, index) => {
    gsap.fromTo(card,
        {
            y: 60,
            opacity: 0
        },
        {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: index * 0.15,
            ease: "power2.out",
            scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        }
    );
});

// Article cards animation
gsap.utils.toArray('.article-card').forEach((card, index) => {
    gsap.fromTo(card,
        {
            y: 60,
            opacity: 0
        },
        {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: index * 0.1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        }
    );
});

// Trust logos animation
gsap.utils.toArray('.trust-logo').forEach((logo, index) => {
    gsap.fromTo(logo,
        {
            y: 20,
            opacity: 0
        },
        {
            y: 0,
            opacity: 0.6,
            duration: 0.6,
            delay: index * 0.1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: '.trust-section',
                start: "top 90%",
                toggleActions: "play none none reverse"
            }
        }
    );
});

// About section text animation
gsap.fromTo('.about-description',
    {
        y: 30,
        opacity: 0
    },
    {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
            trigger: '.about-section',
            start: "top 70%",
            toggleActions: "play none none reverse"
        }
    }
);

// Contact section animation
gsap.fromTo('.contact-description',
    {
        y: 30,
        opacity: 0
    },
    {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
            trigger: '.contact-section',
            start: "top 75%",
            toggleActions: "play none none reverse"
        }
    }
);

gsap.fromTo('.contact-info',
    {
        y: 40,
        opacity: 0
    },
    {
        y: 0,
        opacity: 1,
        duration: 1,
        delay: 0.3,
        ease: "power2.out",
        scrollTrigger: {
            trigger: '.contact-section',
            start: "top 75%",
            toggleActions: "play none none reverse"
        }
    }
);

// Hover animations for interactive elements
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        gsap.to(card, {
            duration: 0.3,
            y: -8,
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.15)",
            ease: "power2.out"
        });
    });
    
    card.addEventListener('mouseleave', () => {
        gsap.to(card, {
            duration: 0.3,
            y: 0,
            boxShadow: "0 0px 0px rgba(0, 0, 0, 0)",
            ease: "power2.out"
        });
    });
});

document.querySelectorAll('.project-card').forEach(card => {
    const img = card.querySelector('img');
    
    card.addEventListener('mouseenter', () => {
        gsap.to(card, {
            duration: 0.3,
            y: -8,
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.15)",
            ease: "power2.out"
        });
        
        if (img) {
            gsap.to(img, {
                duration: 0.5,
                scale: 1.05,
                ease: "power2.out"
            });
        }
    });
    
    card.addEventListener('mouseleave', () => {
        gsap.to(card, {
            duration: 0.3,
            y: 0,
            boxShadow: "0 0px 0px rgba(0, 0, 0, 0)",
            ease: "power2.out"
        });
        
        if (img) {
            gsap.to(img, {
                duration: 0.5,
                scale: 1,
                ease: "power2.out"
            });
        }
    });
});

document.querySelectorAll('.article-card').forEach(card => {
    const readMore = card.querySelector('.read-more');
    
    card.addEventListener('mouseenter', () => {
        gsap.to(card, {
            duration: 0.3,
            y: -8,
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.15)",
            ease: "power2.out"
        });
        
        if (readMore) {
            gsap.to(readMore, {
                duration: 0.3,
                x: 5,
                ease: "power2.out"
            });
        }
    });
    
    card.addEventListener('mouseleave', () => {
        gsap.to(card, {
            duration: 0.3,
            y: 0,
            boxShadow: "0 0px 0px rgba(0, 0, 0, 0)",
            ease: "power2.out"
        });
        
        if (readMore) {
            gsap.to(readMore, {
                duration: 0.3,
                x: 0,
                ease: "power2.out"
            });
        }
    });
});

// Button hover animations
document.querySelectorAll('.hero-cta, .nav-cta, .back-home').forEach(button => {
    const arrow = button.querySelector('.arrow');
    
    button.addEventListener('mouseenter', () => {
        gsap.to(button, {
            duration: 0.3,
            y: -2,
            boxShadow: "0 8px 25px rgba(0, 0, 0, 0.15)",
            ease: "power2.out"
        });
        
        if (arrow) {
            gsap.to(arrow, {
                duration: 0.3,
                x: 4,
                ease: "power2.out"
            });
        }
    });
    
    button.addEventListener('mouseleave', () => {
        gsap.to(button, {
            duration: 0.3,
            y: 0,
            boxShadow: "0 0px 0px rgba(0, 0, 0, 0)",
            ease: "power2.out"
        });
        
        if (arrow) {
            gsap.to(arrow, {
                duration: 0.3,
                x: 0,
                ease: "power2.out"
            });
        }
    });
});

// Parallax effect for hero image
gsap.to('.portrait-img', {
    yPercent: -50,
    ease: "none",
    scrollTrigger: {
        trigger: '.hero-section',
        start: "top bottom",
        end: "bottom top",
        scrub: true
    }
});

// Text reveal animation for hero title
// gsap.fromTo('.hero-title',
//     {
//         backgroundPosition: "0 100%",
//         backgroundImage: "linear-gradient(to bottom, transparent 50%, #0a0a0a 50%)"
//     },
//     {
//         backgroundPosition: "0 0%",
//         duration: 1.5,
//         ease: "power2.out",
//         scrollTrigger: {
//             trigger: '.hero-title',
//             start: "top 80%",
//             toggleActions: "play none none reverse"
//         }
//     }
// );

// 404 Error page functions
function show404() {
    const errorSection = document.getElementById('error-404');
    const mainContent = document.querySelectorAll('section:not(#error-404)');
    
    mainContent.forEach(section => {
        section.style.display = 'none';
    });
    
    errorSection.style.display = 'flex';
    
    // Animate 404 page
    gsap.timeline()
        .from('.error-code', {
            duration: 0.8,
            y: 30,
            opacity: 0,
            ease: "power2.out"
        })
        .from('.error-title', {
            duration: 1,
            y: 50,
            opacity: 0,
            ease: "power2.out"
        }, "-=0.4")
        .from('.back-home', {
            duration: 0.8,
            y: 30,
            opacity: 0,
            ease: "power2.out"
        }, "-=0.3");
}

function hideError() {
    const errorSection = document.getElementById('error-404');
    const mainContent = document.querySelectorAll('section:not(#error-404)');
    
    errorSection.style.display = 'none';
    
    mainContent.forEach(section => {
        section.style.display = '';
    });
    
    // Scroll to top
    gsap.to(window, {
        duration: 0.8,
        scrollTo: 0,
        ease: "power2.out"
    });
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    // Set initial state
    gsap.set('.hero-tag, .hero-title, .hero-cta, .trust-section, .portrait-img', {
        opacity: 0
    });
    
    // Refresh ScrollTrigger
    ScrollTrigger.refresh();
});

// Resize handler
window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
});

// Mobile menu toggle (if needed)
const toggleMobileMenu = () => {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('mobile-active');
};

// Add loading animation
window.addEventListener('load', () => {
    const loadingOverlay = document.querySelector('.loading-overlay');
    if (loadingOverlay) {
        gsap.to(loadingOverlay, {
            duration: 0.8,
            opacity: 0,
            ease: "power2.out",
            onComplete: () => {
                loadingOverlay.remove();
            }
        });
    }
});