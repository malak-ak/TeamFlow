/**
 * Shared Components
 * Navigation and Footer components for consistent use across pages
 */

/**
 * Render navigation header
 * @param {string} currentPage - Current page identifier
 * @returns {string} - HTML string for navigation
 */
function renderNavigation(currentPage = '') {
  const isAuthenticated = typeof Auth !== 'undefined' && Auth.isAuthenticated();
  const user = typeof Auth !== 'undefined' ? Auth.getUser() : null;

  const navItems = [
    { href: 'homepage.html', label: 'Home', id: 'home' },
    { href: 'platform_overview.html', label: 'Platform', id: 'platform' },
    { href: 'solutions_by_industry.html', label: 'Solutions', id: 'solutions' },
    { href: 'resources_and_learning.html', label: 'Resources', id: 'resources' },
    { href: 'contact_and_demo.html', label: 'Contact', id: 'contact' }
  ];

  const activeClass = (pageId) => currentPage === pageId ? 'text-primary font-medium' : 'text-text-secondary hover:text-primary transition-quick';

  return `
    <header class="bg-white shadow-sm border-b border-secondary-200 sticky top-0 z-50">
      <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <!-- Logo -->
          <div class="flex items-center">
            <a href="homepage.html" class="flex items-center">
              <svg class="h-8 w-8 text-primary mr-3" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
              <span class="text-xl font-semibold text-text-primary">TeamFlow Pro</span>
            </a>
          </div>

          <!-- Desktop Navigation -->
          <div class="hidden md:flex items-center space-x-8">
            ${navItems.map(item => `
              <a href="${item.href}" class="${activeClass(item.id)}">${item.label}</a>
            `).join('')}
            ${isAuthenticated ? `
              <a href="dashboard.html" class="text-text-secondary hover:text-primary transition-quick">Dashboard</a>
              <button onclick="Auth.logout()" class="btn-secondary" data-auth="logout">Logout</button>
            ` : `
              <a href="login.html" class="text-text-secondary hover:text-primary transition-quick" data-auth="login">Login</a>
              <a href="signup.html" class="btn-primary" data-auth="login">Sign Up</a>
            `}
          </div>

          <!-- Mobile Menu Button -->
          <button class="md:hidden p-2 rounded-lg hover:bg-secondary-100 focus:outline-none focus:ring-2 focus:ring-primary-500" 
                  onclick="MobileMenu.toggle()" 
                  aria-label="Toggle menu">
            <svg class="h-6 w-6 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>
        </div>

        <!-- Mobile Navigation -->
        <div id="mobileMenu" class="hidden md:hidden pb-4">
          <div class="flex flex-col space-y-3">
            ${navItems.map(item => `
              <a href="${item.href}" class="${activeClass(item.id)} py-2" onclick="MobileMenu.close()">${item.label}</a>
            `).join('')}
            ${isAuthenticated ? `
              <a href="dashboard.html" class="text-text-secondary hover:text-primary transition-quick py-2" onclick="MobileMenu.close()">Dashboard</a>
              <button onclick="Auth.logout()" class="btn-secondary w-full text-center mt-4" data-auth="logout">Logout</button>
            ` : `
              <a href="login.html" class="text-text-secondary hover:text-primary transition-quick py-2" data-auth="login" onclick="MobileMenu.close()">Login</a>
              <a href="signup.html" class="btn-primary w-full text-center mt-4" data-auth="login" onclick="MobileMenu.close()">Sign Up</a>
            `}
          </div>
        </div>
      </nav>
    </header>
  `;
}

/**
 * Render footer
 * @returns {string} - HTML string for footer
 */
function renderFooter() {
  const currentYear = new Date().getFullYear();

  return `
    <footer class="bg-secondary-800 text-white py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid md:grid-cols-4 gap-8">
          <!-- Company Info -->
          <div>
            <div class="flex items-center mb-4">
              <svg class="h-8 w-8 text-primary mr-3" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
              <span class="text-xl font-semibold">TeamFlow Pro</span>
            </div>
            <p class="text-secondary-300 mb-4">
              Transform your workforce complexity into a competitive advantage.
            </p>
            <div class="flex space-x-4">
              <a href="javascript:void(0)" class="text-secondary-400 hover:text-white transition-colors" aria-label="Twitter">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </a>
              <a href="javascript:void(0)" class="text-secondary-400 hover:text-white transition-colors" aria-label="LinkedIn">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>

          <!-- Product -->
          <div>
            <h3 class="font-semibold mb-4">Product</h3>
            <ul class="space-y-2 text-secondary-300">
              <li><a href="platform_overview.html" class="hover:text-white transition-colors">Features</a></li>
              <li><a href="solutions_by_industry.html" class="hover:text-white transition-colors">Solutions</a></li>
              <li><a href="javascript:void(0)" class="hover:text-white transition-colors">Integrations</a></li>
              <li><a href="javascript:void(0)" class="hover:text-white transition-colors">Security</a></li>
            </ul>
          </div>

          <!-- Resources -->
          <div>
            <h3 class="font-semibold mb-4">Resources</h3>
            <ul class="space-y-2 text-secondary-300">
              <li><a href="resources_and_learning.html" class="hover:text-white transition-colors">Documentation</a></li>
              <li><a href="customer_stories.html" class="hover:text-white transition-colors">Testimonials</a></li>
              <li><a href="javascript:void(0)" class="hover:text-white transition-colors">Blog</a></li>
              <li><a href="javascript:void(0)" class="hover:text-white transition-colors">Support</a></li>
            </ul>
          </div>

          <!-- Company -->
          <div>
            <h3 class="font-semibold mb-4">Company</h3>
            <ul class="space-y-2 text-secondary-300">
              <li><a href="javascript:void(0)" class="hover:text-white transition-colors">About</a></li>
              <li><a href="contact_and_demo.html" class="hover:text-white transition-colors">Contact</a></li>
              <li><a href="javascript:void(0)" class="hover:text-white transition-colors">Careers</a></li>
              <li><a href="javascript:void(0)" class="hover:text-white transition-colors">Partners</a></li>
            </ul>
          </div>
        </div>

        <div class="border-t border-secondary-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p class="text-secondary-400 text-sm">
            © ${currentYear} TeamFlow Pro. All rights reserved.
          </p>
          <div class="flex space-x-6 mt-4 md:mt-0">
            <a href="javascript:void(0)" class="text-secondary-400 hover:text-white text-sm transition-colors">Privacy</a>
            <a href="javascript:void(0)" class="text-secondary-400 hover:text-white text-sm transition-colors">Terms</a>
            <a href="javascript:void(0)" class="text-secondary-400 hover:text-white text-sm transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  `;
}

