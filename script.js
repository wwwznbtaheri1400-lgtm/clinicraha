// کد جاوااسکریپت برای عملکردهای سایت
document.addEventListener('DOMContentLoaded', function() {
    // منوی موبایل
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mainNav = document.getElementById('mainNav');
    
    mobileMenuBtn.addEventListener('click', function() {
        mainNav.classList.toggle('active');
    });
    
    // بستن منو هنگام کلیک روی لینک‌ها
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            mainNav.classList.remove('active');
        });
    });
    
    // فرم رزرو
    const reservationForm = document.getElementById('reservationForm');
    const formMessage = document.getElementById('formMessage');
    
    reservationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // جمع‌آوری داده‌های فرم
        const formData = {
            name: document.getElementById('name').value,
            phone: document.getElementById('phone').value,
            service: document.getElementById('service').value,
            message: document.getElementById('message').value
        };
        
        // اعتبارسنجی ساده
        if (!formData.name || !formData.phone || !formData.service) {
            showFormMessage('لطفاً تمام فیلدهای ضروری را پر کنید.', 'error');
            return;
        }
        
        // شبیه‌سازی ارسال فرم
        showFormMessage('درخواست شما با موفقیت ثبت شد. به زودی با شما تماس خواهیم گرفت.', 'success');
        
        // ریست کردن فرم
        reservationForm.reset();
        
        // اسکرول به بالا
        window.scrollTo({
            top: document.getElementById('contact').offsetTop - 100,
            behavior: 'smooth'
        });
    });
    
    function showFormMessage(text, type) {
        formMessage.textContent = text;
        formMessage.className = 'form-message';
        
        if (type === 'success') {
            formMessage.style.backgroundColor = 'rgba(212, 175, 55, 0.1)';
            formMessage.style.color = '#b5974b';
            formMessage.style.border = '1px solid #d4af37';
        } else {
            formMessage.style.backgroundColor = 'rgba(196, 30, 58, 0.1)';
            formMessage.style.color = '#c41e3a';
            formMessage.style.border = '1px solid #c41e3a';
        }
        
        // پنهان کردن پیام بعد از 5 ثانیه
        setTimeout(() => {
            formMessage.textContent = '';
            formMessage.style.backgroundColor = '';
            formMessage.style.color = '';
            formMessage.style.border = '';
        }, 5000);
    }
    
    // اسکرول نرم برای لینک‌های داخلی
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // افزودن افکت اسکرول به کارت‌ها
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // مشاهده عناصر برای افکت‌های اسکرول
    document.querySelectorAll('.service-card, .feature-card, .luxury-item, .contact-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});