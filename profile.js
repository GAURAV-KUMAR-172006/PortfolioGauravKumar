// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Navbar shadow on scroll
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  nav.classList.toggle('scrolled', window.scrollY > 50);
});

// Scroll reveal animation
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, {
  threshold: 0.1
});

document.querySelectorAll('section, .project, .skills-list span, .skill-category, .project-card, .contact-item').forEach(el => {
  el.classList.add('hidden');
  observer.observe(el);
});

// Flashcard functionality
document.addEventListener('DOMContentLoaded', function() {
  const flashcards = document.querySelectorAll('.flashcard');
  
  // Add click functionality to flip cards manually
  flashcards.forEach(card => {
    card.addEventListener('click', function() {
      this.classList.toggle('flipped');
    });
  });
  
  // Auto-rotation with pause on hover
  flashcards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.classList.remove('auto-rotate');
    });
    
    card.addEventListener('mouseleave', function() {
      this.classList.add('auto-rotate');
    });
  });
  
  // Add keyboard navigation for accessibility
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      const focusedCard = document.querySelector('.flashcard:focus');
      if (focusedCard) {
        focusedCard.classList.toggle('flipped');
        e.preventDefault();
      }
    }
  });
  
  // Add focus styles for keyboard navigation
  flashcards.forEach(card => {
    card.setAttribute('tabindex', '0');
    card.addEventListener('focus', function() {
      this.style.outline = '2px solid var(--accent)';
      this.style.outlineOffset = '2px';
    });
    
    card.addEventListener('blur', function() {
      this.style.outline = 'none';
    });
  });
});

// Enhanced typing effect for intro header
const typedText = [
  "Computer Science Engineer", 
  "Problem Solver", 
  "Developer", 
  "Tech Enthusiast",
  "Innovation Seeker"
];
let index = 0, charIndex = 0;
const typeElement = document.querySelector("header p:last-child");

function typeLoop() {
  if (!typeElement) return;
  if (charIndex < typedText[index].length) {
    typeElement.textContent = typedText[index].substring(0, charIndex + 1);
    charIndex++;
    setTimeout(typeLoop, 100);
  } else {
    setTimeout(() => {
      charIndex = 0;
      index = (index + 1) % typedText.length;
      typeLoop();
    }, 2000);
  }
}

if (typeElement) typeLoop();

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const hero = document.querySelector('.hero');
  if (hero) {
    const rate = scrolled * -0.5;
    hero.style.transform = `translateY(${rate}px)`;
  }
});

// Add skill tag animation on scroll
const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const skillTags = entry.target.querySelectorAll('.skill-tag');
      skillTags.forEach((tag, index) => {
        setTimeout(() => {
          tag.style.animation = 'pop 0.6s ease-in-out';
        }, index * 100);
      });
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.skill-category').forEach(category => {
  skillObserver.observe(category);
});

// Add project card hover effects
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-10px) scale(1.02)';
  });
  
  card.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0) scale(1)';
  });
});

// Add smooth reveal for contact items
const contactObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'fadeIn 0.8s ease-out forwards';
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.contact-item').forEach(item => {
  contactObserver.observe(item);
});
