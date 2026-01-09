class App {
    constructor() {
        this.isInitialized = false;
        this.modules = {};
    }

    init() {
        if (this.isInitialized) {
            console.warn('App already initialized');
            return;
        }

        console.log('🐾 Initializing Paws Welfare Foundation website...');

        try {
            // Initialize all modules
            this.initializeModules();
            
            // Setup global event listeners
            this.setupGlobalEvents();
            
            // Mark as initialized
            this.isInitialized = true;
            
            console.log('✅ Paws Welfare Foundation website initialized successfully');
        } catch (error) {
            console.error('❌ Error initializing application:', error);
        }
    }

    /**
     * Initialize all application modules
     */
    initializeModules() {
        // Initialize animation controller
        this.modules.animations = new AnimationController();
        console.log('✓ Animation controller initialized');

        // Initialize donation manager
        this.modules.donation = new DonationManager();
        console.log('✓ Donation manager initialized');
    }

    /**
     * Setup global event listeners
     */
    setupGlobalEvents() {
        // Handle page visibility changes
        on(document, 'visibilitychange', () => {
            if (document.hidden) {
                this.onPageHidden();
            } else {
                this.onPageVisible();
            }
        });

        // Handle window resize
        const handleResize = debounce(() => {
            this.onWindowResize();
        }, 250);
        
        on(window, 'resize', handleResize);

        // Handle page load complete
        on(window, 'load', () => {
            this.onPageLoad();
        });
    }

    /**
     * Called when page becomes hidden
     */
    onPageHidden() {
        console.log('Page hidden');
        // Pause animations, videos, etc.
    }

    /**
     * Called when page becomes visible
     */
    onPageVisible() {
        console.log('Page visible');
        // Resume animations, videos, etc.
    }

    /**
     * Called on window resize
     */
    onWindowResize() {
        const width = window.innerWidth;
        console.log(`Window resized: ${width}px`);
        
        // Handle responsive behavior if needed
        if (width < 768) {
            this.handleMobileView();
        } else if (width < 1024) {
            this.handleTabletView();
        } else {
            this.handleDesktopView();
        }
    }

    /**
     * Called when page finishes loading
     */
    onPageLoad() {
        console.log('✓ Page fully loaded');
    }

    /**
     * Handle mobile view specific behavior
     */
    handleMobileView() {
        console.log('Mobile view active');
    }

    /**
     * Handle tablet view specific behavior
     */
    handleTabletView() {
        console.log('Tablet view active');
    }

    /**
     * Handle desktop view specific behavior
     */
    handleDesktopView() {
        console.log('Desktop view active');
    }

    /**
     * Get a specific module
     * @param {string} moduleName - Name of the module
     * @returns {Object|null}
     */
    getModule(moduleName) {
        return this.modules[moduleName] || null;
    }

    /**
     * Cleanup and destroy app
     */
    destroy() {
        console.log('Destroying app...');
        this.isInitialized = false;
        this.modules = {};
    }
}

// Create app instance
const app = new App();

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    on(document, 'DOMContentLoaded', () => {
        app.init();
    });
} else {
    // DOM is already ready
    app.init();
}

// Export app instance for debugging
window.PawsWelfareFoundationApp = app;
