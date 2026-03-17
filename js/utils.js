/**
 * Utility Functions
 * Common utilities for the TeamFlow Pro application
 */

/**
 * Form validation utilities
 */
const FormValidation = {
  /**
   * Validate email format
   * @param {string} email - Email to validate
   * @returns {boolean}
   */
  validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  /**
   * Validate phone number (basic validation)
   * @param {string} phone - Phone number to validate
   * @returns {boolean}
   */
  validatePhone(phone) {
    const phoneRegex = /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,9}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  },

  /**
   * Validate URL format
   * @param {string} url - URL to validate
   * @returns {boolean}
   */
  validateURL(url) {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  },

  /**
   * Show form error message
   * @param {HTMLElement} field - Input field element
   * @param {string} message - Error message
   */
  showError(field, message) {
    // Remove existing error
    this.clearError(field);

    // Add error class
    field.classList.add('border-error', 'focus:ring-error');

    // Create error message element
    const errorElement = document.createElement('p');
    errorElement.className = 'text-error text-sm mt-1';
    errorElement.textContent = message;
    errorElement.setAttribute('data-error', 'true');
    field.parentNode.appendChild(errorElement);
  },

  /**
   * Clear form error
   * @param {HTMLElement} field - Input field element
   */
  clearError(field) {
    field.classList.remove('border-error', 'focus:ring-error');
    const errorElement = field.parentNode.querySelector('[data-error="true"]');
    if (errorElement) {
      errorElement.remove();
    }
  },

  /**
   * Show success message
   * @param {HTMLElement} container - Container element
   * @param {string} message - Success message
   */
  showSuccess(container, message) {
    const successElement = document.createElement('div');
    successElement.className = 'bg-success-50 border border-success text-success px-4 py-3 rounded-lg mb-4';
    successElement.innerHTML = `
      <div class="flex items-center">
        <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
        </svg>
        <span>${message}</span>
      </div>
    `;
    container.insertBefore(successElement, container.firstChild);

    // Auto-remove after 5 seconds
    setTimeout(() => {
      successElement.remove();
    }, 5000);
  }
};

/**
 * Smooth scroll utilities
 */
const SmoothScroll = {
  /**
   * Initialize smooth scroll for anchor links
   */
  init() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }
};

/**
 * Mobile menu utilities
 */
const MobileMenu = {
  /**
   * Toggle mobile menu
   * @param {string} menuId - ID of menu element
   */
  toggle(menuId = 'mobileMenu') {
    const menu = document.getElementById(menuId);
    if (menu) {
      menu.classList.toggle('hidden');
      // Prevent body scroll when menu is open
      if (!menu.classList.contains('hidden')) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = 'auto';
      }
    }
  },

  /**
   * Close mobile menu
   * @param {string} menuId - ID of menu element
   */
  close(menuId = 'mobileMenu') {
    const menu = document.getElementById(menuId);
    if (menu) {
      menu.classList.add('hidden');
      document.body.style.overflow = 'auto';
    }
  }
};

/**
 * Animation utilities
 */
const Animation = {
  /**
   * Initialize scroll reveal animations
   */
  initScrollReveal() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document.querySelectorAll('.scroll-reveal').forEach(el => {
      observer.observe(el);
    });
  }
};

// Initialize utilities on page load
document.addEventListener('DOMContentLoaded', () => {
  SmoothScroll.init();
  Animation.initScrollReveal();
});

