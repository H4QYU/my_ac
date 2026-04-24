// تفعيل القائمة في الهواتف المحمولة
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // إغلاق القائمة عند النقر على رابط
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // تأثير العد الرقمي للإحصائيات
    const stats = document.querySelectorAll('.stat-number');
    let started = false;

    function startCount(el) {
        const target = parseInt(el.getAttribute('data-target'));
        const count = setInterval(() => {
            const current = parseInt(el.textContent);
            const increment = target / 50;

            if (current < target) {
                el.textContent = Math.ceil(current + increment);
            } else {
                el.textContent = target;
                clearInterval(count);
            }
        }, 30);
    }

    // مراقبة ظهور الإحصائيات عند التمرير
    const statsSection = document.querySelector('.about-stats');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !started) {
                stats.forEach(stat => startCount(stat));
                started = true;
            }
        });
    }, { threshold: 0.5 });

    if (statsSection) {
        observer.observe(statsSection);
    }

    // تفعيل أشرطة المهارات عند التمرير
    const skillCards = document.querySelectorAll('.skill-card');
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progress = entry.target.querySelector('.skill-progress');
                if (progress) {
                    const width = progress.style.width;
                    progress.style.width = '0';
                    setTimeout(() => {
                        progress.style.width = width;
                    }, 100);
                }
            }
        });
    }, { threshold: 0.5 });

    skillCards.forEach(card => {
        skillObserver.observe(card);
    });

    // تأثير التمرير السلس للروابط
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });

    // تغيير خلفية الشريط العلوي عند التمرير
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });

    // معالجة نموذج الاتصال
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // هنا يمكنك إضافة كود لإرسال البيانات إلى الخادم
            // للعرض فقط سنقوم بإظهار رسالة نجاح
            const formData = new FormData(this);

            // محاكاة إرسال البيانات
            const submitButton = this.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;

            submitButton.textContent = 'جاري الإرسال...';
            submitButton.disabled = true;

            setTimeout(() => {
                alert('تم إرسال رسالتك بنجاح! سنرد عليك في أقرب وقت ممكن.');
                this.reset();
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }, 1500);
        });
    }

    // تأثيرات ظهور العناصر عند التمرير
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.section-title, .skill-card, .social-card, .info-item').forEach(el => {
        fadeObserver.observe(el);
    });

    // إضافة تأثير الماوس على الأشكال في الخلفية
    const shapes = document.querySelectorAll('.shape');
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;

        shapes.forEach((shape, index) => {
            const speed = (index + 1) * 20;
            const xOffset = (x - 0.5) * speed;
            const yOffset = (y - 0.5) * speed;

            shape.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
        });
    });

    // تأثير الكتابة التلقائية في القسم الرئيسي
    const typingElement = document.querySelector('.hero-subtitle');
    if (typingElement) {
        const text = typingElement.textContent;
        typingElement.textContent = '';
        let i = 0;

        function typeWriter() {
            if (i < text.length) {
                typingElement.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        }

        setTimeout(typeWriter, 1000);
    }

    // إضافة تأثير النبض للأزرار
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.animation = 'pulse 0.5s';
        });

        btn.addEventListener('animationend', function() {
            this.style.animation = '';
        });
    });

    // إضافة تأثير التوهج للعناصر عند التمرير
    const glowElements = document.querySelectorAll('.skill-card, .social-card');
    window.addEventListener('scroll', function() {
        glowElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;

            if (isVisible) {
                const scrollPercent = (window.innerHeight - rect.top) / window.innerHeight;
                el.style.opacity = scrollPercent;
            }
        });
    });

    // إضافة تأثير تغيير الألوان للخلفية
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        let hue = 0;
        setInterval(() => {
            hue = (hue + 1) % 360;
            heroSection.style.filter = `hue-rotate(${hue}deg)`;
        }, 100);
    }

    // تأثير التمرير البارالكس
    window.addEventListener('scroll', function() {
        const scrolled = window.scrollY;
        const shapes = document.querySelectorAll('.shape');

        shapes.forEach((shape, index) => {
            const speed = (index + 1) * 0.1;
            shape.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });

    // إضافة تأثير الظهور للقسم عند التمرير
    const sections = document.querySelectorAll('section');
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        sectionObserver.observe(section);
    });
});
