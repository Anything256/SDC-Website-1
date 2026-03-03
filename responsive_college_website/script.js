// 1. Mobile Hamburger Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// 2. Scroll Animations (Intersection Observer)
const fadeElements = document.querySelectorAll('.fade-in');

const appearOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add('visible');
        }
    });
}, appearOptions);

fadeElements.forEach(element => {
    appearOnScroll.observe(element);
});

// 3. Navbar Scroll Effect (Highlight active link)
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// 4. Functional Contact Form with EmailJS
const contactForm = document.getElementById('contact-form');
const formMsg = document.getElementById('form-msg');
const submitBtn = document.querySelector('.submit-btn');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Validate that all fields are filled
    if(name && email && message) {
        
        // Show loading state
        submitBtn.innerText = "Sending...";
        submitBtn.disabled = true;

        // Send email via EmailJS
        // Using your provided Service ID: service_r4hm4n and Template ID: template_ddlgc0t
        emailjs.sendForm('', contactForm)
            .then(() => {
                // Success feedback
                formMsg.style.color = "#4CAF50"; 
                formMsg.textContent = "Success! Message sent to Rahaman.";
                contactForm.reset(); // Clear the inputs
            }, (error) => {
                // Error feedback
                formMsg.style.color = "#ff6b6b"; 
                formMsg.textContent = "Failed to send. Please try again.";
                console.error('EmailJS Error:', error);
            })
            .finally(() => {
                // Restore button state
                submitBtn.innerText = "Send Message";
                submitBtn.disabled = false;
                
                // Clear the status message after 5 seconds
                setTimeout(() => {
                    formMsg.textContent = "3";
                }, 5000);
            });
            
    } else {
        // Validation error
        formMsg.style.color = "#ff6b6b";
        formMsg.textContent = "Please fill out all fields.";
    }
});