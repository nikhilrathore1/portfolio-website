// Modern Portfolio Website JavaScript - 2025
class PortfolioApp {
    constructor() {
        this.projects = [];
        this.categories = [];
        this.currentFilter = 'all';
        this.isMenuOpen = false;
        this.isDarkTheme = true;
        this.reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        this.initLoading();
        this.init();
    }

    initLoading() {
        const screen = document.getElementById('loading-screen');
        if (!screen || this.reduceMotion || location.hash) {
            screen?.remove();
            return;
        }

        // Match the last welcome word without waiting for images or external assets.
        screen.hidden = false;
        document.body.classList.add('loading');
        setTimeout(() => {
            document.body.classList.remove('loading');
            this.delayLandingAnimations();
            screen.classList.add('fade-out');
            setTimeout(() => screen.remove(), 400);
        }, 1350);
    }

    delayLandingAnimations() {
        // Start hero animations immediately with faster sequence
        const heroElements = document.querySelectorAll('.hero-title, .hero-subtitle, .hero-description, .hero-actions, .hero-image');

        heroElements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease'; // Faster transitions

            // Trigger animation with shorter delays
            setTimeout(() => {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, index * 100); // Reduced from 200ms to 100ms between elements
        });

        // Start floating cards animation earlier
        const floatingCards = document.querySelectorAll('.floating-card');
        floatingCards.forEach((card, index) => {
            card.style.animationDelay = `${0.3 + (index * 0.2)}s`; // Start much earlier
        });

