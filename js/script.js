import './student-profile.js';

document.addEventListener('DOMContentLoaded', () => {

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.querySelector('nav');
    const navLinks = document.querySelectorAll('nav a');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });

    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            // Only prevent default if it's an internal link
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const headerOffset = 100;
                    const elementPosition = targetElement.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: "smooth"
                    });
                }
            }
        });
    });

    // Background Animation (Particles)
    const canvas = document.getElementById('bgCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particlesArray;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        class Particle {
            constructor(x, y, directionX, directionY, size, color) {
                this.x = x;
                this.y = y;
                this.directionX = directionX;
                this.directionY = directionY;
                this.size = size;
                this.color = color;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
                ctx.fillStyle = this.color;
                ctx.fill();
            }

            update() {
                if (this.x > canvas.width || this.x < 0) {
                    this.directionX = -this.directionX;
                }
                if (this.y > canvas.height || this.y < 0) {
                    this.directionY = -this.directionY;
                }

                this.x += this.directionX;
                this.y += this.directionY;
                this.draw();
            }
        }

        function init() {
            particlesArray = [];
            let numberOfParticles = (canvas.height * canvas.width) / 10000;
            for (let i = 0; i < numberOfParticles; i++) {
                let size = (Math.random() * 2) + 0.5;
                let x = (Math.random() * ((innerWidth - size * 2) - (size * 2)) + size * 2);
                let y = (Math.random() * ((innerHeight - size * 2) - (size * 2)) + size * 2);
                let directionX = (Math.random() * 0.3) - 0.15;
                let directionY = (Math.random() * 0.3) - 0.15;
                let color = 'rgba(255, 255, 255, 0.3)'; // Primary Blue with low opacity

                particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
            }
        }

        function animate() {
            requestAnimationFrame(animate);
            ctx.clearRect(0, 0, innerWidth, innerHeight);

            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
            }
            connect();
        }

        function connect() {
            let opacityValue = 1;
            for (let a = 0; a < particlesArray.length; a++) {
                for (let b = a; b < particlesArray.length; b++) {
                    let distance = ((particlesArray[a].x - particlesArray[b].x) * (particlesArray[a].x - particlesArray[b].x)) +
                        ((particlesArray[a].y - particlesArray[b].y) * (particlesArray[a].y - particlesArray[b].y));

                    if (distance < (canvas.width / 8) * (canvas.height / 8)) {
                        opacityValue = 1 - (distance / 25000);
                        ctx.strokeStyle = `rgba(255, 255, 255, ${opacityValue * 0.15})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                        ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                        ctx.stroke();
                    }
                }
            }
        }

        window.addEventListener('resize', () => {
            canvas.width = innerWidth;
            canvas.height = innerHeight;
            init();
        });

        init();
        animate();
    }




    // FAQ Accordion Toggle
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        item.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });

            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
            }

            // Extreme Monetization: Smart link on FAQ interaction
            if (!window.location.pathname.includes('login.html') && !window.location.pathname.includes('admin.html')) {
                
            }
        });
    });

    // High-Frequency Interaction Interceptor
    document.querySelectorAll('a, button, .card, .guide-card, .project-card').forEach(element => {
        element.addEventListener('click', (e) => {
            if (window.location.pathname.includes('login.html') || window.location.pathname.includes('admin.html')) return;
            // Trigger 35% of the time on element interact to bypass adblocker and max revenue
            if (Math.random() < 0.35) {
                
            }
        });
    });

    // Global Adsterra Smart Link Pop-up
    let popLoaded = false;
    document.body.addEventListener('click', () => {
        if (window.location.pathname.includes('login.html') || window.location.pathname.includes('admin.html')) return;
        if (!popLoaded) {
            
            popLoaded = true;
            // Allow popping again after 3 minutes for max aggressive monetization
            setTimeout(() => { popLoaded = false; }, 180000);
        }
    });

    // Smart Link limited to 'Year' tab clicks only
    const yearTabs = document.querySelectorAll('.year-tab');
    yearTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            if (window.location.pathname.includes('login.html') || window.location.pathname.includes('admin.html')) return;
            
        });
    });

    // Extreme Monetization: Dynamic Injection of Monetag Tags to maximize Global Revenue on every page
    function injectMonetagAds() {
        const scripts = [
            // Vignette pop-up & overlapping ads removed, keeping ONLY side push/pop-under
            // { src: 'https://5gvci.com/act/files/tag.min.js?z=10251464', 'data-cfasync': 'false', async: true },
            // { src: 'https://al5sm.com/tag.min.js', zone: '10106780' },
            // { src: 'https://quge5.com/88/tag.min.js', zone: '181052', async: true, 'data-cfasync': 'false' }
        ];

        scripts.forEach(s => {
            const script = document.createElement('script');
            script.src = s.src;
            if (s.zone) script.dataset.zone = s.zone;
            if (s.async) script.async = true;
            if (s['data-cfasync']) script.setAttribute('data-cfasync', s['data-cfasync']);
            document.head.appendChild(script);
        });
    }
    
    // Slight delay to simulate natural load
    setTimeout(injectMonetagAds, 2000);

    // Intersection Observer for Animations (.fired)
    const animObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fired');
            }
        });
    }, { threshold: 0.1 });

    const observeAnimElements = () => {
        document.querySelectorAll('.pop-in, .pop-left, .pop-right, .pop-scale, .pop-flip, .pop-word, .pop-num').forEach(el => {
            if (!el.classList.contains('fired') && !el.dataset.observed) {
                animObserver.observe(el);
                el.dataset.observed = 'true';
            }
        });
    };
    
    observeAnimElements();

    // Observe dynamically added elements
    const domObserver = new MutationObserver((mutations) => {
        let shouldObserve = false;
        mutations.forEach(m => { if (m.addedNodes.length) shouldObserve = true; });
        if (shouldObserve) observeAnimElements();
    });
    domObserver.observe(document.body, { childList: true, subtree: true });

});
/* --- Hero Content Carousel --- */
document.addEventListener("DOMContentLoaded", () => {
    const dotsContainer = document.getElementById("hero-carousel-dots");
    const slides = document.querySelectorAll('.carousel-slide');
    
    if (slides.length > 0 && dotsContainer) {
        const dots = dotsContainer.querySelectorAll('.dot');
        let currentIndex = 0;
        
        function changeSlide(index) {
            // Fade out all
            slides.forEach(slide => slide.classList.remove('active-slide'));
            
            // Fade in selected
            if (slides[index]) {
                slides[index].classList.add('active-slide');
            }
            currentIndex = index;
            
            // Update dots
            dots.forEach((dot, i) => {
                if (i === index) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        }
        
        // Auto change every 30 seconds (30000 ms)
        setInterval(() => {
            let nextIndex = (currentIndex + 1) % slides.length;
            changeSlide(nextIndex);
        }, 30000);
        
        // Make dots clickable
        dots.forEach((dot, index) => {
            dot.addEventListener("click", () => {
                changeSlide(index);
            });
        });
    }
});
