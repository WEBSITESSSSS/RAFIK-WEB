// script.js - Rafik Al-Baghdadi Portfolio

document.addEventListener("DOMContentLoaded", () => {

    // =============================================
    // 1. SCROLL FADE-IN ANIMATION
    // =============================================
    const faders = document.querySelectorAll('.fade-in');
    const appearOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px 0px 0px"
    };
    const appearOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('appear');
            observer.unobserve(entry.target);
        });
    }, appearOptions);
    faders.forEach(fader => appearOnScroll.observe(fader));

    // Staggered animation for skills and awards
    document.querySelectorAll('.skill-item').forEach((item, i) => {
        item.style.animationDelay = `${i * 0.1}s`;
    });
    document.querySelectorAll('.awards-list li').forEach((item, i) => {
        item.style.animationDelay = `${i * 0.1}s`;
    });

    // =============================================
    // 2. FLOATING ARABIC LETTERS BACKGROUND
    // =============================================
    const floatingContainer = document.getElementById('floating-letters');
    if (floatingContainer) {
        const arabicLetters = [
            'ا', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر',
            'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف',
            'ق', 'ك', 'ل', 'م', 'ن', 'هـ', 'و', 'ي',
            'ضاد', 'لغة', 'بيان', 'بلاغة', 'فصاحة'
        ];
        for (let i = 0; i < 100; i++) {
            createFloatingLetter(floatingContainer, arabicLetters);
        }
    }

    // =============================================
    // 3. MOUSE SPOTLIGHT EFFECT
    // =============================================
    const spotlight = document.getElementById('mouse-spotlight');
    if (spotlight) {
        document.addEventListener('mousemove', (e) => {
            spotlight.style.left = `${e.clientX}px`;
            spotlight.style.top = `${e.clientY}px`;
        });
    }

    // =============================================
    // 4. 3D PARALLAX HERO IMAGE & FLOATING LETTERS
    // =============================================
    const heroVisualContainer = document.querySelector('.hero-visual-container');
    const heroImgWrapper = document.querySelector('.hero-image-wrapper');
    const hero3dAssetsContainer = document.getElementById('hero-3d-assets');

    // Generate floating 3D Arabic letters around hero image
    if (hero3dAssetsContainer) {
        const premiumLetters = ['ض', 'ع', 'ق', 'فصاحة', 'بيان', 'ح'];
        const positions = [
            { top: '10%', left: '-10%', size: '3rem', depth: 15, blur: '3px' },
            { top: '70%', left: '-15%', size: '2rem', depth: 25, blur: '1px' },
            { top: '-5%', left: '80%', size: '4rem', depth: 30, blur: '4px' },
            { top: '80%', left: '75%', size: '2.5rem', depth: 10, blur: '0px' },
            { top: '40%', left: '90%', size: '1.5rem', depth: 5, blur: '2px' }
        ];
        premiumLetters.forEach((text, i) => {
            if (positions[i]) {
                const asset = document.createElement('div');
                asset.classList.add('floating-3d-letter');
                asset.textContent = text;
                asset.style.top = positions[i].top;
                asset.style.left = positions[i].left;
                asset.style.fontSize = positions[i].size;
                asset.style.filter = `blur(${positions[i].blur})`;
                asset.dataset.depth = positions[i].depth;
                hero3dAssetsContainer.appendChild(asset);
            }
        });
    }

    // Mouse parallax tilt on hero
    if (heroVisualContainer && heroImgWrapper && typeof gsap !== 'undefined') {
        const letters = document.querySelectorAll('.floating-3d-letter');
        const heroSection = document.querySelector('.hero-section');

        heroSection.addEventListener('mousemove', (e) => {
            const xPos = (e.clientX / window.innerWidth) - 0.5;
            const yPos = (e.clientY / window.innerHeight) - 0.5;

            gsap.to(heroImgWrapper, {
                rotateX: yPos * -15,
                rotateY: xPos * 15,
                duration: 1,
                ease: 'power2.out'
            });

            letters.forEach(letter => {
                const depth = parseFloat(letter.dataset.depth);
                gsap.to(letter, {
                    x: xPos * depth * -5,
                    y: yPos * depth * -5,
                    rotateX: yPos * 30,
                    rotateY: xPos * 30,
                    duration: 1,
                    ease: 'power2.out'
                });
            });
        });

        heroSection.addEventListener('mouseleave', () => {
            gsap.to(heroImgWrapper, {
                rotateX: 0, rotateY: 0,
                duration: 1.5, ease: 'elastic.out(1, 0.5)'
            });
            letters.forEach(letter => {
                gsap.to(letter, {
                    x: 0, y: 0, rotateX: 0, rotateY: 0,
                    duration: 1.5, ease: 'elastic.out(1, 0.5)'
                });
            });
        });
    }

    // =============================================
    // 5. NAVBAR SCROLL EFFECT
    // =============================================
    const topNav = document.querySelector('.top-nav');
    if (topNav) {
        window.addEventListener('scroll', () => {
            topNav.classList.toggle('scrolled', window.scrollY > 50);
        });
    }

    // =============================================
    // 6. MOBILE HAMBURGER MENU
    // =============================================
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.replace('fa-bars', 'fa-times');
            } else {
                icon.classList.replace('fa-times', 'fa-bars');
            }
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.replace('fa-times', 'fa-bars');
            });
        });
    }

    // =============================================
    // 7. CERTIFICATE MODAL - close on backdrop click
    // =============================================
    const modal = document.getElementById('certModal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal || e.target.classList.contains('modal-content-container')) {
                closeModal();
            }
        });
    }

}); // END DOMContentLoaded


