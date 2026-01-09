
/**
 * Query selector helper
 * @param {string} selector - CSS selector
 * @returns {Element} DOM element
 */
const $ = (selector) => document.querySelector(selector);

/**
 * Query selector all helper
 * @param {string} selector - CSS selector
 * @returns {NodeList} NodeList of DOM elements
 */
const $$ = (selector) => document.querySelectorAll(selector);

/**
 * Add event listener helper
 * @param {Element} element - DOM element
 * @param {string} event - Event type
 * @param {Function} handler - Event handler function
 */
const on = (element, event, handler) => {
    if (element) {
        element.addEventListener(event, handler);
    }
};

/**
 * Add class to element
 * @param {Element} element - DOM element
 * @param {string} className - Class name to add
 */
const addClass = (element, className) => {
    if (element) {
        element.classList.add(className);
    }
};

/**
 * Remove class from element
 * @param {Element} element - DOM element
 * @param {string} className - Class name to remove
 */
const removeClass = (element, className) => {
    if (element) {
        element.classList.remove(className);
    }
};

/**
 * Toggle class on element
 * @param {Element} element - DOM element
 * @param {string} className - Class name to toggle
 */
const toggleClass = (element, className) => {
    if (element) {
        element.classList.toggle(className);
    }
};

/**
 * Check if element has class
 * @param {Element} element - DOM element
 * @param {string} className - Class name to check
 * @returns {boolean}
 */
const hasClass = (element, className) => {
    return element ? element.classList.contains(className) : false;
};

/**
 * Smooth scroll to element
 * @param {string} selector - CSS selector of target element
 */
const smoothScrollTo = (selector) => {
    const target = $(selector);
    if (target) {
        target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
};

/**
 * Format number with commas
 * @param {number} num - Number to format
 * @returns {string} Formatted number
 */
const formatNumber = (num) => {
    return num.toLocaleString();
};

/**
 * Debounce function
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

/**
 * Throttle function
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} Throttled function
 */
const throttle = (func, limit) => {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
};

/**
 * Check if element is in viewport
 * @param {Element} element - DOM element to check
 * @returns {boolean}
 */
const isInViewport = (element) => {
    if (!element) return false;
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
};

/**
 * Get scroll position
 * @returns {number} Current scroll position
 */
const getScrollPosition = () => {
    return window.pageYOffset || document.documentElement.scrollTop;
};
