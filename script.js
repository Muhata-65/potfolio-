document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link-custom');
    const pages = {
        home: document.getElementById('page-home'),
        skills: document.getElementById('page-skills'),
        projects: document.getElementById('page-projects'),
        experience: document.getElementById('page-experience'),
        contact: document.getElementById('page-contact')
    };

    window.navigateTo = function(pageId) {
        navLinks.forEach(link => link.classList.remove('active-nav'));
        const activeLink = document.querySelector(`.nav-link-custom[data-page="${pageId}"]`);
        if (activeLink) activeLink.classList.add('active-nav');

        Object.keys(pages).forEach(key => {
            pages[key].classList.remove('active-page');
        });
        if (pages[pageId]) pages[pageId].classList.add('active-page');

        if (pageId === 'skills') {
            setTimeout(animateSkillBars, 400);
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const page = this.dataset.page;
            if (page) navigateTo(page);
        });
    });

    function animateSkillBars() {
        const bars = document.querySelectorAll('#page-skills .skill-bar-fill');
        bars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            if (width) {
                bar.style.width = width + '%';
            }
        });
    }

    const skillsPage = document.getElementById('page-skills');
    if (skillsPage) {
        const observer = new MutationObserver(() => {
            if (skillsPage.classList.contains('active-page')) {
                setTimeout(animateSkillBars, 300);
            }
        });
        observer.observe(skillsPage, { attributes: true, attributeFilter: ['class'] });
    }

    const avatar = document.querySelector('.profile-avatar');
    if (avatar) {
        avatar.addEventListener('mouseenter', () => {
            gsap.to(avatar, { scale: 1.05, duration: 0.3, ease: 'power2.out' });
        });
        avatar.addEventListener('mouseleave', () => {
            gsap.to(avatar, { scale: 1, duration: 0.3, ease: 'power2.out' });
        });
    }

    document.querySelectorAll('.hover-white').forEach(el => {
        el.addEventListener('mouseenter', function() {
            this.style.color = 'white';
            this.style.transition = 'color 0.2s';
        });
        el.addEventListener('mouseleave', function() {
            this.style.color = 'rgba(255,255,255,0.5)';
        });
    });

    window.handleMessageSubmit = function(e) {
        e.preventDefault();
        const form = e.target;
        const name = form.querySelector('input[placeholder="Your Name"]').value.trim();
        const email = form.querySelector('input[placeholder="Your Email"]').value.trim();
        const subject = form.querySelector('input[placeholder="Subject"]').value.trim();
        const message = form.querySelector('textarea').value.trim();

        if (name && email && subject && message) {
            const mailtoLink = `mailto:talha030029@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
                `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
            )}`;
            window.location.href = mailtoLink;

            const btn = form.querySelector('.btn-submit');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="bi bi-check-circle me-2"></i>Sent!';
            btn.style.background = 'linear-gradient(135deg, #D4AF37, #F7E7A9)';
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.background = '';
                form.reset();
            }, 3000);
        }
    };

    const expPage = document.getElementById('page-experience');
    if (expPage) {
        const expObserver = new MutationObserver(() => {
            if (expPage.classList.contains('active-page')) {
                gsap.from('#page-experience .timeline-item', {
                    opacity: 0,
                    x: -20,
                    duration: 0.6,
                    stagger: 0.15,
                    ease: 'power2.out'
                });
            }
        });
        expObserver.observe(expPage, { attributes: true, attributeFilter: ['class'] });
    }
});
