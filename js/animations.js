// Animation JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Respect user's motion preferences
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    // Enhanced typing animation for hero tagline
    const typingElement = document.querySelector('.typing-animation');
    
    if (typingElement && !prefersReducedMotion) {
        const text = typingElement.textContent.trim();
        typingElement.textContent = '';
        typingElement.style.borderRight = '2px solid var(--color-accent-cyan)';
        typingElement.style.minHeight = '1.5em';
        
        // Add aria-label for screen readers
        typingElement.setAttribute('aria-label', text);
        
        let i = 0;
        let isDeleting = false;
        let currentText = '';
        
        const typeWriter = () => {
            if (!isDeleting && i < text.length) {
                currentText += text.charAt(i);
                typingElement.textContent = currentText;
                i++;
                setTimeout(typeWriter, 100 + Math.random() * 50); // Variable typing speed
            } else if (!isDeleting && i === text.length) {
                // Pause at the end, then start blinking cursor
                setTimeout(() => {
                    startBlinkingCursor();
                }, 2000);
            }
        };
        
        const startBlinkingCursor = () => {
            let visible = true;
            const blink = () => {
                typingElement.style.borderRight = visible ? 'none' : '2px solid var(--color-accent-cyan)';
                visible = !visible;
            };
            
            // Blink cursor for a few seconds
            const blinkInterval = setInterval(blink, 500);
            setTimeout(() => {
                clearInterval(blinkInterval);
                typingElement.style.borderRight = 'none';
            }, 3000);
        };
        
        // Start typing animation after hero section is visible
        setTimeout(typeWriter, 1500);
    } else if (typingElement && prefersReducedMotion) {
        // For users who prefer reduced motion, show text immediately
        typingElement.style.opacity = '1';
        typingElement.setAttribute('aria-label', typingElement.textContent.trim());
    }
    
    // Enhanced button hover effects with ripple animation
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        // Add ripple effect on click
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
                z-index: 1;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Enhanced profile image hover effect with rotation
    const profileImage = document.querySelector('.profile-image');
    if (profileImage) {
        profileImage.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05) rotate(5deg)';
            this.style.boxShadow = '0 15px 40px rgba(59, 130, 246, 0.4)';
        });
        
        profileImage.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
            this.style.boxShadow = '0 10px 30px rgba(59, 130, 246, 0.3)';
        });
    }
    
    // Comprehensive scroll-triggered animations using Intersection Observer
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const animateOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Special handling for different element types
                if (entry.target.classList.contains('skill-category')) {
                    animateSkillItems(entry.target);
                } else if (entry.target.classList.contains('project-card')) {
                    animateProjectCard(entry.target);
                } else if (entry.target.classList.contains('timeline-item')) {
                    animateTimelineItem(entry.target);
                } else if (entry.target.classList.contains('contact-item')) {
                    animateContactItem(entry.target);
                }
            }
        });
    }, observerOptions);
    
    // Observe all sections and key elements for scroll animations
    const sectionsToAnimate = document.querySelectorAll('section');
    const skillCategories = document.querySelectorAll('.skill-category');
    const projectCardsForAnimation = document.querySelectorAll('.project-card');
    const timelineItemsForAnimation = document.querySelectorAll('.timeline-item');
    const contactItemsForAnimation = document.querySelectorAll('.contact-item');
    
    [...sectionsToAnimate, ...skillCategories, ...projectCardsForAnimation, ...timelineItemsForAnimation, ...contactItemsForAnimation].forEach(element => {
        animateOnScroll.observe(element);
    });
    
    // Animate skill items with staggered delay
    function animateSkillItems(category) {
        const skillItems = category.querySelectorAll('.skill-item');
        skillItems.forEach((item, index) => {
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0) scale(1)';
            }, index * 100);
        });
    }
    
    // Animate project cards with slide-in effect
    function animateProjectCard(card) {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
        
        // Animate tech tags
        const techTags = card.querySelectorAll('.tech-tag');
        techTags.forEach((tag, index) => {
            setTimeout(() => {
                tag.style.opacity = '1';
                tag.style.transform = 'translateY(0) scale(1)';
            }, 200 + index * 50);
        });
    }
    
    // Animate timeline items with slide-in from left
    function animateTimelineItem(item) {
        item.style.opacity = '1';
        item.style.transform = 'translateX(0)';
        
        const responsibilities = item.querySelectorAll('.timeline-responsibilities li');
        responsibilities.forEach((li, index) => {
            setTimeout(() => {
                li.style.opacity = '1';
                li.style.transform = 'translateX(0)';
            }, 300 + index * 100);
        });
    }
    
    // Animate contact items with bounce effect
    function animateContactItem(item) {
        item.style.opacity = '1';
        item.style.transform = 'translateY(0) scale(1)';
    }
    
    // Enhanced skill item interactions with wave effect
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach((item, index) => {
        // Initial state for animation
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px) scale(0.8)';
        item.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        
        item.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.skill-icon');
            const name = this.querySelector('.skill-name');
            
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(10deg)';
                icon.style.color = 'var(--color-accent-cyan)';
            }
            
            if (name) {
                name.style.color = 'var(--color-text-primary)';
                name.style.transform = 'translateY(-2px)';
            }
            
            // Add pulse effect
            this.style.animation = 'pulse 0.6s ease-in-out';
        });
        
        item.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.skill-icon');
            const name = this.querySelector('.skill-name');
            
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
                icon.style.color = 'var(--color-accent-blue)';
            }
            
            if (name) {
                name.style.color = 'var(--color-text-secondary)';
                name.style.transform = 'translateY(0)';
            }
            
            this.style.animation = '';
        });
    });
    
    // Enhanced project card interactions with 3D tilt effect
    const projectCardsInteractive = document.querySelectorAll('.project-card');
    projectCardsInteractive.forEach(card => {
        // Initial state for animation
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        
        // Initialize tech tags
        const techTags = card.querySelectorAll('.tech-tag');
        techTags.forEach(tag => {
            tag.style.opacity = '0';
            tag.style.transform = 'translateY(20px) scale(0.8)';
            tag.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
        });
        
        card.addEventListener('mouseenter', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            this.style.transform = `translateY(-10px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
            this.style.boxShadow = '0 20px 50px rgba(59, 130, 246, 0.3)';
            
            const title = this.querySelector('.project-title');
            const description = this.querySelector('.project-description');
            const duration = this.querySelector('.project-duration');
            const techTags = this.querySelectorAll('.tech-tag');
            
            if (title) {
                title.style.color = 'var(--color-accent-cyan)';
                title.style.transform = 'translateY(-2px)';
            }
            
            if (description) {
                description.style.color = 'var(--color-text-primary)';
            }
            
            if (duration) {
                duration.style.transform = 'scale(1.05) translateY(-2px)';
                duration.style.backgroundColor = 'rgba(6, 182, 212, 0.2)';
                duration.style.borderColor = 'var(--color-accent-cyan)';
            }
            
            techTags.forEach((tag, index) => {
                setTimeout(() => {
                    tag.style.backgroundColor = 'rgba(59, 130, 246, 0.2)';
                    tag.style.borderColor = 'rgba(59, 130, 246, 0.5)';
                    tag.style.transform = 'translateY(-3px) scale(1.05)';
                }, index * 50);
            });
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-8px) rotateX(0deg) rotateY(0deg) scale(1)';
            this.style.boxShadow = '0 15px 40px rgba(59, 130, 246, 0.2)';
            
            const title = this.querySelector('.project-title');
            const description = this.querySelector('.project-description');
            const duration = this.querySelector('.project-duration');
            const techTags = this.querySelectorAll('.tech-tag');
            
            if (title) {
                title.style.color = 'var(--color-text-primary)';
                title.style.transform = 'translateY(0)';
            }
            
            if (description) {
                description.style.color = 'var(--color-text-secondary)';
            }
            
            if (duration) {
                duration.style.transform = 'scale(1) translateY(0)';
                duration.style.backgroundColor = 'rgba(6, 182, 212, 0.1)';
                duration.style.borderColor = 'rgba(6, 182, 212, 0.2)';
            }
            
            techTags.forEach(tag => {
                tag.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
                tag.style.borderColor = 'rgba(59, 130, 246, 0.2)';
                tag.style.transform = 'translateY(0) scale(1)';
            });
        });
        
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 15;
            const rotateY = (centerX - x) / 15;
            
            this.style.transform = `translateY(-10px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });
    });
    
    // Enhanced timeline item animations
    const timelineItemsInteractive = document.querySelectorAll('.timeline-item');
    timelineItemsInteractive.forEach((item, index) => {
        // Initial state
        item.style.opacity = '0';
        item.style.transform = 'translateX(-50px)';
        item.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        
        // Initialize responsibility items
        const responsibilities = item.querySelectorAll('.timeline-responsibilities li');
        responsibilities.forEach(li => {
            li.style.opacity = '0';
            li.style.transform = 'translateX(-20px)';
            li.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    });
    
    // Enhanced contact item animations
    const contactItemsInteractive = document.querySelectorAll('.contact-item');
    contactItemsInteractive.forEach((item, index) => {
        // Initial state
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px) scale(0.9)';
        item.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    });
    
    // Social links hover animation
    const socialLinks = document.querySelectorAll('.social-link, .footer-social-link');
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.1) rotate(10deg)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1) rotate(0deg)';
        });
    });
    
    // Parallax effect for hero section
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            heroSection.style.transform = `translateY(${rate}px)`;
        });
    }
    
    // Add floating animation to profile image
    if (profileImage) {
        profileImage.style.animation = 'float 6s ease-in-out infinite';
    }
});