// Gallery Data
const galleryImages = [
    {
        id: 1,
        url: "https://images.unsplash.com/photo-1606964212858-c215029db704?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTV8MHwxfHNlYXJjaHwzfHxsb2dpc3RpY3N8ZW58MHx8fHwxNzc1MDI3ODMzfDA&ixlib=rb-4.1.0&q=85",
        title: "Modern Fleet",
        category: "fleet"
    },
    {
        id: 2,
        url: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTV8MHwxfHNlYXJjaHwyfHxsb2dpc3RpY3N8ZW58MHx8fHwxNzc1MDI3ODMzfDA&ixlib=rb-4.1.0&q=85",
        title: "Cargo Operations",
        category: "operations"
    },
    {
        id: 3,
        url: "https://images.pexels.com/photos/8783533/pexels-photo-8783533.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
        title: "Warehouse Facility",
        category: "warehouse"
    },
    {
        id: 4,
        url: "https://images.unsplash.com/photo-1591768793355-74d04bb6608f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzd8MHwxfHNlYXJjaHw0fHx0cnVja3N8ZW58MHx8fHwxNzc1MDI3ODM5fDA&ixlib=rb-4.1.0&q=85",
        title: "Highway Transport",
        category: "fleet"
    },
    {
        id: 5,
        url: "https://images.unsplash.com/photo-1616432043562-3671ea2e5242?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzd8MHwxfHNlYXJjaHwzfHx0cnVja3N8ZW58MHx8fHwxNzc1MDI3ODM5fDA&ixlib=rb-4.1.0&q=85",
        title: "Delivery Fleet",
        category: "delivery"
    },
    {
        id: 6,
        url: "https://images.pexels.com/photos/11155557/pexels-photo-11155557.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
        title: "Logistics Hub",
        category: "operations"
    },
    {
        id: 7,
        url: "https://images.unsplash.com/photo-1492168732976-2676c584c675?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzd8MHwxfHNlYXJjaHwyfHx0cnVja3N8ZW58MHx8fHwxNzc1MDI3ODM5fDA&ixlib=rb-4.1.0&q=85",
        title: "Transport Solutions",
        category: "fleet"
    },
    {
        id: 8,
        url: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTV8MHwxfHNlYXJjaHwxfHxsb2dpc3RpY3N8ZW58MHx8fHwxNzc1MDI3ODMzfDA&ixlib=rb-4.1.0&q=85",
        title: "Global Reach",
        category: "operations"
    }
];

// Header Scroll Effect
window.addEventListener('scroll', function() {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.classList.toggle('active');
}

function closeMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.classList.remove('active');
}

// Smooth Scroll to Contact
function scrollToContact() {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}

// Gallery Initialization
function initGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    renderGallery('all');
}

// Render Gallery
function renderGallery(filter) {
    const galleryGrid = document.getElementById('galleryGrid');
    galleryGrid.innerHTML = '';

    const filteredImages = filter === 'all' 
        ? galleryImages 
        : galleryImages.filter(img => img.category === filter);

    filteredImages.forEach(image => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.onclick = () => openLightbox(image);
        
        galleryItem.innerHTML = `
            <img src="${image.url}" alt="${image.title}">
            <div class="gallery-overlay">
                <h3 class="gallery-title">${image.title}</h3>
                <span class="gallery-category">${image.category.charAt(0).toUpperCase() + image.category.slice(1)}</span>
            </div>
        `;
        
        galleryGrid.appendChild(galleryItem);
    });
}

// Gallery Filter
document.addEventListener('DOMContentLoaded', function() {
    initGallery();
    
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const filter = this.getAttribute('data-filter');
            renderGallery(filter);
        });
    });
});

// Lightbox Functions
function openLightbox(image) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxCategory = document.getElementById('lightboxCategory');
    
    lightboxImage.src = image.url;
    lightboxTitle.textContent = image.title;
    lightboxCategory.textContent = image.category.charAt(0).toUpperCase() + image.category.slice(1);
    
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close lightbox when clicking outside the image
document.getElementById('lightbox')?.addEventListener('click', function(e) {
    if (e.target === this) {
        closeLightbox();
    }
});

// Contact Form Submission
document.getElementById('contactForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        message: document.getElementById('message').value
    };
    
    console.log('Form submitted:', formData);
    
    showToast('Message sent successfully! We will contact you soon.', 'success');
    
    this.reset();
});

// Toast Notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = 'toast show';
    
    if (type === 'error') {
        toast.classList.add('error');
    }
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', function(e) {
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    
    if (mobileMenu.classList.contains('active') && 
        !mobileMenu.contains(e.target) && 
        !mobileMenuBtn.contains(e.target)) {
        closeMobileMenu();
    }
});

// Add scroll animations (optional)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe sections for animation
document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});