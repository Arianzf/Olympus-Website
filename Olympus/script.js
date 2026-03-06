// Mobile Menu Toggle - with browser compatibility
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
    
    // Close menu on outside click
    document.addEventListener('click', function(event) {
        if (!hamburger.contains(event.target) && !navMenu.contains(event.target)) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth scrolling for navigation links - with fallback for older browsers
document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        const target = document.querySelector(href);
        if (target) {
            // Check if smooth scroll is supported
            if ('scrollBehavior' in document.documentElement.style) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            } else {
                // Fallback for older browsers
                const targetPosition = target.offsetTop;
                const startPosition = window.pageYOffset;
                const distance = targetPosition - startPosition;
                const duration = 500;
                let start = null;
                
                function step(timestamp) {
                    if (!start) start = timestamp;
                    const progress = timestamp - start;
                    window.scrollTo(0, easeInOutCubic(progress, startPosition, distance, duration));
                    if (progress < duration) {
                        window.requestAnimationFrame(step);
                    }
                }
                
                function easeInOutCubic(t, b, c, d) {
                    t /= d / 2;
                    if (t < 1) return c / 2 * t * t * t + b;
                    t -= 2;
                    return c / 2 * (t * t * t + 2) + b;
                }
                
                window.requestAnimationFrame(step);
            }
        }
    });
});

// Cache for image existence checks - instant load when switching back
const imageExistenceCache = {};

// Image Display Functionality (for both colors and projects)
// Automatically detects and loads images named image1.jpg, image2.jpg, etc.
async function displayImages(productType, color = null, isProject = false) {
    const galleryId = `${productType}-gallery`;
    const gallery = document.getElementById(galleryId);
    
    if (!gallery) return;
    
    const cacheKey = `${productType}-${isProject ? 'projects' : color}`;
    if (imageExistenceCache[cacheKey]) {
        // Use cached results - instant display
        const existingImages = imageExistenceCache[cacheKey];
        gallery.innerHTML = '';
        if (existingImages.length === 0) {
            gallery.innerHTML = `<div class="placeholder-message">${getPlaceholderMessage(productType, color, isProject)}</div>`;
            return;
        }
        if (existingImages.length > 1) {
            createImageCarousel(gallery, existingImages, isProject, productType, color);
        } else {
            renderImageGrid(gallery, existingImages, isProject, productType, color);
        }
        return;
    }
    
    // Clear gallery and show loading message
    gallery.innerHTML = '<div class="placeholder-message">Loading images...</div>';
    
    let imagePaths = [];
    
    if (isProject) {
        imagePaths = projectsImages[productType] || [];
    } else {
        imagePaths = productImages[productType] && productImages[productType][color] 
            ? productImages[productType][color] 
            : [];
    }
    
    const existingImages = await checkImagesExist(imagePaths, cacheKey);
    
    // Clear gallery
    gallery.innerHTML = '';
    
    if (existingImages.length === 0) {
        gallery.innerHTML = `<div class="placeholder-message">${getPlaceholderMessage(productType, color, isProject)}</div>`;
        return;
    }
    
    if (existingImages.length > 1) {
        createImageCarousel(gallery, existingImages, isProject, productType, color);
    } else {
        renderImageGrid(gallery, existingImages, isProject, productType, color);
    }
}

function getPlaceholderMessage(productType, color, isProject) {
    if (isProject) {
        return `No project images found. Upload images named image1.jpg, image2.jpg, etc. to images/projects/${productType}/`;
    }
    if (productType === 'decking' && color === 'coffee') {
        return 'Images will be uploaded soon.';
    }
    return `No images found. Upload images named image1.jpg, image2.jpg, etc. to images/${productType}/${color}/`;
}