        // Show scroll indicator earlier
        const scrollIndicator = document.querySelector('.scroll-indicator');
        if (scrollIndicator) {
            scrollIndicator.style.opacity = '0';
            scrollIndicator.style.transform = 'translateY(20px) translateX(-50%)'; // X-50% centered
            scrollIndicator.style.transition = 'opacity 0.5s ease, transform 0.5s ease';

            setTimeout(() => {
                scrollIndicator.style.opacity = '1';
                scrollIndicator.style.transform = 'translateY(0) translateX(-50%)';

            }, 800); // Reduced from 2000ms to 800ms
        }
    }

    async init() {
        this.setupEventListeners();
        this.initTheme();
        if (!this.reduceMotion) this.initTypingEffect();
        this.initScrollAnimations();
        if (!this.reduceMotion) this.initParallax();
        this.initActiveNavigation();
        this.updateNavbar();
        this.initAdvancedFeatures();
        this.setCurrentYear();
        await this.loadProjects();
        this.renderFilterButtons();
        this.renderProjects();
    }

    setupEventListeners() {
        // Navigation
        document.addEventListener('click', (e) => {
            const link = e.target.closest('.nav-link[href^="#"]');
            if (link) {
                e.preventDefault();
                const targetId = link.hash.slice(1);

                // Close mobile menu if it's open when a nav link is clicked
                if (this.isMenuOpen) {
                    this.toggleMobileMenu();
                }

                // Special handling for home link - scroll to top
                if (targetId === 'home') {
                    this.scrollToTop();
                } else {
                    this.scrollToSection(targetId);
                }
            }
        });

        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }

        // Mobile menu toggle
        const mobileMenuToggle = document.getElementById('mobileMenuToggle');
        if (mobileMenuToggle) {
            mobileMenuToggle.addEventListener('click', () => this.toggleMobileMenu());
        }

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && this.isMenuOpen) {
                this.toggleMobileMenu();
                mobileMenuToggle?.focus();
            }
        });

        // Contact form
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => this.handleContactForm(e));
        }

        // Scroll events
        window.addEventListener('scroll', () => {
            this.updateNavbar();
            this.updateParallax();
            this.updateActiveNavigation();
        });

        // Window resize
        window.addEventListener('resize', () => {
            this.handleResize();
        });
    }

    scrollToSection(targetId) {
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = targetElement.offsetTop - navHeight - 20;

            // Update active nav link immediately
            const navLinks = document.querySelectorAll('.nav-link');
            navLinks.forEach(link => link.classList.remove('active'));

            const activeLink = document.querySelector(`.nav-link[href="#${targetId}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }

            window.scrollTo({
                top: targetPosition,
                behavior: this.reduceMotion ? 'instant' : 'smooth'
            });
        }
    }

    scrollToTop() {
        // Update active nav link to home immediately
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => link.classList.remove('active'));

        const homeLink = document.querySelector('.nav-link[href="#home"]');
        if (homeLink) {
            homeLink.classList.add('active');
        }

        // Smooth scroll to top
        window.scrollTo({
            top: 0,
            behavior: this.reduceMotion ? 'instant' : 'smooth'
        });
    }

    initTheme() {
        let savedTheme;
        try {
            savedTheme = localStorage.getItem('theme');
        } catch {
            // Browsers can disable site storage. Use the device preference instead.
        }
        if (savedTheme) {
            this.isDarkTheme = savedTheme === 'dark';
        } else {
            // Check system preference
            this.isDarkTheme = !window.matchMedia('(prefers-color-scheme: light)').matches;
        }

        this.applyTheme();
    }

    toggleTheme() {
        this.isDarkTheme = !this.isDarkTheme;
        this.applyTheme();
        try {
            localStorage.setItem('theme', this.isDarkTheme ? 'dark' : 'light');
        } catch {
            // The theme still works for this visit.
        }
    }

    applyTheme() {
        const themeToggle = document.getElementById('themeToggle');
        const profileImage = document.querySelector('.profile-image');
        
        if (this.isDarkTheme) {
            document.documentElement.removeAttribute('data-theme');
            if (themeToggle) {
                themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            }
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            if (themeToggle) {
                themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            }
        }

        if (profileImage) {
            const source = this.isDarkTheme ? './assets/ele/profile_pic.png' : './assets/ele/profile2.jpg';
            this.switchProfileImage(profileImage, source, this.isDarkTheme ? 'brightness(0.7) contrast(1.1)' : 'none');
        }
    }

    switchProfileImage(imageElement, newSrc, filterStyle) {
        // Create a smooth cross-fade effect
        imageElement.style.opacity = '0.3';
        
        // Pre-load the new image to ensure smooth transition
        const newImage = new Image();
        this.pendingPortrait = newImage;
        newImage.onload = () => {
            if (this.pendingPortrait !== newImage) return;
            // Keep the HTML alt text when changing the portrait
            imageElement.src = newSrc;
            imageElement.style.filter = filterStyle;
            
            // Fade back in
            setTimeout(() => {
                imageElement.style.opacity = '1';
            }, 150);
        };
        
        newImage.onerror = () => {
            if (this.pendingPortrait !== newImage) return;
            // Fallback: if image fails to load, just fade back to original
            console.warn(`Failed to load profile image: ${newSrc}`);
            setTimeout(() => {
                imageElement.style.opacity = '1';
            }, 150);
        };
        
        // Start loading the new image
        newImage.src = newSrc;
    }

    toggleMobileMenu() {
        const menu = document.getElementById('navMenu');
        const toggle = document.getElementById('mobileMenuToggle');
        if (!menu || !toggle) return;

        this.isMenuOpen = !this.isMenuOpen;
        menu.classList.toggle('open', this.isMenuOpen);
        toggle.classList.toggle('active', this.isMenuOpen);
        toggle.setAttribute('aria-expanded', String(this.isMenuOpen));
    }

    initTypingEffect() {
        const typingText = document.querySelector('.typing-text');
        if (!typingText) return;

        const roles = [
            'Full Stack Developer',
            // 'Computer Science Student',
            'AI Enthusiast',
            'Problem Solver',
            'Creative Thinker',
            'Tech Explorer'
        ];

        let currentRole = 0;
        let currentChar = 0;
        let isDeleting = false;
        let isPaused = false;

        const typeRole = () => {
            const current = roles[currentRole];

            if (isPaused) {
                isPaused = false;
                setTimeout(typeRole, 1000);
                return;
            }

            if (isDeleting) {
                typingText.textContent = current.substring(0, currentChar - 1);
                currentChar--;
            } else {
                typingText.textContent = current.substring(0, currentChar + 1);
                currentChar++;
            }

            let typeSpeed = isDeleting ? 50 : 100;

            if (!isDeleting && currentChar === current.length) {
                isPaused = true;
                isDeleting = true;
                typeSpeed = 2000;
            } else if (isDeleting && currentChar === 0) {
                isDeleting = false;
                currentRole = (currentRole + 1) % roles.length;
                typeSpeed = 300;
            }

            setTimeout(typeRole, typeSpeed);
        };

        // Start typing effect after a delay
        setTimeout(typeRole, 1000);
    }

    initScrollAnimations() {
        if (this.reduceMotion || !('IntersectionObserver' in window)) return;
        document.body.classList.add('reveal-enabled');
        // Enhanced Intersection Observer for scroll animations (one-time only)
        const scrollObserverOptions = {
            threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
            rootMargin: '0px 0px -100px 0px'
        };

        const scrollObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                const element = entry.target;
                const intersectionRatio = entry.intersectionRatio;

                if (entry.isIntersecting && intersectionRatio > 0.1) {
                    // Add revealed class with staggered timing (one-time only)
                    setTimeout(() => {
                        element.classList.add('revealed', 'in-view', 'animation-completed');

                        // Trigger cascading animations for child elements
                        this.animateChildElements(element);

                        // Add floating animation to specific elements
                        if (element.classList.contains('float-on-scroll')) {
                            element.classList.add('in-view');
                        }

                        // Trigger glow border animation
                        if (element.classList.contains('glow-border')) {
                            element.classList.add('in-view');
                        }

                        // Stop observing this element after animation is triggered
                        scrollObserver.unobserve(element);

                    }, this.getAnimationDelay(element));
                }
                // Removed reset logic - animations only trigger once
            });
        }, scrollObserverOptions);

        // Observe all scroll animation elements (excluding already animated ones)
        const scrollElements = document.querySelectorAll(`
            .scroll-reveal:not(.animation-completed),
            .scroll-reveal-left:not(.animation-completed),
            .scroll-reveal-right:not(.animation-completed),
            .scroll-reveal-scale:not(.animation-completed),
            .scroll-reveal-rotate:not(.animation-completed),
            .float-on-scroll:not(.animation-completed),
            .glow-border:not(.animation-completed),
            .enhanced-hover:not(.animation-completed)
        `);

        scrollElements.forEach(element => {
            scrollObserver.observe(element);
        });

        // Progressive project card animations
        this.initProjectCardAnimations();
    }

    animateChildElements(parent) {
        // Animate tech badges, stats, and other child elements with stagger (one-time only)
        const children = parent.querySelectorAll('.tech-badge, .stat, .contact-card, .bento-card');
        children.forEach((child, index) => {
            setTimeout(() => {
                child.classList.add('revealed', 'in-view', 'animation-completed');
            }, index * 100);
        });
    }

    getAnimationDelay(element) {
        // Extract delay from stagger classes
        const staggerClasses = ['scroll-stagger-1', 'scroll-stagger-2', 'scroll-stagger-3',
            'scroll-stagger-4', 'scroll-stagger-5', 'scroll-stagger-6'];

        for (let i = 0; i < staggerClasses.length; i++) {
            if (element.classList.contains(staggerClasses[i])) {
                return (i + 1) * 150; // 150ms between each staggered element
            }
        }
        return 0;
    }

    initProjectCardAnimations() {
        // Enhanced project card animations that trigger when cards are rendered (one-time only)
        const projectObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('revealed', 'enhanced-hover', 'animation-completed');

                        // Add advanced hover effects
                        this.addAdvancedCardEffects(entry.target);

                        // Stop observing this card after animation is triggered
                        projectObserver.unobserve(entry.target);
                    }, index * 100);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        // Re-observe project cards when they're dynamically added (excluding already animated ones)
        this.observeProjectCards = () => {
            setTimeout(() => {
                const projectCards = document.querySelectorAll('.project-card:not(.animation-completed)');
                projectCards.forEach(card => {
                    if (!card.hasAttribute('data-observed')) {
                        projectObserver.observe(card);
                        card.setAttribute('data-observed', 'true');
                    }
                });
            }, 100);
        };
    }

    addAdvancedCardEffects(card) {
        // Removed conflicting 3D effects - now handled by init3DEffects()
        // Only keep shimmer effect
        // card.addEventListener('mouseenter', () => {
        //     this.addShimmerEffect(card);
        // });
    }

    addShimmerEffect(element) {
        const shimmer = document.createElement('div');
        shimmer.className = 'shimmer-effect';
        shimmer.style.cssText = `
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
            transition: left 0.6s ease;
            pointer-events: none;
            z-index: 1;
        `;

        element.style.position = 'relative';
        element.style.overflow = 'hidden';
        element.appendChild(shimmer);

        // Animate shimmer
        setTimeout(() => {
            shimmer.style.left = '100%';
        }, 50);

        // Remove shimmer after animation
        setTimeout(() => {
            if (shimmer.parentNode) {
                shimmer.remove();
            }
        }, 700);
    }

    initAdvancedFeatures() {
        // Add magnetic hover effects to buttons
        // this.initMagneticHover();

        // Initialize scroll-triggered counter animations
        if (!this.reduceMotion && 'IntersectionObserver' in window) this.initCounterAnimations();

        // Add morphing backgrounds
        this.initMorphingBackgrounds();
    }

    initMagneticHover() {
        const magneticElements = document.querySelectorAll('.btn, .tech-badge, .contact-card');

        magneticElements.forEach(element => {
            element.addEventListener('mousemove', (e) => {
                if (window.innerWidth > 960) {
                    const rect = element.getBoundingClientRect();
                    const x = e.clientX - rect.left - rect.width / 2;
                    const y = e.clientY - rect.top - rect.height / 2;

                    const moveX = x * 0.15;
                    const moveY = y * 0.15;

                    element.style.transform = `translate(${moveX}px, ${moveY}px)`;
                }
            });

            element.addEventListener('mouseleave', () => {
                element.style.transform = 'translate(0, 0)';
            });
        });
    }

    initCounterAnimations() {
        const statNumbers = document.querySelectorAll('.stat-number:not([data-static])');

        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    counterObserver.unobserve(target);
                    const finalValue = target.textContent;

                    // Animate only numeric values
                    if (!isNaN(parseInt(finalValue))) {
                        this.animateCounter(target, parseInt(finalValue));
                    }

                    target.parentElement.classList.add('counter-animate');
                }
            });
        }, { threshold: 0.7 });

        statNumbers.forEach(stat => {
            counterObserver.observe(stat);
        });
    }

    animateCounter(element, finalValue) {
        let currentValue = 0;
        const increment = finalValue / 30; // 30 frames for smooth animation
        const duration = 1000; // 1 second
        const frameRate = duration / 30;

        const timer = setInterval(() => {
            currentValue += increment;
            if (currentValue >= finalValue) {
                element.textContent = finalValue + (element.textContent.includes('+') ? '+' : '');
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(currentValue) + (element.textContent.includes('+') ? '+' : '');
            }
        }, frameRate);
    }

    initMorphingBackgrounds() {
        const morphElements = document.querySelectorAll('.bento-card, .contact-card');

        morphElements.forEach(element => {
            element.classList.add('morph-bg');
        });
    }

    initParallax() {
        this.floatingElements = document.querySelectorAll('.floating-card');
    }

    updateParallax() {
        if (!this.floatingElements) return;

        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;

        this.floatingElements.forEach((element) => {
            const speed = element.dataset.speed || 1;
            const yPos = -(scrolled * speed * 0.1);
            element.style.transform = `translateY(${yPos}px)`;
        });
    }

    updateNavbar() {
        const navbar = document.querySelector('.navbar');
        if (!navbar) return;

        navbar.classList.toggle('scrolled', window.scrollY > 500);
    }

    initActiveNavigation() {
        // Set initial active state
        this.updateActiveNavigation();
    }

    updateActiveNavigation() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');

        if (sections.length === 0 || navLinks.length === 0) return;

        const navHeight = document.querySelector('.navbar')?.offsetHeight || 70;
        const scrollPosition = window.scrollY + navHeight + 50;

        let activeSection = null;

        // Check each section to find which one is currently in view
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                activeSection = section;
            }
        });

        // If we're at the very top, default to home
        if (window.scrollY < 100) {
            const homeSection = document.getElementById('home');
            if (homeSection) {
                activeSection = homeSection;
            }
        }

        // Update active nav link
        if (activeSection) {
            navLinks.forEach(link => link.classList.remove('active'));
            const activeLink = document.querySelector(`.nav-link[href="#${activeSection.id}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    }

    setInitialActiveNav() {
        // This method is now handled by updateActiveNavigation
        this.updateActiveNavigation();
    }

    init3DCardEffects() {
        // Check if device supports hover (desktop) to avoid issues on mobile
        if (!window.matchMedia('(hover: hover)').matches) {
            return; // Skip 3D effects on touch devices
        }

        // Add 3D hover effects to project cards
        const projectCards = document.querySelectorAll('.project-card');

        projectCards.forEach(card => {
            // Mouse move handler for 3D tilt effect
            const handleMouseMove = (e) => {
                const cardRect = card.getBoundingClientRect();
                const cardWidth = cardRect.width;
                const cardHeight = cardRect.height;

                // Calculate cursor position relative to card center
                const centerX = cardRect.left + cardWidth / 2;
                const centerY = cardRect.top + cardHeight / 2;

                const mouseX = e.clientX - centerX;
                const mouseY = e.clientY - centerY;

                // Calculate rotation values (max 15 degrees)
                const rotateX = (mouseY / cardHeight) * -15;
                const rotateY = (mouseX / cardWidth) * 15;

                // Calculate scale (slight zoom on hover)
                const distance = Math.sqrt(mouseX * mouseX + mouseY * mouseY);
                const maxDistance = Math.sqrt(cardWidth * cardWidth + cardHeight * cardHeight) / 2;
                const scale = 1 + (1 - distance / maxDistance) * 0.03;

                // Calculate mouse position as percentage for lighting effect
                const mouseXPercent = ((e.clientX - cardRect.left) / cardWidth) * 100;
                const mouseYPercent = ((e.clientY - cardRect.top) / cardHeight) * 100;

                // Apply transforms with CSS custom properties
                card.style.setProperty('--rotateX', `${rotateX}deg`);
                card.style.setProperty('--rotateY', `${rotateY}deg`);
                card.style.setProperty('--scale', scale);
                card.style.setProperty('--mouse-x', `${mouseXPercent}%`);
                card.style.setProperty('--mouse-y', `${mouseYPercent}%`);

                // Add faster transition for mouse movement
                card.style.transition = 'all 0.1s ease-out';
            };

            // Mouse enter handler
            const handleMouseEnter = (e) => {
                card.style.transition = 'all 0.1s ease-out';
            };

            // Mouse leave handler
            const handleMouseLeave = (e) => {
                // Reset transforms with smooth transition
                card.style.setProperty('--rotateX', '0deg');
                card.style.setProperty('--rotateY', '0deg');
                card.style.setProperty('--scale', '1');
                card.style.setProperty('--mouse-x', '50%');
                card.style.setProperty('--mouse-y', '50%');
                card.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            };

            // Add event listeners
            card.addEventListener('mousemove', handleMouseMove);
            card.addEventListener('mouseenter', handleMouseEnter);
            card.addEventListener('mouseleave', handleMouseLeave);
        });

        // Re-initialize when new projects are loaded
        this.reinit3DEffects = () => {
            // Remove existing listeners to prevent duplicates
            document.querySelectorAll('.project-card').forEach(card => {
                const newCard = card.cloneNode(true);
                card.parentNode.replaceChild(newCard, card);
            });

            // Re-run initialization
            // setTimeout(() => this.init3DCardEffects(), 100);
            setTimeout(() => this.init3DEffects(), 100);

        };
    }

    async loadProjects() {
        try {
            const response = await fetch('./assets/config/projects.json');
            if (!response.ok) throw new Error('Projects unavailable');
            const data = await response.json();
            this.projects = data.projects;
            this.categories = data.categories || [
                { id: "all", name: "All", icon: "fas fa-th-large", visible: true },
                { id: "web", name: "Web Dev", icon: "fas fa-globe", visible: true },
                { id: "automation", name: "Automation", icon: "fas fa-robot", visible: true }
            ];
        } catch (error) {
            console.error('Error loading projects:', error);
            // Fallback projects and categories (used only if projects.json fails to load)
            this.projects = [
                {
                    id: 1,
                    title: "Real-Time Vehicle Tracking",
                    description: "A Progressive Web App for real-time city-bus tracking with live map positions, ETA predictions, route planning, and an admin dashboard.",
                    technologies: ["Next.js", "TypeScript", "Leaflet"],
                    category: "web",
                    image: "./assets/projects/vehicle_tracker.png",
                    githubUrl: "https://github.com/nikhilrathore1/real-time-vehicle-tracking-system",
                    liveUrl: "https://v0-citybuslivemain1.vercel.app",
                    liveLabel: "Live Demo",
                    liveIcon: "fas fa-arrow-up-right-from-square",
                    featured: true
                }
            ];
            this.categories = [
                { id: "all", name: "All Projects", icon: "fa-solid fa-layer-group", visible: true },
                { id: "web", name: "Web Dev", icon: "fa-solid fa-globe", visible: true }
            ];
        }
    }

    renderFilterButtons() {
        const filterContainer = document.querySelector('.project-filters');
        if (!filterContainer) return;

        filterContainer.innerHTML = '';

        this.categories
            .filter(category => category.visible !== false) // Only show visible categories
            .forEach(category => {
                const button = document.createElement('button');
                button.className = `filter-btn ${category.id === 'all' ? 'active' : ''}`;
                button.setAttribute('data-filter', category.id);

                if (category.icon) {
                    button.innerHTML = `<i class="${category.icon}"></i> ${category.name}`;
                } else {
                    button.textContent = category.name;
                }

                button.setAttribute('aria-pressed', String(category.id === this.currentFilter));
                button.addEventListener('click', () => {
                    if (this.currentFilter === category.id) return;
                    this.setActiveFilter(button);
                    this.filterProjects(category.id);
                });

                filterContainer.appendChild(button);
            });
    }

    renderProjects() {
        const projectsGrid = document.getElementById('projectsGrid');
        if (!projectsGrid) return;

        projectsGrid.innerHTML = '';

        // Filter projects by category and displayCard option
        let filteredProjects = this.projects.filter(project => {
            // First check if card should be displayed
            if (project.displayCard === false) {
                return false;
            }

            // Then check category filter
            return this.currentFilter === 'all' || project.category === this.currentFilter;
        });

        filteredProjects.forEach((project, index) => {
            const projectCard = this.createProjectCard(project, index);
            projectsGrid.appendChild(projectCard);
        });

        this.init3DEffects();
        this.observeProjectCards?.();
    }

    createProjectCard(project, index = 0) {
        const card = document.createElement('div');
        card.className = 'project-card scroll-reveal enhanced-hover';

        // Add staggered animation class
        const staggerClass = `scroll-stagger-${Math.min(index % 6 + 1, 6)}`;
        card.classList.add(staggerClass);

        const techStack = project.technologies.map(tech =>
            `<span class="tag">${tech}</span>`
        ).join('');

        const image = project.image
            ? `<img src="${project.image}" alt="${project.title}" class="project-image" loading="lazy" onerror="this.remove()">`
            : '';

        // Generate buttons based on project configuration
        const buttons = this.generateProjectButtons(project);

        card.innerHTML = `
            ${image}
            <div class="project-content">
                <div class="project-header">
                    <h3>${project.title}</h3>
                    ${project.featured ? '<span class="featured-badge">Featured</span>' : ''}
                </div>
                <p class="project-description">${project.description}</p>
                <div class="tech-stack">
                    ${techStack}
                </div>
                <div class="project-links">
                    ${buttons}
                </div>
            </div>
        `;

        return card;
    }

    generateProjectButtons(project) {
        let buttons = [];

        // Always show GitHub/Code button (first button)
        const codeLabel = project.codeLabel || 'Code';
        const codeIcon = project.codeIcon || 'fab fa-github';
        buttons.push(`
            <a href="${project.githubUrl}" target="_blank" rel="noopener" class="btn btn-outline">
                <i class="${codeIcon}"></i>
                <span>${codeLabel}</span>
            </a>
        `);

        // Second button logic
        if (project.liveUrl && project.liveUrl !== '#' && project.liveUrl !== null) {
            // Has live demo
            const liveLabel = project.liveLabel || 'Live Demo';
            const liveIcon = project.liveIcon || 'fas fa-external-link-alt';
            buttons.push(`
                <a href="${project.liveUrl}" target="_blank" rel="noopener" class="btn btn-primary">
                    <i class="${liveIcon}"></i>
                    <span>${liveLabel}</span>
                </a>
            `);
        } else if (project.secondButton !== false) {
            // Show fallback second button only if not explicitly disabled
            const fallbackLabel = project.fallbackLabel || 'View Project';
            const fallbackIcon = project.fallbackIcon || 'fas fa-eye';
            buttons.push(`
                <a href="${project.githubUrl}" target="_blank" rel="noopener" class="btn btn-primary">
                    <i class="${fallbackIcon}"></i>
                    <span>${fallbackLabel}</span>
                </a>
            `);
        }

        return buttons.join('');
    }

    setActiveFilter(activeBtn) {
        document.querySelectorAll('.filter-btn').forEach(button => {
            const active = button === activeBtn;
            button.classList.toggle('active', active);
            button.setAttribute('aria-pressed', String(active));
        });
    }

    filterProjects(filter) {
        this.currentFilter = filter;
        this.renderProjects();
    }

    async handleContactForm(event) {
        event.preventDefault();
        const form = event.currentTarget;
        const submit = form.querySelector('button[type="submit"]');
        if (submit.disabled) return;
        const label = submit.innerHTML;
        submit.disabled = true;
        submit.textContent = 'Sending…';

        try {
            const data = new URLSearchParams(new FormData(form));
            data.set('form-name', form.getAttribute('name'));
            const response = await fetch('/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: data.toString()
            });
            if (!response.ok) throw new Error('Contact form submission failed');
            form.reset();
            window.location.assign(form.action);
        } catch {
            this.showNotification('Your message could not be sent. Please try again or use the Send Email link.', 'error');
        } finally {
            submit.innerHTML = label;
            submit.disabled = false;
        }
    }

    showNotification(message, type = 'info') {
        // Remove old notifications first to prevent stacking issues
        const existingNotifications = document.querySelectorAll('.notification');
        if (existingNotifications.length >= 3) {
            // Remove oldest notifications if we have too many
            existingNotifications[0].remove();
        }

        // Recalculate after cleanup
        const currentNotifications = document.querySelectorAll('.notification');
        const notificationHeight = 85; // Height + margin
        const topOffset = 20 + (currentNotifications.length * notificationHeight);

        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.setAttribute('role', type === 'error' ? 'alert' : 'status');

        // Always start at a reasonable top position (max 3 notifications visible)
        const maxTop = 20 + (2 * notificationHeight); // Max 3 notifications
        const finalTop = Math.min(topOffset, maxTop);
        notification.style.top = `${finalTop}px`;

        // Set initial transform for animation (start above screen)
        if (window.innerWidth <= 960) {
            // Mobile: full width, start above screen
            notification.style.transform = 'translateY(-120px)';
        } else {
            // Desktop: centered, start above screen  
            notification.style.transform = 'translateX(-50%) translateY(-120px)';
        }

        let icon = 'info-circle';
        if (type === 'success') icon = 'check-circle';
        if (type === 'error') icon = 'exclamation-circle';

        notification.innerHTML = `
            <i class="fas fa-${icon}"></i>
            <span>${message}</span>
        `;

        document.body.appendChild(notification);

        // Animate in with enhanced easing
        setTimeout(() => {
            if (window.innerWidth <= 960) {
                // Mobile: slide down from above
                notification.style.transform = 'translateY(0)';
            } else {
                // Desktop: slide down from above
                notification.style.transform = 'translateX(-50%) translateY(0)';
            }
            notification.style.opacity = '1';
        }, 150);

        // Remove after longer delay (8 seconds instead of 4)
        const dismissTimer = setTimeout(() => {
            this.dismissNotification(notification);
        }, 8000);

        // Add click to dismiss functionality
        notification.addEventListener('click', () => {
            clearTimeout(dismissTimer);
            this.dismissNotification(notification);
        });

        // Add hover effect to pause auto-dismiss
        notification.addEventListener('mouseenter', () => {
            clearTimeout(dismissTimer);
        });

        notification.addEventListener('mouseleave', () => {
            setTimeout(() => {
                this.dismissNotification(notification);
            }, 8000);
        });
    }

    dismissNotification(notification) {
        if (!notification || !notification.parentNode) return;

        // Animate out based on screen size
        if (window.innerWidth <= 960) {
            // Mobile: slide up
            notification.style.transform = 'translateY(-120px)';
        } else {
            // Desktop: slide up
            notification.style.transform = 'translateX(-50%) translateY(-120px)';
        }
        notification.style.opacity = '0';

        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
                // Reposition remaining notifications
                this.repositionNotifications();
                // Clean up any orphaned notifications
                this.cleanupNotifications();
            }
        }, 400);
    }

    cleanupNotifications() {
        // Remove any notifications that might be stuck or invisible
        const notifications = document.querySelectorAll('.notification');
        notifications.forEach(notification => {
            if (notification.style.opacity === '0' ||
                getComputedStyle(notification).opacity === '0') {
                notification.remove();
            }
        });
    }

    repositionNotifications() {
        const notifications = document.querySelectorAll('.notification');
        notifications.forEach((notification, index) => {
            const notificationHeight = 85;
            const newTop = 20 + (index * notificationHeight);

            // Ensure notifications stay in the top area (max 3 visible)
            const maxTop = 20 + (2 * notificationHeight);
            const finalTop = Math.min(newTop, maxTop);

            notification.style.top = `${finalTop}px`;

            // Ensure proper transform for current screen size
            if (window.innerWidth <= 960) {
                // Mobile: full width
                if (notification.style.opacity === '1') {
                    notification.style.transform = 'translateY(0)';
                }
            } else {
                // Desktop: centered
                if (notification.style.opacity === '1') {
                    notification.style.transform = 'translateX(-50%) translateY(0)';
                }
            }
        });
    }

    setCurrentYear() {
        const currentYearElement = document.getElementById('currentYear');
        if (currentYearElement) {
            currentYearElement.textContent = new Date().getFullYear();
        }
    }

    handleResize() {
        // Handle responsive behavior
        if (window.innerWidth > 960 && this.isMenuOpen) {
            this.toggleMobileMenu();
        }

        // Reposition notifications on screen size change
        this.repositionNotifications();
    }

    init3DEffects() {
        if (this.reduceMotion || !window.matchMedia('(hover: hover)').matches) return;

        // renderProjects builds fresh cards. Bind once without replacing focused nodes.
        document.querySelectorAll('.project-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transition = 'transform 400ms ease-in-out';
            });

            card.addEventListener('mouseleave', () => {
                card.style.transition = 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                card.style.setProperty('transform', 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale(1)');
            });

            card.addEventListener('mousemove', (e) => {
                const cardRect = card.getBoundingClientRect();
                const cardCenterX = cardRect.left + cardRect.width / 2;
                const cardCenterY = cardRect.top + cardRect.height / 2;

                const deltaX = e.clientX - cardCenterX;
                const deltaY = e.clientY - cardCenterY;

                const rotateX = (deltaY / cardRect.height) * 15;
                const rotateY = (deltaX / cardRect.width) * -15;

                const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
                const maxDistance = Math.sqrt(cardRect.width * cardRect.width + cardRect.height * cardRect.height) / 2;
                const proximity = 1 - Math.min(distance / maxDistance, 1);

                const scale = (1 + (proximity * 0.03));
                // const scale = ( (proximity * 0.));
                const translateZ = proximity * 10;

                // Apply transform with !important equivalent (direct style setting takes precedence)
                const transformValue = `perspective(1500px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(${translateZ}px) scale(${scale})`;
                card.style.setProperty('transform', transformValue, 'important');

            });
        });
    }

}

