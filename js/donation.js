class DonationManager {
    constructor() {
        this.amountOptions = $$('.amount-option');
        this.customAmountInput = $('#customAmount');
        this.donateBtn = $('#donateBtn');
        this.successMessage = $('#successMessage');
        this.overlay = $('#overlay');
        this.closeSuccessBtn = $('#closeSuccess');
        this.selectedAmount = null;

        this.init();
    }

    init() {
        this.setupAmountSelection();
        this.setupCustomAmount();
        this.setupDonationSubmit();
        this.setupModalControls();
    }

    setupAmountSelection() {
        this.amountOptions.forEach(option => {
            on(option, 'click', () => {
                this.selectAmount(option);
            });
        });
    }

    /**
     * Select a donation amount
     * @param {Element} selectedOption - Selected amount option element
     */
    selectAmount(selectedOption) {
        // Remove selected class from all options
        this.amountOptions.forEach(option => {
            removeClass(option, 'selected');
        });

        // Add selected class to clicked option
        addClass(selectedOption, 'selected');
        
        // Store selected amount
        this.selectedAmount = selectedOption.dataset.amount;
        
        // Clear custom amount input
        if (this.customAmountInput) {
            this.customAmountInput.value = '';
        }
    }

    /**
     * Setup custom amount input
     */
    setupCustomAmount() {
        if (!this.customAmountInput) return;

        on(this.customAmountInput, 'input', () => {
            // Remove selected class from all preset amounts
            this.amountOptions.forEach(option => {
                removeClass(option, 'selected');
            });
            
            // Update selected amount to custom value
            this.selectedAmount = this.customAmountInput.value;
        });
    }

    /**
     * Setup donation submission
     */
    setupDonationSubmit() {
        if (!this.donateBtn) return;

        on(this.donateBtn, 'click', () => {
            this.processDonation();
        });
    }

    /**
     * Process donation
     */
    processDonation() {
        const amount = this.customAmountInput?.value || this.selectedAmount;
        
        if (this.validateAmount(amount)) {
            this.showSuccessMessage();
            this.resetForm();
        } else {
            this.showError('Please select or enter a donation amount.');
        }
    }

    /**
     * Validate donation amount
     * @param {string|number} amount - Amount to validate
     * @returns {boolean}
     */
    validateAmount(amount) {
        return amount && parseFloat(amount) > 0;
    }

    /**
     * Show success message modal
     */
    showSuccessMessage() {
        addClass(this.overlay, 'show');
        addClass(this.successMessage, 'show');
    }

    /**
     * Hide success message modal
     */
    hideSuccessMessage() {
        removeClass(this.overlay, 'show');
        removeClass(this.successMessage, 'show');
    }

    /**
     * Setup modal controls
     */
    setupModalControls() {
        // Close button
        if (this.closeSuccessBtn) {
            on(this.closeSuccessBtn, 'click', () => {
                this.hideSuccessMessage();
            });
        }

        // Overlay click
        if (this.overlay) {
            on(this.overlay, 'click', () => {
                this.hideSuccessMessage();
            });
        }

        // Escape key
        on(document, 'keydown', (e) => {
            if (e.key === 'Escape' && hasClass(this.successMessage, 'show')) {
                this.hideSuccessMessage();
            }
        });
    }

    /**
     * Reset donation form
     */
    resetForm() {
        // Clear all selections
        this.amountOptions.forEach(option => {
            removeClass(option, 'selected');
        });
        
        // Clear custom amount
        if (this.customAmountInput) {
            this.customAmountInput.value = '';
        }
        
        // Reset selected amount
        this.selectedAmount = null;
    }

    /**
     * Show error message
     * @param {string} message - Error message to display
     */
    showError(message) {
        alert(message);
        // In a production app, you'd use a custom modal or toast notification
    }

    /**
     * Get current donation amount
     * @returns {number|null}
     */
    getCurrentAmount() {
        const amount = this.customAmountInput?.value || this.selectedAmount;
        return amount ? parseFloat(amount) : null;
    }

    /**
     * Set donation amount programmatically
     * @param {number} amount - Amount to set
     */
    setAmount(amount) {
        if (this.customAmountInput) {
            this.customAmountInput.value = amount;
            this.selectedAmount = amount;
            
            // Clear preset selections
            this.amountOptions.forEach(option => {
                removeClass(option, 'selected');
            });
        }
    }
}

// Initialize donation manager
let donationManager;
