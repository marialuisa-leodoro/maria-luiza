/* ============================================
   AGRINHO 2026 — TEMA KID DANGER
   JavaScript — Interatividade e Animações
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ============================
    // 1. NAVBAR — Scroll & Toggle
    // ============================
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    // Navbar muda ao rolar
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Menu mobile
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });

    // Fechar menu ao clicar em um link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
        });
    });


    // ============================
    // 2. PARTÍCULAS DO HERO
    // ============================
    const particlesContainer = document.getElementById('heroParticles');
    const particleColors = ['#E63946', '#FFD166', '#2D6A4F', '#457B9D', '#FFFFFF'];
    const particleShapes = ['circle', 'square', 'diamond'];

    function createParticle() {
        const particle = document.createElement('div');
        particle.classList.add('hero-particle');

        const size = Math.random() * 12 + 4;
        const color = particleColors[Math.floor(Math.random() * particleColors.length)];
        const shape = particleShapes[Math.floor(Math.random() * particleShapes.length)];
        const left = Math.random() * 100;
        const duration = Math.random() * 10 + 8;
        const delay = Math.random() * 5;

        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = left + '%';
        particle.style.animationDuration = duration + 's';
        particle.style.animationDelay = delay + 's';

        if (shape === 'circle') {
            particle.style.borderRadius = '50%';
            particle.style.background = color;
        } else if (shape === 'square') {
            particle.style.borderRadius = '2px';
            particle.style.background = color;
        } else {
            particle.style.borderRadius = '2px';
            particle.style.background = color;
            particle.style.transform = 'rotate(45deg)';
        }

        particlesContainer.appendChild(particle);

        // Remover partícula após a animação para não acumular
        setTimeout(() => {
            if (particle.parentNode) {
                particle.remove();
            }
        }, (duration + delay) * 1000);
    }

    // Criar partículas iniciais
    for (let i = 0; i < 25; i++) {
        createParticle();
    }

    // Continuar criando partículas periodicamente
    setInterval(() => {
        if (particlesContainer.childElementCount < 30) {
            createParticle();
        }
    }, 800);


    // ============================
    // 3. ANIMAÇÃO DE SCROLL
    // ============================
    const animElements = document.querySelectorAll('[data-anim]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    animElements.forEach(el => observer.observe(el));


    // ============================
    // 4. CONTADOR ANIMADO
    // ============================
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');
    let countersStarted = false;

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersStarted) {
                countersStarted = true;
                startCounters();
            }
        });
    }, { threshold: 0.3 });

    const statsSection = document.getElementById('dados');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    function startCounters() {
        statNumbers.forEach(num => {
            const target = parseInt(num.getAttribute('data-target'));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;

            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                num.textContent = Math.floor(current).toLocaleString('pt-BR');
            }, 16);
        });
    }


    // ============================
    // 5. BOTÃO COMPROMISSO (MODAL)
    // ============================
    const btnPledge = document.getElementById('btnPledge');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');
    const modalOk = document.getElementById('modalOk');
    const pledgeCount = document.getElementById('pledgeCount');
    let pledged = false;

    function openModal() {
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    btnPledge.addEventListener('click', () => {
        if (!pledged) {
            pledged = true;
            // Incrementar contador
            let count = parseInt(pledgeCount.textContent.replace('.', ''));
            count++;
            pledgeCount.textContent = count.toLocaleString('pt-BR');
            openModal();
        } else {
            showToast('🛡️ Você já assinou o compromisso, Herói!');
        }
    });

    modalClose.addEventListener('click', closeModal);
    modalOk.addEventListener('click', closeModal);

    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });

    // Fechar modal com ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });


    // ============================
    // 6. BOTÃO COMPARTILHAR
    // ============================
    const btnShare = document.getElementById('btnShare');

    btnShare.addEventListener('click', () => {
        if (navigator.share) {
            navigator.share({
                title: 'Agrinho 2026 — Futuro Sustentável',
                text: 'Conheça o projeto sobre Futuro Sustentável, Agricultura Familiar e o MST!',
                url: window.location.href
            }).catch(() => {});
        } else {
            // Fallback: copiar link
            navigator.clipboard.writeText(window.location.href).then(() => {
                showToast('📋 Link copiado para a área de transferência!');
            }).catch(() => {
                showToast('📢 Compartilhe este site com seus amigos!');
            });
        }
    });


    // ============================
    // 7. TOAST / NOTIFICAÇÃO
    // ============================
    const toast = document.getElementById('toast');
    let toastTimeout;

    function showToast(message) {
        clearTimeout(toastTimeout);
        toast.textContent = message;
        toast.classList.add('show');
        toastTimeout = setTimeout(() => {
            toast.classList.remove('show');
        }, 3500);
    }


    // ============================
    // 8. EASTER EGG — KONAMI CODE
    // ============================
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;

    document.addEventListener('keydown', (e) => {
        if (e.key === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                konamiIndex = 0;
                activateKidDangerMode();
            }
        } else {
            konamiIndex = 0;
        }
    });

    function activateKidDangerMode() {
        showToast('🦸 MODO KID DANGER ATIVADO! Você é um verdadeiro herói!');
        document.body.style.transition = 'filter 0.5s';
        document.body.style.filter = 'hue-rotate(180deg)';
        setTimeout(() => {
            document.body.style.filter = 'hue-rotate(0deg)';
        }, 3000);
    }


    // ============================
    // 9. SMOOTH SCROLL PARA LINKS
    // ============================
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


    // ============================
    // 10. TYPING EFFECT NO SUBTÍTULO
    // ============================
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) {
        const originalText = heroSubtitle.innerHTML;
        heroSubtitle.style.opacity = '0';
        setTimeout(() => {
            heroSubtitle.style.opacity = '1';
            heroSubtitle.style.transition = 'opacity 0.5s';
        }, 800);
    }

});