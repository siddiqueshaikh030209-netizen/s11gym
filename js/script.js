document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    const icon = btn.querySelector('i');

    btn.addEventListener('click', () => {
        menu.classList.toggle('hidden');
        if(menu.classList.contains('hidden')){
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        } else {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        }
    });

    // Close mobile menu on link click
    const mobileLinks = menu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.add('hidden');
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        });
    });

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('py-4', 'bg-black', 'shadow-lg');
            navbar.classList.remove('py-6', 'bg-transparent');
        } else {
            navbar.classList.add('py-6', 'bg-transparent');
            navbar.classList.remove('py-4', 'bg-black', 'shadow-lg');
        }
    });

    // Parallax Effect for Hero Background
    const heroBg = document.getElementById('hero-bg');
    window.addEventListener('scroll', () => {
        const scrollPosition = window.pageYOffset;
        if(heroBg && scrollPosition < window.innerHeight) {
            heroBg.style.transform = `translateY(${scrollPosition * 0.4}px) scale(1.05)`;
        }
    });

    // Intersection Observer for Scroll Animations
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        root: null,
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 3D Tilt Effect on Mouse Move
    const tiltWrappers = document.querySelectorAll('.tilt-wrapper');
    
    tiltWrappers.forEach(wrapper => {
        const tiltElement = wrapper.querySelector('.tilt-element') || wrapper;
        
        wrapper.addEventListener('mousemove', (e) => {
            const rect = wrapper.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const xRotation = ((y - rect.height / 2) / rect.height) * -20;
            const yRotation = ((x - rect.width / 2) / rect.width) * 20;
            
            wrapper.style.transform = `perspective(1000px) rotateX(${xRotation}deg) rotateY(${yRotation}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        
        wrapper.addEventListener('mouseleave', () => {
            wrapper.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            wrapper.style.transition = 'transform 0.5s ease-out';
        });
        
        wrapper.addEventListener('mouseenter', () => {
            wrapper.style.transition = 'none';
        });
    });

    // WhatsApp Contact Form Handling
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Capture Input Values
            const fName = document.getElementById('fname').value.trim();
            const lName = document.getElementById('lname').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const message = document.getElementById('message').value.trim();
            const btnText = document.getElementById('btn-text');
            
            // Basic Validation Check (already covered by HTML5 'required' but good for safety)
            if(!fName || !lName || !phone || !message) {
                alert("Please fill in all required fields.");
                return;
            }

            // Provide visual feedback
            const originalText = btnText.innerText;
            btnText.innerText = "Redirecting...";
            
            // Construct Message
            const fullName = `${fName} ${lName}`;
            const textMessage = `*New Inquiry from Website*\n\n*Name:* ${fullName}\n*Phone:* ${phone}\n*Message:* ${message}`;
            
            // Encode for URL
            const targetPhone = "918149733044";
            const encodedText = encodeURIComponent(textMessage);
            const whatsappURL = `https://wa.me/${targetPhone}?text=${encodedText}`;
            
            // Small artificial delay for UX feedback before redirect
            setTimeout(() => {
                btnText.innerText = "Sent!";
                window.open(whatsappURL, '_blank');
                
                // Reset form and btn
                setTimeout(() => {
                    contactForm.reset();
                    btnText.innerText = originalText;
                }, 2000);
            }, 600);
        });
    }
});
