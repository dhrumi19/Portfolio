document.addEventListener('DOMContentLoaded', () => {

    // =============================================
    // PAGE LOADER
    // =============================================
    const loader = document.getElementById('page-loader');
    window.addEventListener('load', () => {
        setTimeout(() => loader.classList.add('loaded'), 500);
    });

    // =============================================
    // PARTICLES CANVAS
    // =============================================
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
        constructor() { this.reset(); }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 1.5 + 0.3;
            this.speedX = (Math.random() - 0.5) * 0.3;
            this.speedY = (Math.random() - 0.5) * 0.3;
            this.opacity = Math.random() * 0.5 + 0.1;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
        }
        draw() {
            const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = isDark
                ? `rgba(168, 85, 247, ${this.opacity})`
                : `rgba(124, 58, 237, ${this.opacity * 0.6})`;
            ctx.fill();
        }
    }

    for (let i = 0; i < 80; i++) particles.push(new Particle());

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });

        // Draw connections
        particles.forEach((a, i) => {
            particles.slice(i + 1).forEach(b => {
                const dist = Math.hypot(a.x - b.x, a.y - b.y);
                if (dist < 100) {
                    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.strokeStyle = isDark
                        ? `rgba(168, 85, 247, ${0.08 * (1 - dist / 100)})`
                        : `rgba(124, 58, 237, ${0.05 * (1 - dist / 100)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            });
        });

        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    // =============================================
    // THEME TOGGLE
    // =============================================
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;

    const savedTheme = localStorage.getItem('theme') || 'dark';
    html.setAttribute('data-theme', savedTheme);

    themeToggle.addEventListener('click', () => {
        const current = html.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
    });

    // =============================================
    // NAVBAR SCROLL EFFECT + ACTIVE LINKS
    // =============================================
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        let current = '';
        sections.forEach(s => {
            if (window.scrollY >= s.offsetTop - 200) current = s.getAttribute('id');
        });
        navLinks.forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href') === `#${current}`) a.classList.add('active');
        });
    });

    // =============================================
    // MOBILE MENU
    // =============================================
    const hamburger = document.getElementById('hamburger');
    const navLinksEl = document.getElementById('nav-links');

    hamburger.addEventListener('click', () => navLinksEl.classList.toggle('active'));

    // =============================================
    // TYPING EFFECT
    // =============================================
    const typingText = document.querySelector('.typing-text');
    const phrases = ['Computer Science Student', 'Full Stack Developer', 'Data Analyst', 'UI/UX Enthusiast'];
    let phraseIndex = 0, charIndex = 0, isDeleting = false, typingDelay = 100;

    function typeEffect() {
        const current = phrases[phraseIndex];
        typingText.textContent = isDeleting
            ? current.substring(0, charIndex - 1)
            : current.substring(0, charIndex + 1);

        charIndex += isDeleting ? -1 : 1;
        typingDelay = isDeleting ? 50 : 130;

        if (!isDeleting && charIndex === current.length) { isDeleting = true; typingDelay = 1800; }
        else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingDelay = 500;
        }
        setTimeout(typeEffect, typingDelay);
    }
    if (typingText) setTimeout(typeEffect, 1200);

    // =============================================
    // SMOOTH SCROLL
    // =============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            navLinksEl.classList.remove('active');
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // =============================================
    // TAB SWITCHING
    // =============================================
    document.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById(tab.getAttribute('data-target')).classList.add('active');
        });
    });

    // =============================================
    // SCROLL ANIMATIONS
    // =============================================
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show-anim');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.hidden-fade-up, .hidden-slide-left, .hidden-slide-right')
        .forEach(el => observer.observe(el));

    // =============================================
    // CERTIFICATE MODAL
    // =============================================
    const modal = document.getElementById('certModal');
    const closeModal = document.querySelector('.close-modal');
    const modalImg = document.getElementById('modal-cert-image');

    document.querySelectorAll('.view-cert').forEach(btn => {
        btn.addEventListener('click', () => {
            modalImg.src = btn.getAttribute('data-cert');
            modal.classList.add('show');
        });
    });

    closeModal.addEventListener('click', () => modal.classList.remove('show'));
    window.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('show'); });

    // =============================================
    // PROJECT OVERLAY
    // =============================================
    const projectsData = {
        "1": {
            title: "DiwaliSales Data Analysis WebApp",
            desc: "The Diwali Sales Data Analysis Web Application is a Django-based platform that allows users to upload Diwali sales data in CSV format and automatically perform data cleaning, exploratory data analysis (EDA), and basic machine learning analysis. The application visualizes key business insights—top customers, best-selling categories, gender/age trends, and state-wise performance—using interactive charts.",
            tech: [{name:"Python",icon:"fab fa-python"},{name:"Django",icon:"fas fa-server"},{name:"Pandas",icon:"fas fa-table"},{name:"Matplotlib",icon:"fas fa-chart-pie"}],
            features: ["<strong>Automated EDA</strong> — Generates visual insights from raw CSV data.","<strong>Data Cleaning</strong> — Handles missing values and formatting issues automatically.","<strong>ML Integration</strong> — Basic machine learning models to forecast trends.","<strong>Interactive Dashboards</strong> — Clear and responsive charts for easy interpretation."],
            github: "https://github.com/dhrumi19/Diwali-Sales-Data-Python",
            image: "images/Diwali Sales.png"
        },
        "2": {
            title: "Dreamland Destination",
            desc: "Dreamland Destination is a Django-based web application designed to provide an easy and user-friendly travel booking platform. It allows users to explore various destinations, view details, and book travel packages online. The system includes features like user authentication, booking management, and payment integration, along with an admin panel to manage destinations, users, and bookings.",
            tech: [{name:"Django",icon:"fas fa-server"},{name:"Python",icon:"fab fa-python"},{name:"HTML/CSS",icon:"fab fa-html5"}],
            features: ["<strong>User-friendly Booking</strong> — Travel booking platform with user dashboard.","<strong>Admin Panel</strong> — Complete management for destinations, users, and bookings.","<strong>Destination Browsing</strong> — Detailed info including images, price, and descriptions.","<strong>Secure Transactions</strong> — Payment gateway integration.","<strong>Reviews & Ratings</strong> — Built-in system for destination reviews."],
            github: "https://github.com/dhrumi19/Dreamland_Destination",
            image: "images/Dreamland Destination.png"
        },
        "3": {
            title: "Eventrix",
            desc: "Eventrix is a web-based Event Management System developed using Django. It allows users to explore, book, and manage events efficiently, while providing administrators full control over event creation and user management. The system also includes an automated reminder feature to notify users about upcoming events.",
            tech: [{name:"Django",icon:"fas fa-server"},{name:"Python",icon:"fab fa-python"},{name:"Bootstrap",icon:"fab fa-bootstrap"},{name:"SQLite",icon:"fas fa-database"}],
            features: ["<strong>User Auth</strong> — Secure registration and login for all users.","<strong>Admin Controls</strong> — Event creation and management via Admin Dashboard.","<strong>Event Browsing</strong> — Users can browse and book events effortlessly.","<strong>Booking Management</strong> — Complete booking management system.","<strong>Automated Reminders</strong> — Email reminders for upcoming events."],
            github: "https://github.com/dhrumi19/Eventrix",
            image: "images/Eventrix.png"
        },
        "4": {
            title: "License Management System",
            desc: "Licensify is a professional desktop application developed to manage software licenses efficiently. The system provides a centralized platform for creating, monitoring, and maintaining licenses through an intuitive JavaFX interface. Administrators can manage licenses, users, and system records while users get easy access to their assigned licenses.",
            tech: [{name:"JavaFX",icon:"fab fa-java"},{name:"MySQL",icon:"fas fa-database"},{name:"Maven",icon:"fas fa-cogs"}],
            features: ["<strong>Secure Auth</strong> — User Authentication & Authorization with role separation.","<strong>Dashboards</strong> — Dedicated Admin Dashboard and User Dashboard.","<strong>License Tools</strong> — Generation and real-time License Tracking.","<strong>Data Ops</strong> — Database management with Search & Filter.","<strong>Reporting</strong> — Built-in report management features."],
            github: "https://github.com/dhrumi19/License-Management-System",
            image: "images/Licensify.png"
        },
        "5": {
            title: "Bank Management System",
            desc: "A comprehensive desktop-based Banking Management System using Core Java, Java Swing, and OOP principles. The application provides a secure and user-friendly platform for managing customer accounts, performing banking transactions, generating reports, and maintaining persistent records through file handling and serialization.",
            tech: [{name:"Java",icon:"fab fa-java"},{name:"Swing/AWT",icon:"fas fa-desktop"},{name:"File I/O",icon:"fas fa-file-alt"},{name:"OOP",icon:"fas fa-cubes"}],
            features: ["<strong>Admin Module</strong> — Secure login, customer management, monitoring, and reporting.","<strong>Customer Module</strong> — Balance, deposit, withdraw, transfer, and transaction history.","<strong>Role-based Auth</strong> — Auto-generated account numbers and IFSC codes.","<strong>Data Storage</strong> — File-based storage with serialization and transaction logging.","<strong>Robustness</strong> — Input validation and comprehensive exception handling."],
            github: "https://github.com/dhrumi19/Bank-Management-System",
            image: "images/Bank Managment System.png"
        }
    };

    const overlay = document.getElementById('projectOverlay');
    const closeOverlayBtn = document.getElementById('closeOverlayBtn');

    document.querySelectorAll('.btn-details').forEach(btn => {
        btn.addEventListener('click', () => {
            const data = projectsData[btn.getAttribute('data-project-id')];
            if (!data) return;

            document.getElementById('overlay-project-name').textContent = data.title;
            document.getElementById('overlay-title').textContent = data.title;
            document.getElementById('overlay-desc').innerHTML = data.desc;
            document.getElementById('overlay-tech-count').textContent = data.tech.length;
            document.getElementById('overlay-feat-count').textContent = data.features.length;
            document.getElementById('overlay-github').href = data.github;

            // Image
            const imgEl = document.getElementById('overlay-image');
            imgEl.innerHTML = data.image
                ? `<img src="${data.image}" alt="${data.title}" style="width:100%;height:100%;object-fit:cover;border-radius:14px;">`
                : `<i class="fas fa-laptop-code" style="font-size:4rem;color:var(--text-muted);"></i>`;

            // Tech pills
            document.getElementById('overlay-tech-pills').innerHTML = data.tech
                .map(t => `<div class="tech-pill"><i class="${t.icon}"></i> ${t.name}</div>`).join('');

            // Features
            const emojis = ['⭐','🚀','💻','📈','🔒'];
            document.getElementById('overlay-features-list').innerHTML = data.features
                .map((f, i) => `<li><span>${emojis[i % emojis.length]}</span><div>${f}</div></li>`).join('');

            overlay.classList.add('open');
            document.body.style.overflow = 'hidden';
        });
    });

    closeOverlayBtn.addEventListener('click', () => {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
    });

    // Close overlay on Escape
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            overlay.classList.remove('open');
            modal.classList.remove('show');
            document.body.style.overflow = '';
        }
    });

    // =============================================
    // 3D CURSOR TILT EFFECT
    // =============================================
    const scene3d = document.getElementById('hero3dScene');
    const container3d = document.getElementById('hero3d');

    if (scene3d && container3d) {
        let targetX = 0, targetY = 0;
        let currentX = 0, currentY = 0;

        function lerpScene() {
            currentX += (targetX - currentX) * 0.08;
            currentY += (targetY - currentY) * 0.08;
            scene3d.style.transform = `
                rotateY(${currentX}deg)
                rotateX(${currentY}deg)
                translateY(${Math.sin(Date.now() / 1800) * 10}px)
            `;
            requestAnimationFrame(lerpScene);
        }
        lerpScene();

        document.addEventListener('mousemove', (e) => {
            const dx = (e.clientX - window.innerWidth / 2) / window.innerWidth;
            const dy = (e.clientY - window.innerHeight / 2) / window.innerHeight;
            targetX = dx * 22;
            targetY = -dy * 16;
        });

        document.addEventListener('mouseleave', () => { targetX = 0; targetY = 0; });

        document.addEventListener('touchmove', (e) => {
            const t = e.touches[0];
            targetX = ((t.clientX - window.innerWidth / 2) / window.innerWidth) * 22;
            targetY = -((t.clientY - window.innerHeight / 2) / window.innerHeight) * 16;
        }, { passive: true });

        document.addEventListener('touchend', () => { targetX = 0; targetY = 0; });
    }

    // =============================================
    // CONTACT FORM
    // =============================================
    document.getElementById('contactForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const btn = this.querySelector('button[type="submit"]');
        btn.innerHTML = '<i class="fas fa-check"></i> Sent!';
        btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
        setTimeout(() => {
            btn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
            btn.style.background = '';
            this.reset();
        }, 3000);
    });

});
