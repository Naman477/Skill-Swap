import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register plugins
gsap.registerPlugin(ScrollTrigger);

// Staggered fade-in animation for lists
export const staggeredFadeIn = (elements, delay = 0.1) => {
  gsap.from(elements, {
    opacity: 0,
    y: 30,
    stagger: delay,
    duration: 0.6,
    ease: "power2.out",
    scrollTrigger: {
      trigger: elements,
      start: "top 85%",
    }
  });
};

// Page transition animation
export const pageTransition = (element) => {
  gsap.from(element, {
    opacity: 0,
    y: 20,
    duration: 0.5,
    ease: "power2.out"
  });
};

// Card hover animation
export const cardHover = (element) => {
  element.addEventListener('mouseenter', () => {
    gsap.to(element, {
      y: -10,
      boxShadow: "0 20px 30px rgba(0, 0, 0, 0.15)",
      duration: 0.3,
      ease: "power2.out"
    });
  });

  element.addEventListener('mouseleave', () => {
    gsap.to(element, {
      y: 0,
      boxShadow: "0 5px 15px rgba(0, 0, 0, 0.08)",
      duration: 0.3,
      ease: "power2.out"
    });
  });
};

// Button hover animation
export const buttonHover = (element) => {
  element.addEventListener('mouseenter', () => {
    gsap.to(element, {
      scale: 1.05,
      duration: 0.2,
      ease: "power2.out"
    });
  });

  element.addEventListener('mouseleave', () => {
    gsap.to(element, {
      scale: 1,
      duration: 0.2,
      ease: "power2.out"
    });
  });
};

// Skill bar animation
export const animateSkillBar = (element, percentage) => {
  gsap.from(element, {
    width: 0,
    duration: 1.5,
    ease: "power2.out",
    delay: 0.3
  });
};

// Counter animation
export const animateCounter = (element, targetValue) => {
  const duration = 2;
  const startValue = 0;
  const increment = targetValue / (duration * 60); // 60fps
  let currentValue = startValue;

  const updateCounter = () => {
    currentValue += increment;
    if (currentValue >= targetValue) {
      element.textContent = targetValue.toLocaleString();
      return;
    }
    
    element.textContent = Math.floor(currentValue).toLocaleString();
    requestAnimationFrame(updateCounter);
  };

  updateCounter();
};

// Floating animation for elements
export const floatingAnimation = (element, amplitude = 10, duration = 3) => {
  gsap.to(element, {
    y: `-=${amplitude}px`,
    duration: duration,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut"
  });
};

// Pulse animation for elements
export const pulseAnimation = (element, scale = 1.05, duration = 1.5) => {
  gsap.to(element, {
    scale: scale,
    duration: duration,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut"
  });
};

// Initialize animations for common elements
export const initCommonAnimations = () => {
  // Animate all cards on scroll
  const cards = document.querySelectorAll('.interactive-card, .stat-card, .feature-card');
  if (cards.length > 0) {
    staggeredFadeIn(cards, 0.15);
  }

  // Add hover effects to buttons
  const buttons = document.querySelectorAll('.btn');
  buttons.forEach(button => {
    buttonHover(button);
  });

  // Add hover effects to cards
  cards.forEach(card => {
    cardHover(card);
  });

  // Animate stat numbers
  const statNumbers = document.querySelectorAll('.stat-number');
  statNumbers.forEach(stat => {
    const targetValue = parseInt(stat.textContent.replace(/,/g, ''));
    if (!isNaN(targetValue)) {
      // Reset to 0 for animation
      stat.textContent = '0';
      ScrollTrigger.create({
        trigger: stat,
        start: "top 85%",
        onEnter: () => animateCounter(stat, targetValue)
      });
    }
  });
};