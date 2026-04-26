/**
 * Holika Dahan Website - Interactive JavaScript
 * Enhanced with special features for TODAY IS HOLIKA DAHAN!
 * Handles: Mobile Menu, Navbar Scroll, Countdown, Scroll Animations, Ember Particles
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all functions
  initMobileMenu();
  initNavbarScroll();
  initCountdown();
  initScrollReveal();
  initEmberParticles();
  initSmoothScroll();
  initSpecialTodayFeatures();
});

/**
 * Mobile Menu Toggle
 */
function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
      }
    });
  }
}

/**
 * Navbar Scroll Effect
 */
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');

  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }
}

/**
 * Countdown Timer to Holi (Phalgun Poornima)
 * Holi is celebrated on the full moon day of Phalgun month
 */
function initCountdown() {
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  function getNextHoliDate() {
    const now = new Date();
    const currentYear = now.getFullYear();
    
    // Holi is typically in March (Phalgun Poornima)
    // Approximate date: Second full moon in the year or around March 15-20
    // For simplicity, we'll set it to March 14th (typical Holi date)
    let holiDate = new Date(currentYear, 2, 14); // Month is 0-indexed (2 = March)
    
    // If Holi has passed this year, get next year's date
    if (now > holiDate) {
      holiDate = new Date(currentYear + 1, 2, 14);
    }
    
    // Set to evening (6 PM) for the celebration
    holiDate.setHours(18, 0, 0, 0);
    
    return holiDate;
  }

  function updateCountdown() {
    const now = new Date();
    const holiDate = getNextHoliDate();
    const diff = holiDate - now;

    if (diff <= 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minutesEl.textContent = '00';
      secondsEl.textContent = '00';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    daysEl.textContent = days.toString().padStart(2, '0');
    hoursEl.textContent = hours.toString().padStart(2, '0');
    minutesEl.textContent = minutes.toString().padStart(2, '0');
    secondsEl.textContent = seconds.toString().padStart(2, '0');
  }

  // Update countdown immediately and then every second
  updateCountdown();
  setInterval(updateCountdown, 1000);
}

/**
 * Scroll Reveal Animations
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  if (revealElements.length === 0) return;

  const revealOnScroll = () => {
    revealElements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      
      // Trigger when element is 100px below the viewport
      if (elementTop < windowHeight - 100) {
        element.classList.add('active');
      }
    });
  };

  // Initial check
  revealOnScroll();

  // Check on scroll with throttle
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        revealOnScroll();
        ticking = false;
      });
      ticking = true;
    }
  });
}

/**
 * Ember Particle Animation
 */
function initEmberParticles() {
  const emberContainer = document.getElementById('emberParticles');
  
  if (!emberContainer) return;

  // Create embers dynamically
  function createEmber() {
    const ember = document.createElement('div');
    ember.classList.add('ember');
    
    // Random position
    const left = Math.random() * 100;
    const size = Math.random() * 4 + 2;
    const delay = Math.random() * 5;
    const duration = Math.random() * 8 + 6;
    
    ember.style.left = `${left}%`;
    ember.style.width = `${size}px`;
    ember.style.height = `${size}px`;
    ember.style.animationDelay = `${delay}s`;
    ember.style.animationDuration = `${duration}s`;
    
    // Random color variations
    const colors = ['#ff6b00', '#e63900', '#ffb800', '#ff4500'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    ember.style.background = randomColor;
    ember.style.boxShadow = `0 0 ${size * 2}px ${randomColor}, 0 0 ${size * 4}px ${randomColor}`;
    
    emberContainer.appendChild(ember);
    
    // Remove ember after animation completes
    setTimeout(() => {
      ember.remove();
    }, (duration + delay) * 1000);
  }

  // Create initial embers
  for (let i = 0; i < 30; i++) {
    setTimeout(createEmber, i * 200);
  }

  // Continuously create new embers
  setInterval(createEmber, 300);
}

/**
 * Smooth Scroll for Navigation Links
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      // Skip if it's just "#"
      if (href === '#') return;
      
      const target = document.querySelector(href);
      
      if (target) {
        e.preventDefault();
        
        const navbarHeight = document.querySelector('.navbar').offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

/**
 * Share Wish Functions
 */
function shareWish(platform) {
  const wishText = "May the colors of Holi bring joy, love, and prosperity into your life! Happy Holi! 🎨🔥 #HolikaDahan #Holi";
  const url = window.location.href;
  
  let shareUrl = '';
  
  switch(platform) {
    case 'whatsapp':
      shareUrl = `https://wa.me/?text=${encodeURIComponent(wishText)}`;
      break;
    case 'facebook':
      shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(wishText)}`;
      break;
    case 'twitter':
      shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(wishText)}&url=${encodeURIComponent(url)}`;
      break;
  }
  
  if (shareUrl) {
    window.open(shareUrl, '_blank', 'width=600,height=400');
  }
}

function copyWish() {
  const wishText = "May the colors of Holi bring joy, love, and prosperity into your life! Happy Holi! 🎨🔥";
  
  navigator.clipboard.writeText(wishText).then(() => {
    // Show feedback
    const btn = event.target.closest('.share-btn');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<span>✓</span> Copied!';
    btn.style.background = 'var(--fire-orange)';
    btn.style.color = 'white';
    
    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.style.background = '';
      btn.style.color = '';
    }, 2000);
  }).catch(err => {
    console.error('Failed to copy:', err);
  });
}

