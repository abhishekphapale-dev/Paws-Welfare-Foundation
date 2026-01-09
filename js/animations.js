class AnimationController {
    constructor() {
        this.navbar = $('#navbar');
        this.lastScroll = 0;
        this.countersAnimated = false;
        
        this.init();
    }
    init() {
        this.setupScrollAnimations();
        this.setupNavbarBehavior();
        this.setupSmoothScrolling();
        this.setupCounterAnimation();
    }
    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    addClass(entry.target, 'visible');
                }
            });
        }, observerOptions);
        // Observe all elements with fade-in class
        $$('.fade-in').forEach(element => {
            observer.observe(element);
        });
    }
    setupNavbarBehavior() {
        const handleScroll = throttle(() => {
            const currentScroll = getScrollPosition();
            
            // Hide navbar when scrolling down, show when scrolling up
            if (currentScroll > this.lastScroll && currentScroll > 100) {
                addClass(this.navbar, 'hidden');
            } else {
                removeClass(this.navbar, 'hidden');
            }
            
            this.lastScroll = currentScroll;
        }, 100)
        on(window, 'scroll', handleScroll);
    }
    setupSmoothScrolling() {
        $$('a[href^="#"]').forEach(anchor => {
            on(anchor, 'click', (e) => {
                e.preventDefault();
                const targetId = anchor.getAttribute('href');
                if (targetId && targetId !== '#') {
                    smoothScrollTo(targetId);
                }
            });
        });
    }
    setupCounterAnimation() {
        const impactSection = $('.impact');
        if (!impactSection) return;
        const observerOptions = {
            threshold: 0.5
        };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.countersAnimated) {
                    this.animateCounters();
                    this.countersAnimated = true;
                }
            });
        }, observerOptions);
        observer.observe(impactSection);
    }
    animateCounters() {
        const counters = $$('.impact-number');
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60fps
            let current = 0;
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.textContent = formatNumber(Math.floor(current));
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = formatNumber(target);
                }
            };
            updateCounter();
        });
    }
}
let animationController;
