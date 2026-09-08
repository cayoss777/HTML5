document.addEventListener('DOMContentLoaded', () => {
    /* ============ NAVBAR: scroll y menú móvil ============ */
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const backToTop = document.getElementById('back-to-top');

    const handleScroll = () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
        backToTop.classList.toggle('visible', window.scrollY > 500);
        highlightActiveLink();
    };

    /* ============ Cambio de tema claro/oscuro ============ */
    const themeToggle = document.getElementById('theme-toggle');

    const applyTheme = (theme) => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
    };

    themeToggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        applyTheme(current === 'dark' ? 'light' : 'dark');
    });

    /* ============ Internacionalización (ES / EN) ============ */
    const i18n = {
        es: {
            pageTitle: 'Claudio Isaias Huancahuire Bravo | Portafolio',
            nav: { home: 'Inicio', about: 'Sobre Mí', skills: 'Habilidades', projects: 'Proyectos', experience: 'Experiencia', contact: 'Contacto' },
            hero: {
                greeting: 'Hola, soy',
                ctaProjects: 'Ver Proyectos',
                ctaCV: 'CV',
                ctaContact: 'Contactar',
                scroll: 'Scroll'
            },
            roles: ['Desarrollador Web', 'Estudiante de Ingeniería de Sistemas', 'Apasionado por la tecnología'],
            about: {
                title: 'Sobre Mí',
                p1: 'Soy un desarrollador web apasionado por crear soluciones digitales innovadoras. Con experiencia en tecnologías frontend y backend, me enfoco en construir aplicaciones web modernas, responsivas y de alto rendimiento.',
                p2: 'Mi objetivo es combinar diseño atractivo con funcionalidad robusta para ofrecer la mejor experiencia de usuario. Siempre estoy aprendiendo nuevas tecnologías y mejores prácticas del desarrollo de software.',
                statProjects: 'Proyectos',
                statYears: 'Años exp.',
                statTech: 'Tecnologías'
            },
            skills: { title: 'Habilidades', frontend: 'Frontend', backend: 'Backend', tools: 'Herramientas' },
            filters: { all: 'Todos', web: 'Web', app: 'App', ia: 'IA' },
            projects: {
                title: 'Proyectos',
                demoLabel: 'Demo',
                codeLabel: 'Código',
                p1: { title: 'Plataforma E-Commerce', desc: 'Tienda online con carrito de compras, pasarela de pagos y panel de administración.' },
                p2: { title: 'Gestor de Tareas', desc: 'Aplicación de productividad con autenticación, categorías y recordatorios.' },
                p3: { title: 'ChatBot con IA', desc: 'Asistente virtual inteligente con procesamiento de lenguaje natural.' },
                p4: { title: 'Dashboard Analytics', desc: 'Panel de control con gráficas interactivas y reportes en tiempo real.' },
                p5: { title: 'Blog Personal CMS', desc: 'Sistema de gestión de contenido con editor Markdown y SEO optimizado.' },
                p6: { title: 'Sistema de Predicción', desc: 'Modelo de machine learning para predicción de datos con visualización.' }
            },
            exp: {
                title: 'Experiencia',
                t1: { title: 'Desarrollador Web Full Stack', role: 'Proyectos Independientes', desc: 'Desarrollo de aplicaciones web completas utilizando tecnologías modernas como React, Node.js y bases de datos NoSQL.' },
                t2: { title: 'Desarrollador Frontend', role: 'Freelance', desc: 'Creación de interfaces de usuario responsivas y accesibles para diversos clientes, implementando buenas prácticas de desarrollo.' },
                t3: { title: 'Estudiante de Ingeniería de Sistemas', role: 'Universidad Nacional', desc: 'Formación en fundamentos de programación, estructuras de datos, bases de datos y desarrollo de software.' }
            },
            contact: {
                title: 'Contacto',
                description: '¿Tienes un proyecto en mente o quieres trabajar juntos? ¡No dudes en contactarme!',
                email: 'Email',
                location: 'Ubicación',
                formName: 'Nombre',
                formEmail: 'Email',
                formSubject: 'Asunto',
                formMessage: 'Mensaje',
                submit: 'Enviar Mensaje'
            },
            footer: {
                rights: 'Todos los derechos reservados.',
                tech: 'Creado con ❤ usando HTML5, CSS3 y JavaScript'
            },
            form: {
                required: 'Por favor, completa todos los campos.',
                invalidEmail: 'Ingresa un correo electrónico válido.',
                sending: 'Enviando...',
                success: '¡Mensaje enviado correctamente! Gracias por contactarme.'
            }
        },
        en: {
            pageTitle: 'Claudio Isaias Huancahuire Bravo | Portfolio',
            nav: { home: 'Home', about: 'About', skills: 'Skills', projects: 'Projects', experience: 'Experience', contact: 'Contact' },
            hero: {
                greeting: "Hi, I'm",
                ctaProjects: 'View Projects',
                ctaCV: 'CV',
                ctaContact: 'Get in Touch',
                scroll: 'Scroll'
            },
            roles: ['Web Developer', 'Systems Engineering Student', 'Passionate about technology'],
            about: {
                title: 'About Me',
                p1: "I'm a web developer passionate about creating innovative digital solutions. With experience in frontend and backend technologies, I focus on building modern, responsive and high-performance web applications.",
                p2: 'My goal is to combine attractive design with robust functionality to deliver the best user experience. I am always learning new technologies and best practices in software development.',
                statProjects: 'Projects',
                statYears: 'Years exp.',
                statTech: 'Technologies'
            },
            skills: { title: 'Skills', frontend: 'Frontend', backend: 'Backend', tools: 'Tools' },
            filters: { all: 'All', web: 'Web', app: 'App', ia: 'AI' },
            projects: {
                title: 'Projects',
                demoLabel: 'Demo',
                codeLabel: 'Code',
                p1: { title: 'E-Commerce Platform', desc: 'Online store with shopping cart, payment gateway and admin panel.' },
                p2: { title: 'Task Manager', desc: 'Productivity app with authentication, categories and reminders.' },
                p3: { title: 'AI ChatBot', desc: 'Intelligent virtual assistant with natural language processing.' },
                p4: { title: 'Analytics Dashboard', desc: 'Control panel with interactive charts and real-time reports.' },
                p5: { title: 'Personal Blog CMS', desc: 'Content management system with Markdown editor and SEO optimization.' },
                p6: { title: 'Prediction System', desc: 'Machine learning model for data prediction with visualization.' }
            },
            exp: {
                title: 'Experience',
                t1: { title: 'Full Stack Web Developer', role: 'Independent Projects', desc: 'Development of complete web applications using modern technologies such as React, Node.js and NoSQL databases.' },
                t2: { title: 'Frontend Developer', role: 'Freelance', desc: 'Creation of responsive and accessible user interfaces for various clients, implementing best development practices.' },
                t3: { title: 'Systems Engineering Student', role: 'National University', desc: 'Training in programming fundamentals, data structures, databases and software development.' }
            },
            contact: {
                title: 'Contact',
                description: "Do you have a project in mind or want to work together? Don't hesitate to contact me!",
                email: 'Email',
                location: 'Location',
                formName: 'Name',
                formEmail: 'Email',
                formSubject: 'Subject',
                formMessage: 'Message',
                submit: 'Send Message'
            },
            footer: {
                rights: 'All rights reserved.',
                tech: 'Built with ❤ using HTML5, CSS3 and JavaScript'
            },
            form: {
                required: 'Please, complete all fields.',
                invalidEmail: 'Enter a valid email address.',
                sending: 'Sending...',
                success: 'Message sent successfully! Thank you for contacting me.'
            }
        }
    };

    let currentLang = localStorage.getItem('lang') === 'en' ? 'en' : 'es';
    const langToggle = document.getElementById('lang-toggle');
    const langCode = document.getElementById('lang-code');

    const t = (key) => key.split('.').reduce((obj, k) => (obj ? obj[k] : undefined), i18n[currentLang]);

    const applyTranslations = () => {
        document.documentElement.lang = currentLang;
        document.title = t('pageTitle');

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const value = t(el.dataset.i18n);
            if (value) el.textContent = value;
        });

        const isEs = currentLang === 'es';
        langToggle.setAttribute('aria-label', isEs ? 'Switch to English' : 'Cambiar a español');
        langCode.textContent = isEs ? 'EN' : 'ES';
        navToggle.setAttribute('aria-label', isEs ? 'Menú' : 'Menu');
        backToTop.setAttribute('aria-label', isEs ? 'Volver arriba' : 'Back to top');
    };

    const switchLanguage = () => {
        currentLang = currentLang === 'es' ? 'en' : 'es';
        localStorage.setItem('lang', currentLang);
        applyTranslations();
        resetTypewriter();
    };

    langToggle.addEventListener('click', switchLanguage);
    applyTranslations();

    const highlightActiveLink = () => {
        const sections = document.querySelectorAll('section[id], header[id]');
        const scrollPos = window.scrollY + 100;

        sections.forEach((section) => {
            const top = section.offsetTop;
            const bottom = top + section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < bottom) {
                navLinks.forEach((link) => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                });
            }
        });
    };

    const toggleMenu = () => {
        navMenu.classList.toggle('show');
        navToggle.classList.toggle('open');
        const isOpen = navMenu.classList.contains('show');
        navToggle.setAttribute('aria-expanded', isOpen);
    };

    navToggle.addEventListener('click', toggleMenu);

    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('show')) {
                toggleMenu();
            }
        });
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    window.addEventListener('scroll', handleScroll, { passive: true });

    /* ============ Efecto máquina de escribir ============ */
    let phrases = [...t('roles')];
    const typewriterEl = document.getElementById('typewriter');
    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let typingTimer = null;

    const type = () => {
        const current = phrases[phraseIndex];

        if (!deleting) {
            typewriterEl.textContent = current.slice(0, ++charIndex);
            if (charIndex === current.length) {
                deleting = true;
                typingTimer = setTimeout(type, 2000);
                return;
            }
            typingTimer = setTimeout(type, 90);
        } else {
            typewriterEl.textContent = current.slice(0, --charIndex);
            if (charIndex === 0) {
                deleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                typingTimer = setTimeout(type, 500);
                return;
            }
            typingTimer = setTimeout(type, 45);
        }
    };

    const resetTypewriter = () => {
        clearTimeout(typingTimer);
        phrases = [...t('roles')];
        phraseIndex = 0;
        charIndex = 0;
        deleting = false;
        typewriterEl.textContent = '';
        type();
    };

    type();

    /* ============ Animación de aparición al hacer scroll ============ */
    const revealElements = document.querySelectorAll('[data-reveal]');
    const skillBars = document.querySelectorAll('.skill-progress');
    const statNumbers = document.querySelectorAll('.stat-number');
    let statsAnimated = false;
    let skillsAnimated = false;

    const revealOnScroll = () => {
        revealElements.forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight - 80) {
                el.classList.add('revealed');
            }
        });

        const skillsSection = document.getElementById('habilidades');
        if (!skillsAnimated && skillsSection) {
            const rect = skillsSection.getBoundingClientRect();
            if (rect.top < window.innerHeight - 100) {
                skillsAnimated = true;
                skillBars.forEach((bar) => {
                    const width = bar.dataset.width;
                    bar.style.width = width + '%';
                    bar.style.setProperty('--target-width', width + '%');
                });
            }
        }

        const aboutSection = document.querySelector('#sobre-mi');
        if (!statsAnimated && aboutSection) {
            const rect = aboutSection.getBoundingClientRect();
            if (rect.top < window.innerHeight - 100) {
                statsAnimated = true;
                animateCounters();
            }
        }
    };

    const animateCounters = () => {
        statNumbers.forEach((counter) => {
            const target = parseInt(counter.dataset.count, 10);
            const duration = 1500;
            const increment = target / (duration / 16);
            let current = 0;

            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.round(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };

            updateCounter();
        });
    };

    revealOnScroll();
    window.addEventListener('scroll', revealOnScroll, { passive: true });

    /* ============ Filtro de proyectos ============ */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterBtns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;

            projectCards.forEach((card) => {
                const category = card.dataset.category;
                const shouldShow = filter === 'all' || category === filter;

                card.style.display = 'none';
                if (shouldShow) {
                    requestAnimationFrame(() => {
                        card.style.display = '';
                        card.classList.remove('revealed');
                        void card.offsetWidth;
                        card.classList.add('revealed');
                    });
                }
            });
        });
    });

    /* ============ Formulario de contacto ============ */
    const form = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !subject || !message) {
            setFormStatus(t('form.required'), 'error');
            return;
        }

        if (!isValidEmail(email)) {
            setFormStatus(t('form.invalidEmail'), 'error');
            return;
        }

        formStatus.classList.remove('error', 'success');
        formStatus.textContent = t('form.sending');

        setTimeout(() => {
            setFormStatus(t('form.success'), 'success');
            form.reset();
            setTimeout(() => {
                formStatus.textContent = '';
            }, 5000);
        }, 1500);
    });

    const setFormStatus = (message, type) => {
        formStatus.textContent = message;
        formStatus.classList.add(type);
    };

    const isValidEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    /* ============ Fondo de partículas ============ */
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouse = { x: null, y: null };
    let canvasWidth;
    let canvasHeight;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resizeCanvas = () => {
        canvasWidth = window.innerWidth;
        canvasHeight = window.innerHeight;
        canvas.width = canvasWidth;
        canvas.height = canvasHeight;
    };

    const createParticles = () => {
        const count = Math.min(Math.floor(window.innerWidth / 18), 90);
        particles = [];

        for (let i = 0; i < count; i++) {
            const size = Math.random() * 1.8 + 0.6;
            particles.push({
                x: Math.random() * canvasWidth,
                y: Math.random() * canvasHeight,
                size,
                speedX: (Math.random() - 0.5) * 0.5,
                speedY: (Math.random() - 0.5) * 0.5,
                opacity: Math.random() * 0.5 + 0.2
            });
        }
    };

    const drawParticles = () => {
        ctx.clearRect(0, 0, canvasWidth, canvasHeight);

        particles.forEach((p) => {
            p.x += p.speedX;
            p.y += p.speedY;

            if (p.x < 0 || p.x > canvasWidth) p.speedX *= -1;
            if (p.y < 0 || p.y > canvasHeight) p.speedY *= -1;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(99, 102, 241, ${p.opacity})`;
            ctx.fill();

            p.highlighted = false;

            if (mouse.x && mouse.y) {
                const dx = mouse.x - p.x;
                const dy = mouse.y - p.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 130) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.strokeStyle = `rgba(99, 102, 241, ${0.2 * (1 - dist / 130)})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        });

        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 110) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(99, 102, 241, ${0.12 * (1 - dist / 110)})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        }

        requestAnimationFrame(drawParticles);
    };

    if (!prefersReducedMotion) {
        resizeCanvas();
        createParticles();
        drawParticles();

        window.addEventListener('resize', () => {
            resizeCanvas();
            createParticles();
        });

        window.addEventListener('mousemove', (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        });

        document.addEventListener('mouseleave', () => {
            mouse.x = null;
            mouse.y = null;
        });
    }
});