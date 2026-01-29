/**
 * Studio 204 Vilnius - Main JavaScript
 * Handles navigation, gallery lightbox, and form functionality
 */

(function() {
    'use strict';

    // ===================================
    // DOM Elements
    // ===================================
    const nav = document.getElementById('nav');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const langSelectors = document.querySelectorAll('.lang-selector');
    const langToggles = document.querySelectorAll('.lang-toggle');

    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');


    // Gallery state
    let currentImageIndex = 0;
    const galleryImages = Array.from(galleryItems).map(item => ({
        src: item.dataset.full || item.querySelector('img').src,
        alt: item.querySelector('img').alt
    }));

    // ===================================
    // Navigation
    // ===================================

    // Scroll effect for navigation
    function handleNavScroll() {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    }

    // Mobile navigation toggle
    function toggleMobileNav() {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    }

    // Close mobile nav on link click
    function closeMobileNav() {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Language selector toggle
    function toggleLangSelector(e) {
        e.stopPropagation();
        const selector = e.currentTarget.closest('.lang-selector');
        // Close other selectors first
        langSelectors.forEach(s => {
            if (s !== selector) s.classList.remove('active');
        });
        selector.classList.toggle('active');
    }

    function closeAllLangSelectors() {
        langSelectors.forEach(s => s.classList.remove('active'));
    }

    // ===================================
    // Gallery Lightbox
    // ===================================

    function openLightbox(index) {
        currentImageIndex = index;
        updateLightboxImage();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function updateLightboxImage() {
        const image = galleryImages[currentImageIndex];
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
    }

    function showPrevImage() {
        currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
        updateLightboxImage();
    }

    function showNextImage() {
        currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
        updateLightboxImage();
    }


    // ===================================
    // Smooth Scroll
    // ===================================

    function smoothScrollTo(target) {
        const element = document.querySelector(target);
        if (element) {
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }

    // ===================================
    // Keyboard Navigation
    // ===================================

    function handleKeydown(e) {
        if (!lightbox.classList.contains('active')) return;

        switch (e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowLeft':
                showPrevImage();
                break;
            case 'ArrowRight':
                showNextImage();
                break;
        }
    }

    // ===================================
    // Analytics Events
    // ===================================

    function trackBookingClick(platform) {
        if (typeof sa_event === 'function') {
            sa_event('booking_' + platform);
        }
    }

    // ===================================
    // Event Listeners
    // ===================================

    function init() {
        // Navigation scroll effect
        window.addEventListener('scroll', handleNavScroll, { passive: true });

        // Mobile navigation
        if (navToggle) {
            navToggle.addEventListener('click', toggleMobileNav);
        }

        // Language selectors
        langToggles.forEach(toggle => {
            toggle.addEventListener('click', toggleLangSelector);
        });

        // Close language selectors when clicking outside
        document.addEventListener('click', (e) => {
            const clickedInsideSelector = Array.from(langSelectors).some(s => s.contains(e.target));
            if (!clickedInsideSelector) {
                closeAllLangSelectors();
            }
        });

        // Close mobile nav on link click
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                closeMobileNav();

                // Smooth scroll for anchor links
                const href = link.getAttribute('href');
                if (href.startsWith('#')) {
                    // Handled by CSS scroll-behavior: smooth
                }
            });
        });

        // Gallery lightbox
        galleryItems.forEach((item, index) => {
            item.addEventListener('click', () => openLightbox(index));
        });

        if (lightboxClose) {
            lightboxClose.addEventListener('click', closeLightbox);
        }

        if (lightboxPrev) {
            lightboxPrev.addEventListener('click', showPrevImage);
        }

        if (lightboxNext) {
            lightboxNext.addEventListener('click', showNextImage);
        }

        // Close lightbox on overlay click
        if (lightbox) {
            lightbox.addEventListener('click', (e) => {
                if (e.target === lightbox) {
                    closeLightbox();
                }
            });
        }

        // Keyboard navigation
        document.addEventListener('keydown', handleKeydown);

        // Initial scroll check
        handleNavScroll();

        // Track booking button clicks
        document.querySelectorAll('a[href*="airbnb.com"]').forEach(link => {
            link.addEventListener('click', () => trackBookingClick('airbnb'));
        });

        document.querySelectorAll('a[href*="booking.com"]').forEach(link => {
            link.addEventListener('click', () => trackBookingClick('bookingcom'));
        });
    }

    // ===================================
    // Initialize on DOM ready
    // ===================================

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