// Add CSS for share button hover effect
const style = document.createElement('style');
style.textContent = `
  .share-btn.copied {
    background: var(--fire-orange) !important;
    color: white !important;
  }
`;
document.head.appendChild(style);

/**
 * Special Today Features - For Holika Dahan Day!
 */
function initSpecialTodayFeatures() {
  // Check if today is around Holi (within 3 days)
  const now = new Date();
  const month = now.getMonth(); // 2 = March
  const date = now.getDate();
  
  // Show special message if it's Holika Dahan day (around March 14-15)
  const isHolikaDahanTime = (month === 2 && date >= 13 && date <= 16);
  
  if (isHolikaDahanTime) {
    // Update hero badge to celebrate
    const heroBadge = document.querySelector('.hero-badge');
    if (heroBadge) {
      heroBadge.textContent = '🔥 TODAY IS HOLIKA DAHAN! 🔥';
      heroBadge.style.animation = 'celebrate-pulse 0.5s ease infinite';
      heroBadge.style.background = 'var(--gradient-fire)';
      heroBadge.style.border = 'none';
      heroBadge.style.color = 'white';
    }
    
    // Add countdown message
    const countdownMessage = document.getElementById('countdownMessage');
    if (countdownMessage) {
      countdownMessage.innerHTML = '🎉 Happy Holika Dahan! Celebrate the victory of good over evil! 🎉';
    }
    
    // Add more embers for celebration
    addExtraCelebration();
  }
}

/**
 * Add extra celebration effects
 */
function addExtraCelebration() {
  const emberContainer = document.getElementById('emberParticles');
  if (!emberContainer) return;
  
  // Add more embers for celebration
  setInterval(() => {
    for (let i = 0; i < 5; i++) {
      createExtraEmber(emberContainer);
    }
  }, 500);
}

function createExtraEmber(container) {
  const ember = document.createElement('div');
  ember.classList.add('ember');
  
  const left = Math.random() * 100;
  const size = Math.random() * 6 + 3;
  const delay = Math.random() * 2;
  const duration = Math.random() * 5 + 4;
  
  ember.style.left = `${left}%`;
  ember.style.width = `${size}px`;
  ember.style.height = `${size}px`;
  ember.style.animationDelay = `${delay}s`;
  ember.style.animationDuration = `${duration}s`;
  
  const colors = ['#ff6b00', '#e63900', '#ffb800', '#ff4500', '#ffd700'];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  ember.style.background = randomColor;
  ember.style.boxShadow = `0 0 ${size * 2}px ${randomColor}, 0 0 ${size * 4}px ${randomColor}`;
  
  container.appendChild(ember);
  
  setTimeout(() => {
    ember.remove();
  }, (duration + delay) * 1000);
}