// Enhanced notification styles
const notificationStyles = `
    .notification {
        position: fixed;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(
            135deg,
            var(--bg-primary) 0%,
            var(--bg-secondary) 50%,
            var(--bg-primary) 100%
        );
        /* Retro slant stripes background */
        background-image: repeating-linear-gradient(
            45deg,
            transparent,
            transparent 8px,
            rgba(99, 102, 241, 0.1) 8px,
            rgba(99, 102, 241, 0.1) 16px
        );
        backdrop-filter: blur(25px);
        border: 2px solid transparent;
        background-clip: padding-box;
        border-radius: 16px;
        padding: 18px 24px;
        color: var(--text-primary);
        display: flex;
        align-items: center;
        gap: 16px;
        z-index: 10000;
        opacity: 0;
        transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        box-shadow: 
            0 20px 40px rgba(0, 0, 0, 0.3),
            0 8px 16px rgba(0, 0, 0, 0.2),
            inset 0 1px 0 rgba(255, 255, 255, 0.1);
        min-width: 350px;
        max-width: 500px;
        font-weight: 500;
        overflow: hidden;
        /* Start above screen and animate down */
        transform: translateX(-50%) translateY(-120px);
    }

    .notification::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.1),
            transparent
        );
        transition: left 0.6s ease;
    }

    .notification:hover::before {
        left: 100%;
    }
    
    .notification.success {
        border-color: rgba(34, 197, 94, 0.5);
        background-image: repeating-linear-gradient(
            45deg,
            transparent,
            transparent 8px,
            rgba(34, 197, 94, 0.15) 8px,
            rgba(34, 197, 94, 0.15) 16px
        );
        box-shadow: 
            0 20px 40px rgba(34, 197, 94, 0.2),
            0 8px 16px rgba(34, 197, 94, 0.1),
            inset 0 1px 0 rgba(255, 255, 255, 0.1);
    }

    .notification.error {
        border-color: rgba(239, 68, 68, 0.5);
        background-image: repeating-linear-gradient(
            45deg,
            transparent,
            transparent 8px,
            rgba(239, 68, 68, 0.15) 8px,
            rgba(239, 68, 68, 0.15) 16px
        );
        box-shadow: 
            0 20px 40px rgba(239, 68, 68, 0.2),
            0 8px 16px rgba(239, 68, 68, 0.1),
            inset 0 1px 0 rgba(255, 255, 255, 0.1);
    }

    .notification.info {
        border-color: rgba(99, 102, 241, 0.5);
        background-image: repeating-linear-gradient(
            45deg,
            transparent,
            transparent 8px,
            rgba(99, 102, 241, 0.15) 8px,
            rgba(99, 102, 241, 0.15) 16px
        );
        box-shadow: 
            0 20px 40px rgba(99, 102, 241, 0.2),
            0 8px 16px rgba(99, 102, 241, 0.1),
            inset 0 1px 0 rgba(255, 255, 255, 0.1);
    }
    
    .notification i {
        font-size: 24px;
        flex-shrink: 0;
        width: 32px;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(10px);
        animation: notificationIconPulse 0.6s ease-out;
    }

    .notification.success i {
        color: #22c55e;
        background: rgba(34, 197, 94, 0.2);
        animation: successBounce 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }

    .notification.error i {
        color: #ef4444;
        background: rgba(239, 68, 68, 0.2);
        animation: errorShake 0.5s ease-in-out;
    }

    .notification.info i {
        color: #6366f1;
        background: rgba(99, 102, 241, 0.2);
        animation: infoPulse 0.6s ease-out;
    }

    .notification span {
        flex: 1;
        font-size: 16px;
        line-height: 1.4;
        font-weight: 500;
    }

    @keyframes notificationIconPulse {
        0% { transform: scale(0.8); opacity: 0.5; }
        50% { transform: scale(1.1); opacity: 1; }
        100% { transform: scale(1); opacity: 1; }
    }

    @keyframes successBounce {
        0% { transform: scale(0.3) rotate(-10deg); }
        50% { transform: scale(1.2) rotate(5deg); }
        100% { transform: scale(1) rotate(0deg); }
    }

    @keyframes errorShake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-4px) rotate(-2deg); }
        75% { transform: translateX(4px) rotate(2deg); }
    }

    @keyframes infoPulse {
        0% { transform: scale(0.8); opacity: 0.6; }
        50% { transform: scale(1.1); opacity: 1; }
        100% { transform: scale(1); opacity: 1; }
    }

    /* Mobile responsive */
    @media (max-width: 960px) {
        .notification {
            left: 16px;
            right: 16px;
            transform: translateY(-120px);
            min-width: auto;
            max-width: none;
            padding: 16px 20px;
        }

        .notification span {
            font-size: 14px;
        }

        .notification i {
            width: 28px;
            height: 28px;
            font-size: 20px;
        }
    }
`;