function renderImageGrid(gallery, existingImages, isProject, productType, color) {
    existingImages.forEach((imagePath, index) => {
        const img = document.createElement('img');
        img.src = imagePath;
        img.alt = isProject ? `${productType} Project ${index + 1}` : `${productType} ${color} - Image ${index + 1}`;
        img.className = 'gallery-image';
        img.loading = 'lazy';
        img.classList.add('loading');
        img.onload = () => img.classList.remove('loading');
        img.onerror = () => { img.classList.remove('loading'); img.style.display = 'none'; };
        img.addEventListener('click', () => openLightbox(imagePath, existingImages, index));
        gallery.appendChild(img);
    });
}

// Create carousel for images
function createImageCarousel(container, images, isProject, productType, color) {
    const carouselId = `carousel-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    container.innerHTML = `
        <div class="carousel-wrapper" id="${carouselId}">
            <button class="carousel-btn carousel-btn-prev" aria-label="Previous images">‹</button>
            <div class="carousel-container">
                <div class="carousel-track">
                    ${images.map((imagePath, index) => `
                        <div class="carousel-slide">
                            <img src="${imagePath}" 
                                 alt="${isProject ? `${productType} Project ${index + 1}` : `${productType} ${color || ''} - Image ${index + 1}`}" 
                                 class="gallery-image carousel-image"
                                 loading="lazy"
                                 data-image-path="${imagePath}">
                        </div>
                    `).join('')}
                </div>
            </div>
            <button class="carousel-btn carousel-btn-next" aria-label="Next images">›</button>
            <div class="carousel-dots"></div>
        </div>
    `;
    
    // Add click events to images
    const carouselImages = container.querySelectorAll('.carousel-image');
    carouselImages.forEach((img, index) => {
        img.addEventListener('click', () => {
            const imagePath = img.getAttribute('data-image-path');
            openLightbox(imagePath, images, index);
        });
        
        // Add loading state handling
        img.addEventListener('load', () => {
            img.classList.remove('loading');
        });
        
        img.addEventListener('error', () => {
            img.classList.remove('loading');
            img.style.display = 'none';
        });
    });
    
    // Initialize carousel
    initCarousel(carouselId, images.length);
}

// Initialize carousel functionality
function initCarousel(carouselId, totalSlides) {
    const wrapper = document.getElementById(carouselId);
    if (!wrapper) return;
    
    const track = wrapper.querySelector('.carousel-track');
    const prevBtn = wrapper.querySelector('.carousel-btn-prev');
    const nextBtn = wrapper.querySelector('.carousel-btn-next');
    const dotsContainer = wrapper.querySelector('.carousel-dots');
    
    let currentIndex = 0;
    
    // Determine how many slides to show based on screen size
    function getSlidesToShow() {
        if (window.innerWidth <= 480) return 1;
        if (window.innerWidth <= 768) return 1;
        return 1; // Show 1 image at a time
    }
    
    let slidesToShow = getSlidesToShow();
    
    function updateDots() {
        dotsContainer.innerHTML = '';
        slidesToShow = getSlidesToShow();
        const totalPages = Math.ceil(totalSlides / slidesToShow);
        const currentPage = Math.floor(currentIndex / slidesToShow);
        
        for (let i = 0; i < totalPages; i++) {
            const dot = document.createElement('span');
            dot.className = 'carousel-dot';
            if (i === currentPage) dot.classList.add('active');
            const pageIndex = i;
            dot.addEventListener('click', () => {
                currentIndex = Math.max(0, Math.min(pageIndex * slidesToShow, totalSlides - slidesToShow));
                updateCarousel(false);
            });
            dotsContainer.appendChild(dot);
        }
    }
    
    function updateCarousel(updateDotsIndicator = true) {
        slidesToShow = getSlidesToShow();
        const slideWidth = 100 / slidesToShow;
        const offset = -currentIndex * slideWidth;
        // Add vendor prefixes for better browser compatibility
        track.style.webkitTransform = `translateX(${offset}%)`;
        track.style.msTransform = `translateX(${offset}%)`;
        track.style.transform = `translateX(${offset}%)`;
        
        if (updateDotsIndicator) {
            updateDots();
        } else {
            const dots = dotsContainer.querySelectorAll('.carousel-dot');
            const currentPage = Math.floor(currentIndex / slidesToShow);
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentPage);
            });
        }
        
        prevBtn.disabled = currentIndex === 0;
        const maxIndex = Math.max(0, totalSlides - slidesToShow);
        nextBtn.disabled = currentIndex >= maxIndex;
    }
    
    function goToSlide(pageIndex) {
        slidesToShow = getSlidesToShow();
        currentIndex = Math.max(0, Math.min(pageIndex * slidesToShow, totalSlides - slidesToShow));
        updateCarousel(false);
    }
    
    function nextSlide() {
        slidesToShow = getSlidesToShow();
        const maxIndex = Math.max(0, totalSlides - slidesToShow);
        if (currentIndex < maxIndex) {
            currentIndex = Math.min(currentIndex + slidesToShow, maxIndex);
            updateCarousel();
        }
    }
    
    function prevSlide() {
        slidesToShow = getSlidesToShow();
        if (currentIndex > 0) {
            currentIndex = Math.max(0, currentIndex - slidesToShow);
            updateCarousel();
        }
    }
    
    // Handle window resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            slidesToShow = getSlidesToShow();
            const maxIndex = Math.max(0, totalSlides - slidesToShow);
            if (currentIndex > maxIndex) {
                currentIndex = maxIndex;
            }
            updateCarousel();
        }, 250);
    });
    
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
    
    // Touch/swipe support
    let touchStartX = 0;
    let touchEndX = 0;
    
    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
    }
    
    wrapper.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') prevSlide();
        if (e.key === 'ArrowRight') nextSlide();
    });
    
    updateDots();
    updateCarousel(false);
}

// Check which images actually exist - uses HEAD requests (no image download = low bandwidth)
// Sequential with early exit to limit requests
async function checkImagesExist(imagePaths, cacheKey) {
    const imageGroups = {};
    imagePaths.forEach(path => {
        const match = path.match(/image(\d+)\./);
        if (match) {
            const num = parseInt(match[1]);
            if (!imageGroups[num]) imageGroups[num] = [];
            imageGroups[num].push(path);
        }
    });
    
    const sortedNumbers = Object.keys(imageGroups).map(Number).sort((a, b) => a - b);
    const existingImages = [];
    let consecutiveFailures = 0;
    const maxConsecutiveFailures = 5;
    
    for (const num of sortedNumbers) {
        const paths = imageGroups[num];
        let found = false;
        for (const path of paths) {
            if (await checkImageExists(path)) {
                existingImages.push(path);
                found = true;
                consecutiveFailures = 0;
                break;
            }
        }
        if (!found) {
            consecutiveFailures++;
            if (consecutiveFailures >= maxConsecutiveFailures && existingImages.length > 0) break;
        }
    }
    
    if (cacheKey) {
        imageExistenceCache[cacheKey] = existingImages;
    }
    return existingImages;
}

// Check if image exists (HEAD fails on some servers/file://, so use Image)
function checkImageExists(imagePath) {
    return new Promise((resolve) => {
        const img = new Image();
        let resolved = false;
        const done = (ok) => {
            if (!resolved) { resolved = true; resolve(ok); }
        };
        img.onload = () => done(true);
        img.onerror = () => done(false);
        img.src = imagePath;
        setTimeout(() => done(false), 500);
    });
}

// Update selected color display
function updateSelectedColor(productType, color, isProject = false) {
    const subsection = document.querySelector(`[data-product="${productType}"]`);
    if (subsection) {
        const colorNameSpan = subsection.querySelector('.color-name');
        if (colorNameSpan) {
            if (isProject) {
                colorNameSpan.textContent = 'Projects';
            } else {
                colorNameSpan.textContent = color || 'None';
            }
        }
    }
}

// Reset all selections for a product type
function resetSelections(productType) {
    const subsection = document.querySelector(`[data-product="${productType}"]`);
    if (subsection) {
        // Reset color options
        const colorOptions = subsection.querySelectorAll('.color-option');
        colorOptions.forEach(option => option.classList.remove('selected'));
        
        // Reset projects button
        const projectsBtn = subsection.querySelector('.projects-btn');
        if (projectsBtn) {
            projectsBtn.classList.remove('active');
        }
    }
}

// Color Selection Functionality
document.querySelectorAll('.color-option').forEach(option => {
    option.addEventListener('click', function() {
        const productType = this.getAttribute('data-product');
        const color = this.getAttribute('data-color');
        
        // Reset all selections for this product
        resetSelections(productType);
        
        // Remove selected class from all color options in the same selector
        const parentSelector = this.closest('.color-selector');
        const siblings = parentSelector.querySelectorAll('.color-option');
        siblings.forEach(sibling => sibling.classList.remove('selected'));
        
        // Add selected class to clicked option
        this.classList.add('selected');
        
        // Update selected color text
        updateSelectedColor(productType, color, false);
        
        // Display images for selected color
        displayImages(productType, color, false);
    });
});

// Projects Button Functionality
document.querySelectorAll('.projects-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const productType = this.getAttribute('data-product');
        
        // Reset all selections for this product
        resetSelections(productType);
        
        // Toggle active state
        this.classList.add('active');
        
        // Update selected text
        updateSelectedColor(productType, null, true);
        
        // Display project images
        displayImages(productType, null, true);
    });
});

// Lightbox functionality
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');

let currentLightboxImages = [];
let currentLightboxIndex = 0;

function openLightbox(imageSrc, images = [], index = 0) {
    currentLightboxImages = images.length > 0 ? images : [imageSrc];
    currentLightboxIndex = index >= 0 ? index : currentLightboxImages.findIndex(img => img === imageSrc);
    if (currentLightboxIndex < 0) currentLightboxIndex = 0;
    
    lightboxImage.src = currentLightboxImages[currentLightboxIndex];
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    updateLightboxNavigation();
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    currentLightboxImages = [];
    currentLightboxIndex = 0;
}

function nextLightboxImage() {
    if (currentLightboxImages.length > 1) {
        currentLightboxIndex = (currentLightboxIndex + 1) % currentLightboxImages.length;
        lightboxImage.src = currentLightboxImages[currentLightboxIndex];
        updateLightboxNavigation();
    }
}

function prevLightboxImage() {
    if (currentLightboxImages.length > 1) {
        currentLightboxIndex = (currentLightboxIndex - 1 + currentLightboxImages.length) % currentLightboxImages.length;
        lightboxImage.src = currentLightboxImages[currentLightboxIndex];
        updateLightboxNavigation();
    }
}

function updateLightboxNavigation() {
    // Show/hide navigation arrows based on number of images
    if (currentLightboxImages.length > 1) {
        lightboxPrev.style.display = 'flex';
        lightboxNext.style.display = 'flex';
    } else {
        lightboxPrev.style.display = 'none';
        lightboxNext.style.display = 'none';
    }
}

// Close lightbox
lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Navigation buttons
if (lightboxPrev) {
    lightboxPrev.addEventListener('click', function(e) {
        e.stopPropagation();
        prevLightboxImage();
    });
}

if (lightboxNext) {
    lightboxNext.addEventListener('click', function(e) {
        e.stopPropagation();
        nextLightboxImage();
    });
}

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') {
        closeLightbox();
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        nextLightboxImage();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        prevLightboxImage();
    }
});

// Touch/swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

lightboxImage.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

lightboxImage.addEventListener('touchend', function(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, { passive: true });

function handleSwipe() {
    const swipeThreshold = 50; // Minimum distance for a swipe
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - next image
            nextLightboxImage();
        } else {
            // Swipe right - previous image
            prevLightboxImage();
        }
    }
}

// Add hover effect to color options
document.querySelectorAll('.color-option').forEach(option => {
    option.addEventListener('mouseenter', function() {
        if (!this.classList.contains('selected')) {
            this.style.transform = 'scale(1.1)';
        }
    });
    
    option.addEventListener('mouseleave', function() {
        if (!this.classList.contains('selected')) {
            this.style.transform = 'scale(1)';
        }
    });
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animation
document.querySelectorAll('.product-category, .feature-card, .contact-item, .accessory-category').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Load accessories images on page load
document.addEventListener('DOMContentLoaded', () => {
    const accessoryTypes = ['screws', 'trim', 'l-shape-corner', 'outside-corner', 'clips'];
    accessoryTypes.forEach(accessoryType => {
        displayAccessoryImages(accessoryType);
    });
    
    // Load project images by default for each product section
    displayImages('fluted-siding', null, true);
    displayImages('flat-siding', null, true);
    displayImages('decking', null, true);
    
    // Set Projects buttons as active by default and update selected text
    document.querySelectorAll('.projects-btn').forEach(btn => {
        btn.classList.add('active');
        const productType = btn.getAttribute('data-product');
        const selectedColorElement = btn.closest('.product-details').querySelector('.selected-color .color-name');
        if (selectedColorElement) {
            selectedColorElement.textContent = 'Projects';
        }
    });
    
    // Handle logo loading
    const logoImg = document.querySelector('.logo-img');
    const logoText = document.querySelector('.logo-text');
    if (logoImg && logoText) {
        logoImg.addEventListener('load', function() {
            this.classList.add('loaded');
            logoText.style.display = 'none'; // Hide text when logo loads
        });
        logoImg.addEventListener('error', function() {
            this.style.display = 'none';
            logoText.style.display = 'block'; // Show text if logo fails
        });
        // Check if image is already loaded (cached)
        if (logoImg.complete && logoImg.naturalHeight !== 0) {
            logoImg.classList.add('loaded');
            logoText.style.display = 'none';
        }
    }
});

// Display accessories images
async function displayAccessoryImages(accessoryType) {
    const galleryId = `${accessoryType}-gallery`;
    const gallery = document.getElementById(galleryId);
    
    if (!gallery) return;
    
    // Clear gallery and show loading message
    gallery.innerHTML = '<div class="placeholder-message">Loading images...</div>';
    
    const imagePaths = accessoriesImages[accessoryType] || [];
    
    // Filter to only show images that actually exist
    const existingImages = await checkImagesExist(imagePaths);
    
    // Clear gallery
    gallery.innerHTML = '';
    
    if (existingImages.length === 0) {
        // Show placeholder if no images found
        gallery.innerHTML = `
            <div class="placeholder-message">
                Upload images named image1.jpg, image2.jpg, etc. to images/accessories/${accessoryType}/
            </div>
        `;
        return;
    }
    
    // Check if we should use carousel (more than 4 images)
    const useCarousel = existingImages.length > 4;
    
    if (useCarousel) {
        // Create carousel structure
        createImageCarousel(gallery, existingImages, false, accessoryType, null);
    } else {
        // Display as grid for 4 or fewer images
        existingImages.forEach((imagePath, index) => {
            const img = document.createElement('img');
            img.src = imagePath;
            img.alt = `${accessoryType} - Image ${index + 1}`;
            img.className = 'gallery-image';
            img.loading = 'lazy';
            
            // Add loading state
            img.classList.add('loading');
            
            // Handle image load
            img.onload = () => {
                img.classList.remove('loading');
            };
            
            // Handle image error
            img.onerror = () => {
                img.classList.remove('loading');
                img.style.display = 'none';
            };
            
            // Open lightbox on click
            img.addEventListener('click', () => {
                openLightbox(imagePath, existingImages, index);
            });
            
            gallery.appendChild(img);
        });
    }
}
