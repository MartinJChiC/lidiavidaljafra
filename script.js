// Mobile menu toggle
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const navMenu = document.getElementById('nav-menu');

        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });

        // Smooth scrolling for navigation links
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

        // Scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        // Observe all elements with fade-in class
        document.querySelectorAll('.fade-in').forEach(el => {
            observer.observe(el);
        });

        // Form submission
        document.querySelector('.contact-form').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const phone = formData.get('phone');
            const message = formData.get('message');
            
            // Create WhatsApp message
            const whatsappMessage = `¡Hola Lidia! Me llamo ${name}.%0A%0A${message}%0A%0AMis datos de contacto:%0AEmail: ${email}%0ATeléfono: ${phone}`;
            
            // Open WhatsApp (you can replace this number with the actual WhatsApp number)
            const whatsappUrl = `https://wa.me/529861139317?text=${whatsappMessage}`;
            window.open(whatsappUrl, '_blank');
            
            // Show success message
            alert('¡Gracias por tu consulta! Te estoy redirigiendo a WhatsApp para continuar la conversación.');
            
            // Reset form
            this.reset();
        });

        // Dynamic content updates (easy to change)
        const siteContent = {
            phone: '+52 986 113 93 17',
            email: 'lidia.vidal@gmail.com',
            location: 'Mérida, Yucatán, México',
            whatsappNumber: '5299912345678', // Without + sign for WhatsApp URL
            facebookUrl: 'https://facebook.com/lidia.vidal.consultora',
            instagramUrl: 'https://instagram.com/lidia.vidal.jafra',
            // Logo URL - easy to change
            logoUrl: 'img/log2.png',
            // About image URL - easy to change
            aboutImageUrl: 'img/sobremi.png'
        };

        // Update content dynamically
        function updateSiteContent() {
            // Update contact information
            document.getElementById('phone-number').textContent = siteContent.phone;
            document.getElementById('email').textContent = siteContent.email;
            document.getElementById('location').textContent = siteContent.location;
            
            // Update social media links
            document.getElementById('facebook-link').href = siteContent.facebookUrl;
            document.getElementById('instagram-link').href = siteContent.instagramUrl;
            document.getElementById('whatsapp-link').href = `https://wa.me/${siteContent.whatsappNumber}`;
            
            // Update logo (easy to change by replacing the logoUrl in siteContent)
            document.getElementById('logo').src = siteContent.logoUrl;
            
            // Update about image (easy to change by replacing the aboutImageUrl in siteContent)
            document.getElementById('about-image').src = siteContent.aboutImageUrl;
        }

        // Initialize content updates
        updateSiteContent();

        // Header background change on scroll
        window.addEventListener('scroll', () => {
            const header = document.querySelector('.header');
            if (window.scrollY > 100) {
                header.style.background = 'rgba(255, 255, 255, 0.98)';
                header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
            } else {
                header.style.background = 'rgba(255, 255, 255, 0.95)';
                header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
            }
        });

        // Add hover effects to product cards
        document.querySelectorAll('.product-card').forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-8px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(-5px) scale(1)';
            });
        });

        // Add click-to-call functionality
        document.getElementById('phone-number').addEventListener('click', function() {
            window.location.href = `tel:${siteContent.phone}`;
        });

        // Add click-to-email functionality
        document.getElementById('email').addEventListener('click', function() {
            window.location.href = `mailto:${siteContent.email}`;
        });

        // Parallax effect for hero section
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const hero = document.querySelector('.hero');
            if (hero) {
                const rate = scrolled * -0.5;
                hero.style.transform = `translateY(${rate}px)`;
            }
        });

        console.log('🌸 Lidia Vidal - Consultora Jafra | Sitio web cargado exitosamente');
        console.log('💄 Para cambiar el logo: modifica siteContent.logoUrl');
        console.log('📸 Para cambiar imágenes: modifica las URLs en siteContent');
        console.log('📱 Para cambiar información de contacto: modifica el objeto siteContent');