// Add notification styles to head
const style = document.createElement('style');
style.textContent = notificationStyles;
document.head.appendChild(style);

// Initialize the portfolio app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PortfolioApp();
});

// Add some enhanced features
class EnhancedFeatures {
    constructor() {
        if (window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
            this.initCursorEffects();
        }
        this.initKeyboardNavigation();
        this.initAccessibility();
    }

    initCursorEffects() {
        // Custom cursor for interactive elements
        const cursor = document.createElement('div');
        cursor.className = 'custom-cursor';
        cursor.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            background: var(--primary);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            mix-blend-mode: difference;
            transition: transform 0.1s ease;
            opacity: 0;
        `;
        document.body.appendChild(cursor);
        document.body.classList.add('custom-pointer');

        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX - 10 + 'px';
            cursor.style.top = e.clientY - 10 + 'px';
            cursor.style.opacity = '1';
        });

        document.addEventListener('mouseenter', () => {
            cursor.style.opacity = '1';
        });

        document.addEventListener('mouseleave', () => {
            cursor.style.opacity = '0';
        });

        // Scale cursor on interactive elements
        document.addEventListener('mouseover', (e) => {
            if (e.target.matches('a, button, .btn, .filter-btn, .project-card')) {
                cursor.style.transform = 'scale(1.5)';
            } else {
                cursor.style.transform = 'scale(1)';
            }
        });
    }

    initKeyboardNavigation() {
        // Enhanced keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                document.body.classList.add('keyboard-navigation');
            }

        });

        document.addEventListener('mousedown', () => {
            document.body.classList.remove('keyboard-navigation');
        });
    }

    initAccessibility() {
        // Improved focus indicators
        const focusStyles = `
            .keyboard-navigation *:focus {
                outline: 2px solid var(--primary);
                outline-offset: 2px;
            }
        `;

        const style = document.createElement('style');
        style.textContent = focusStyles;
        document.head.appendChild(style);
    }

}




// Initialize enhanced features
document.addEventListener('DOMContentLoaded', () => {
    new EnhancedFeatures();
});



