// Hamburger Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Smooth Fade-In on Scroll
const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
  threshold: 0.3,
  rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll){
  entries.forEach(entry => {
    if(!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    appearOnScroll.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});

// Back to Top Button
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  if(window.scrollY > 500){
    backToTop.style.display = 'block';
  } else {
    backToTop.style.display = 'none';
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Order Form Submission (Placeholder)
const orderForm = document.getElementById('order-form');
const orderMessage = document.getElementById('order-message');

orderForm.addEventListener('submit', (e) => {
  e.preventDefault();
  orderMessage.textContent = `Thank you, ${orderForm['order-name'].value}! Your order for ${orderForm['order-product'].value} has been received.`;
  orderForm.reset();
});

// Newsletter Subscription Form (Placeholder)
const subscribeForm = document.getElementById('subscribe-form');
const subscribeMessage = document.getElementById('subscribe-message');

subscribeForm.addEventListener('submit', (e) => {
  e.preventDefault();
  subscribeMessage.textContent = `Thank you! ${subscribeForm['subscribe-email'].value} has been added to our newsletter.`;
  subscribeForm.reset();
});

 
