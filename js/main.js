// Main JavaScript functionality

document.addEventListener('DOMContentLoaded', function() {
    // Accessibility: Respect user's motion preferences
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    // Smooth scrolling for navigation links and CTA buttons
    const scrollLinks = document.querySelectorAll('a[href^="#"]');
    
    scrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navbar = document.querySelector('.navbar');
                const navbarHeight = navbar ? navbar.offsetHeight : 0;
                const offsetTop = targetSection.offsetTop - navbarHeight - 20; // Account for navbar and padding
                
                window.scrollTo({
                    top: Math.max(0, offsetTop), // Ensure we don't scroll to negative position
                    behavior: prefersReducedMotion ? 'auto' : 'smooth'
                });
                
                // Set focus to target section for screen readers
                if (targetSection) {
                    targetSection.setAttribute('tabindex', '-1');
                    targetSection.focus();
                    // Remove tabindex after focus to avoid affecting normal tab order
                    setTimeout(() => {
                        targetSection.removeAttribute('tabindex');
                    }, 100);
                }
                
                // Update URL hash without jumping
                if (history.pushState) {
                    history.pushState(null, null, targetId);
                }
            }
        });
    });
    
    // Enhanced active navigation highlighting with throttling
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-link');
    let isScrolling = false;
    
    function updateActiveNavigation() {
        if (isScrolling) return;
        
        let current = '';
        const scrollPosition = window.pageYOffset + 150; // Offset for better detection
        
        // Find the current section
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        // Handle edge case for hero section at top
        if (window.pageYOffset < 100) {
            current = 'hero';
        }
        
        // Update navigation highlighting
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    }
    
    // Throttled scroll event listener for better performance
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        
        scrollTimeout = setTimeout(() => {
            updateActiveNavigation();
        }, 10);
    });
    
    // Initial call to set active navigation on page load
    updateActiveNavigation();
    
    // Handle browser back/forward navigation
    window.addEventListener('popstate', function() {
        const hash = window.location.hash;
        if (hash) {
            const targetSection = document.querySelector(hash);
            if (targetSection) {
                const navbar = document.querySelector('.navbar');
                const navbarHeight = navbar ? navbar.offsetHeight : 0;
                const offsetTop = targetSection.offsetTop - navbarHeight - 20;
                
                window.scrollTo({
                    top: Math.max(0, offsetTop),
                    behavior: prefersReducedMotion ? 'auto' : 'smooth'
                });
            }
        }
    });
});    // Keyboard navigation enhancements
    function addKeyboardSupport() {
        // Add keyboard support for skill items
        const skillItems = document.querySelectorAll('.skill-item');
        skillItems.forEach(item => {
            item.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    // Trigger hover effect for keyboard users
                    this.classList.add('keyboard-focus');
                    setTimeout(() => {
                        this.classList.remove('keyboard-focus');
                    }, 200);
                }
            });
        });
        
        // Add keyboard support for project cards
        const projectCards = document.querySelectorAll('.project-card');
        projectCards.forEach(card => {
            card.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    // Announce project details for screen readers
                    const title = this.querySelector('.project-title')?.textContent;
                    const role = this.querySelector('.project-role')?.textContent;
                    const description = this.querySelector('.project-description')?.textContent;
                    
                    if (title && role && description) {
                        const announcement = `Project: ${title}. Role: ${role}. ${description}`;
                        announceToScreenReader(announcement);
                    }
                }
            });
        });
        
        // Add keyboard support for timeline items
        const timelineItems = document.querySelectorAll('.timeline-item');
        timelineItems.forEach(item => {
            item.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    // Expand/collapse timeline content for keyboard users
                    const content = this.querySelector('.timeline-content');
                    if (content) {
                        content.classList.toggle('expanded');
                    }
                }
            });
        });
    }
    
    // Screen reader announcements
    function announceToScreenReader(message) {
        const announcement = document.createElement('div');
        announcement.setAttribute('aria-live', 'polite');
        announcement.setAttribute('aria-atomic', 'true');
        announcement.className = 'sr-only';
        announcement.textContent = message;
        
        document.body.appendChild(announcement);
        
        // Remove after announcement
        setTimeout(() => {
            document.body.removeChild(announcement);
        }, 1000);
    }
    
    // Initialize keyboard support
    addKeyboardSupport();
    
    // Handle focus management for modal-like interactions
    function trapFocus(element) {
        const focusableElements = element.querySelectorAll(
            'a[href], button, textarea, input[type="text"], input[type="radio"], input[type="checkbox"], select, [tabindex]:not([tabindex="-1"])'
        );
        
        const firstFocusableElement = focusableElements[0];
        const lastFocusableElement = focusableElements[focusableElements.length - 1];
        
        element.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                if (e.shiftKey) {
                    if (document.activeElement === firstFocusableElement) {
                        lastFocusableElement.focus();
                        e.preventDefault();
                    }
                } else {
                    if (document.activeElement === lastFocusableElement) {
                        firstFocusableElement.focus();
                        e.preventDefault();
                    }
                }
            }
            
            if (e.key === 'Escape') {
                element.blur();
            }
        });
    }
    
    // Add ARIA live region for dynamic content updates
    const liveRegion = document.createElement('div');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.className = 'sr-only';
    liveRegion.id = 'live-region';
    document.body.appendChild(liveRegion);
    
    // Update active section announcement for screen readers
    function announceActiveSection(sectionName) {
        const liveRegion = document.getElementById('live-region');
        if (liveRegion && sectionName) {
            liveRegion.textContent = `Now viewing ${sectionName} section`;
        }
    }
    
    // Enhanced active navigation with screen reader support
    const originalUpdateActiveNavigation = updateActiveNavigation;
    updateActiveNavigation = function() {
        originalUpdateActiveNavigation();
        
        // Announce section changes to screen readers
        const activeNavItem = document.querySelector('.nav-link.active');
        if (activeNavItem) {
            const sectionName = activeNavItem.textContent.trim();
            announceActiveSection(sectionName);
        }
    };