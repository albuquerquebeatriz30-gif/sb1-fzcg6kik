// FAQ Toggle Functionality
function toggleFaq(element) {
    const faqItem = element.parentElement;
    const answer = faqItem.querySelector('.faq-answer');
    const toggle = element.querySelector('.faq-toggle');
    
    // Close all other FAQ items
    const allFaqItems = document.querySelectorAll('.faq-item');
    allFaqItems.forEach(item => {
        if (item !== faqItem) {
            item.classList.remove('active');
            const otherAnswer = item.querySelector('.faq-answer');
            const otherToggle = item.querySelector('.faq-toggle');
            otherAnswer.classList.remove('active');
            otherToggle.style.transform = 'rotate(0deg)';
        }
    });
    
    // Toggle current FAQ item
    faqItem.classList.toggle('active');
    answer.classList.toggle('active');
    
    if (faqItem.classList.contains('active')) {
        toggle.style.transform = 'rotate(45deg)';
    } else {
        toggle.style.transform = 'rotate(0deg)';
    }
}

// Purchase Button Handler
function handlePurchase() {
    // Add your purchase logic here
    // This could redirect to a payment processor, open a modal, etc.
    alert('Redirecionando para o checkout... 🛒\n\nEm uma implementação real, aqui você redirecionaria para sua plataforma de pagamento (Hotmart, Monetizze, etc.)');
    
    // Example redirect (uncomment and modify as needed):
    // window.open('https://seu-link-de-checkout.com', '_blank');
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add animation on scroll for elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Carousel Functionality
class FlavorCarousel {
    constructor() {
        this.track = document.getElementById('carouselTrack');
        this.slides = document.querySelectorAll('.carousel-slide');
        
        this.currentIndex = 0;
        this.slideWidth = 265; // 250px + 15px margin
        
        this.updateCarousel();
        this.startAutoPlay();
    }
    
    updateCarousel() {
        const offset = -this.currentIndex * this.slideWidth;
        this.track.style.transform = `translateX(${offset}px)`;
    }
    
    nextSlide() {
        this.currentIndex++;
        if (this.currentIndex >= this.slides.length) {
            this.currentIndex = 0;
        }
        this.updateCarousel();
    }
    
    startAutoPlay() {
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, 4000);
    }
}

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.benefit-item, .problem-item, .testimonial, .bonus-item');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Initialize carousel
    if (document.getElementById('carouselTrack')) {
        new FlavorCarousel();
    }
});

// Add click tracking for analytics (optional)
function trackClick(elementName) {
    // Add your analytics tracking code here
    console.log(`Clicked: ${elementName}`);
    
    // Example Google Analytics tracking (uncomment if using GA):
    // gtag('event', 'click', {
    //     'event_category': 'CTA',
    //     'event_label': elementName
    // });
}

// Add event listeners to CTA buttons for tracking
document.addEventListener('DOMContentLoaded', function() {
    const ctaButtons = document.querySelectorAll('.cta-button');
    const purchaseBtn = document.querySelector('.elegant-purchase-btn');
    
    ctaButtons.forEach((button, index) => {
        button.addEventListener('click', function() {
            trackClick(`CTA Button ${index + 1}`);
        });
    });
    
    if (purchaseBtn) {
        purchaseBtn.addEventListener('click', function() {
            trackClick('Purchase Button');
        });
    }
});