/**
 * Authentication Module
 * Handles user authentication using localStorage
 */

const AUTH_STORAGE_KEY = 'teamflow_user';
const AUTH_TOKEN_KEY = 'teamflow_token';

/**
 * User authentication state management
 */
const Auth = {
  /**
   * Check if user is authenticated
   * @returns {boolean}
   */
  isAuthenticated() {
    const user = this.getUser();
    const token = this.getToken();
    return !!(user && token);
  },

  /**
   * Get current user from localStorage
   * @returns {Object|null}
   */
  getUser() {
    try {
      const userData = localStorage.getItem(AUTH_STORAGE_KEY);
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      console.error('Error getting user data:', error);
      return null;
    }
  },

  /**
   * Get authentication token
   * @returns {string|null}
   */
  getToken() {
    return localStorage.getItem(AUTH_TOKEN_KEY);
  },

  /**
   * Register a new user
   * @param {Object} userData - User registration data
   * @returns {Object} - Result with success status and message
   */
  register(userData) {
    try {
      // Validate required fields
      if (!userData.email || !userData.password || !userData.name) {
        return { success: false, message: 'All required fields must be filled' };
      }

      // Validate email format
      if (!this.validateEmail(userData.email)) {
        return { success: false, message: 'Invalid email format' };
      }

      // Validate password strength
      const passwordValidation = this.validatePassword(userData.password);
      if (!passwordValidation.valid) {
        return { success: false, message: passwordValidation.message };
      }

      // Check if user already exists
      const existingUsers = this.getAllUsers();
      if (existingUsers.find(u => u.email === userData.email)) {
        return { success: false, message: 'Email already registered' };
      }

      // Create user object
      const user = {
        id: Date.now().toString(),
        name: userData.name,
        email: userData.email,
        createdAt: new Date().toISOString()
      };

      // Save user to localStorage
      existingUsers.push(user);
      localStorage.setItem('teamflow_users', JSON.stringify(existingUsers));

      // Auto-login after registration
      this.login(userData.email, userData.password);

      return { success: true, message: 'Registration successful!', user };
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, message: 'Registration failed. Please try again.' };
    }
  },

  /**
   * Login user
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {Object} - Result with success status and message
   */
  login(email, password) {
    try {
      // Validate input
      if (!email || !password) {
        return { success: false, message: 'Email and password are required' };
      }

      // Get user from stored users
      const users = this.getAllUsers();
      const user = users.find(u => u.email === email);

      // For demo purposes, accept any password if user exists
      // In production, this would verify against hashed password
      if (!user) {
        return { success: false, message: 'Invalid email or password' };
      }

      // Generate token (simple demo token)
      const token = `token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

      // Save auth data
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
      localStorage.setItem(AUTH_TOKEN_KEY, token);

      return { success: true, message: 'Login successful!', user, token };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, message: 'Login failed. Please try again.' };
    }
  },

  /**
   * Logout user
   */
  logout() {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    localStorage.removeItem(AUTH_TOKEN_KEY);
    window.location.href = '../pages/login.html';
  },

  /**
   * Get all registered users (for demo purposes)
   * @returns {Array}
   */
  getAllUsers() {
    try {
      const usersData = localStorage.getItem('teamflow_users');
      return usersData ? JSON.parse(usersData) : [];
    } catch (error) {
      console.error('Error getting users:', error);
      return [];
    }
  },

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
   * Validate password strength
   * @param {string} password - Password to validate
   * @returns {Object} - Validation result
   */
  validatePassword(password) {
    if (password.length < 8) {
      return { valid: false, message: 'Password must be at least 8 characters long' };
    }
    if (!/[A-Z]/.test(password)) {
      return { valid: false, message: 'Password must contain at least one uppercase letter' };
    }
    if (!/[a-z]/.test(password)) {
      return { valid: false, message: 'Password must contain at least one lowercase letter' };
    }
    if (!/[0-9]/.test(password)) {
      return { valid: false, message: 'Password must contain at least one number' };
    }
    return { valid: true };
  }
};

/**
 * Navigation utilities
 */
const Navigation = {
  /**
   * Update navigation based on auth state
   */
  updateNavigation() {
    const isAuthenticated = Auth.isAuthenticated();
    const user = Auth.getUser();

    // Update login/logout links
    const loginLinks = document.querySelectorAll('[data-auth="login"]');
    const logoutLinks = document.querySelectorAll('[data-auth="logout"]');
    const userGreeting = document.querySelector('[data-auth="greeting"]');

    loginLinks.forEach(link => {
      link.style.display = isAuthenticated ? 'none' : 'inline-block';
    });

    logoutLinks.forEach(link => {
      link.style.display = isAuthenticated ? 'inline-block' : 'none';
    });

    if (userGreeting && isAuthenticated && user) {
      userGreeting.textContent = `Hello, ${user.name}`;
      userGreeting.style.display = 'inline-block';
    } else if (userGreeting) {
      userGreeting.style.display = 'none';
    }
  },

  /**
   * Require authentication for protected pages
   */
  requireAuth() {
    if (!Auth.isAuthenticated()) {
      window.location.href = '../pages/login.html';
      return false;
    }
    return true;
  },

  /**
   * Redirect to dashboard if already authenticated
   */
  redirectIfAuthenticated() {
    if (Auth.isAuthenticated()) {
      window.location.href = '../pages/dashboard.html';
    }
  }
};

// Initialize navigation on page load
document.addEventListener('DOMContentLoaded', () => {
  Navigation.updateNavigation();
});

