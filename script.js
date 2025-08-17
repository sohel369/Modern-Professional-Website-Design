
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      hamburger.textContent = navMenu.classList.contains('active') ? '✕' : '☰';
      hamburger.setAttribute('aria-label', navMenu.classList.contains('active') ? 'Close menu' : 'Open menu');
});

// Close menu when clicking a link
document.querySelectorAll('.nav-menu a').forEach(link => {
      link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.textContent = '☰';
            hamburger.setAttribute('aria-label', 'Open menu');
      });
});

// Set domain name
document.getElementById('domainName').textContent = window.location.hostname;




const domainNameValue = "drsmithclinic.com";

// Inject the domain name into both headers
document.addEventListener("DOMContentLoaded", function () {
      const domainNameElem = document.getElementById("domainName");
      if (domainNameElem) {
            domainNameElem.textContent = domainNameValue;
      }
      const domainNameElemBlog = document.getElementById("domainNameBlog");
      if (domainNameElemBlog) {
            domainNameElemBlog.textContent = domainNameValue;
      }
});

// Appointment Form Validation
document.getElementById('appointmentForm')?.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const date = document.getElementById('date').value;
      const message = document.getElementById('message').value.trim();
      const formMessage = document.getElementById('formMessage');

      if (name && email && date && message) {
            formMessage.style.color = 'green';
            formMessage.textContent = 'Thank you! Your appointment request has been submitted.';
            this.reset();
      } else {
            formMessage.style.color = 'red';
            formMessage.textContent = 'Please fill in all fields.';
      }
});