// =============================================
// HELPER: Create a single floating letter
// =============================================
function createFloatingLetter(container, lettersArray) {
    const letter = document.createElement('div');
    letter.classList.add('arabic-letter');

    const depth = Math.random();
    let fontSize, opacity;

    if (depth > 0.8) {
        fontSize = Math.random() * 2 + 2;   // 2–4rem (close)
        opacity = 0.18;
        letter.style.filter = 'blur(3px)';
    } else if (depth > 0.4) {
        fontSize = Math.random() * 1 + 1.5; // 1.5–2.5rem (mid)
        opacity = 0.12;
        letter.style.filter = 'blur(1px)';
    } else {
        fontSize = Math.random() * 1 + 0.5; // 0.5–1.5rem (far)
        opacity = 0.07;
    }

    const leftPos      = Math.random() * 100;
    const animDuration = Math.random() * 12 + 8;  // 8–20s (faster rise)
    // Negative delay = letter starts mid-animation already on screen
    const animDelay    = -(Math.random() * animDuration);

    letter.textContent = lettersArray[Math.floor(Math.random() * lettersArray.length)];
    letter.style.fontSize = `${fontSize}rem`;
    letter.style.left = `${leftPos}%`;
    letter.style.setProperty('--letter-opacity', opacity);
    letter.style.animationDuration = `${animDuration}s`;
    letter.style.animationDelay = `${animDelay}s`;

    container.appendChild(letter);

    setTimeout(() => {
        letter.remove();
        createFloatingLetter(container, lettersArray);
    }, (animDuration + Math.abs(animDelay)) * 1000);
}


// =============================================
// CERTIFICATE MODAL FUNCTIONS (global scope)
// =============================================
function openModal(imageSrc) {
    const modal = document.getElementById('certModal');
    const modalImg = document.getElementById('certImage');
    if (modal && modalImg) {
        modalImg.src = imageSrc;
        modal.style.display = 'flex';
        setTimeout(() => modal.classList.add('show'), 10);
    }
}

function closeModal() {
    const modal = document.getElementById('certModal');
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => modal.style.display = 'none', 300);
    }
}
