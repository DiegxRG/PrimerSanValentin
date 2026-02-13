/* ========================================
   CARTA SAN VALENTÍN - JAVASCRIPT INTERACTIVO
   Animaciones y Funcionalidad Premium 💜
======================================== */

$(document).ready(function () {
    // ========================================
    // CONFIGURACIÓN DEL CONTADOR DE DÍAS
    // ========================================
    // 27 de Septiembre de 2025 - El día que Diego y Christina comenzaron su historia 💜
    const relationshipStartDate = new Date(2025, 8, 27); // Septiembre = mes 8 (0-indexed)

    function calculateDaysTogether() {
        const today = new Date();
        const diffTime = Math.abs(today - relationshipStartDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    }

    function animateCounter() {
        const targetDays = calculateDaysTogether();
        const counterElement = $('#daysNumber');
        let currentCount = 0;
        const duration = 2000; // 2 segundos
        const increment = targetDays / (duration / 50);

        const counterInterval = setInterval(() => {
            currentCount += increment;
            if (currentCount >= targetDays) {
                counterElement.text(targetDays);
                clearInterval(counterInterval);
            } else {
                counterElement.text(Math.floor(currentCount));
            }
        }, 50);
    }

    // ========================================
    // ANIMACIÓN DEL SOBRE - AL HACER CLICK
    // ========================================
    let envelopeOpened = false;

    $('.valentines-day').click(function () {
        if (envelopeOpened) return;
        envelopeOpened = true;

        // Animación del sobre cayendo
        $('.envelope').css({
            'animation': 'fall 1.5s ease-out 1',
            '-webkit-animation': 'fall 1.5s ease-out 1'
        });

        // Fade out del sobre completo
        $('.valentines-day').fadeOut(1500, function () {
            // Mostrar la tarjeta principal
            $('#main-card').addClass('visible');

            // Iniciar efectos de partículas
            startParticles();

            // Animar contador de días
            setTimeout(animateCounter, 1000);

            // Auto-iniciar música (si está disponible)
            setTimeout(tryAutoPlayMusic, 2000);
        });
    });

    // ========================================
    // SISTEMA DE PARTÍCULAS ROMÁNTICAS
    // ========================================
    function createPetal() {
        const petal = $('<div class="particle petal"></div>');
        const startX = Math.random() * window.innerWidth;
        const duration = 5 + Math.random() * 5; // 5-10 segundos
        const delay = Math.random() * 5;

        petal.css({
            left: startX + 'px',
            top: '-20px',
            animationDuration: duration + 's',
            animationDelay: delay + 's'
        });

        $('#particles-container').append(petal);

        // Remover después de la animación
        setTimeout(() => {
            petal.remove();
        }, (duration + delay) * 1000);
    }

    function createFloatingHeart() {
        const heart = $('<div class="particle floating-heart">💜</div>');
        const startX = Math.random() * window.innerWidth;
        const duration = 6 + Math.random() * 4; // 6-10 segundos
        const delay = Math.random() * 3;

        heart.css({
            left: startX + 'px',
            bottom: '-30px',
            animationDuration: duration + 's',
            animationDelay: delay + 's'
        });

        $('#particles-container').append(heart);

        setTimeout(() => {
            heart.remove();
        }, (duration + delay) * 1000);
    }

    function startParticles() {
        // Crear pétalos cada 2 segundos
        setInterval(() => {
            createPetal();
        }, 2000);

        // Crear corazones flotantes cada 4 segundos
        setInterval(() => {
            createFloatingHeart();
        }, 4000);

        // Crear algunos inicialmente
        for (let i = 0; i < 5; i++) {
            setTimeout(createPetal, i * 500);
        }
        for (let i = 0; i < 3; i++) {
            setTimeout(createFloatingHeart, i * 1000);
        }
    }

    // ========================================
    // CONTROL DE MÚSICA DE FONDO
    // ========================================
    const music = document.getElementById('bgMusic');
    const musicControl = $('#musicControl');
    let isMusicPlaying = false;

    function tryAutoPlayMusic() {
        // Intentar reproducir automáticamente (algunos navegadores lo bloquean)
        if (music && music.readyState >= 2) {
            music.play().then(() => {
                isMusicPlaying = true;
                musicControl.addClass('playing');
            }).catch((error) => {
                console.log('Auto-play bloqueado. Usuario debe activar manualmente.');
                isMusicPlaying = false;
            });
        }
    }

    musicControl.click(function () {
        if (!music || music.readyState < 2) {
            alert('La música aún no está cargada. Por favor espera un momento.');
            return;
        }

        if (isMusicPlaying) {
            music.pause();
            musicControl.removeClass('playing');
            isMusicPlaying = false;
        } else {
            music.play().then(() => {
                musicControl.addClass('playing');
                isMusicPlaying = true;
            }).catch((error) => {
                alert('No se puede reproducir la música. Intenta de nuevo.');
            });
        }
    });

    // ========================================
    // GALERÍA DE FOTOS - CARRUSEL
    // ========================================
    const track = $('#galleryTrack');
    const slides = $('.photo-card');
    const prevBtn = $('#prevBtn');
    const nextBtn = $('#nextBtn');
    const indicatorsContainer = $('#indicators');

    let currentIndex = 0;
    const totalSlides = slides.length;
    let slideWidth = slides.outerWidth(true);

    // Crear indicadores
    slides.each(function (index) {
        const indicator = $('<div class="indicator"></div>');
        if (index === 0) indicator.addClass('active');

        indicator.click(function () {
            goToSlide(index);
        });

        indicatorsContainer.append(indicator);
    });

    function updateSlideWidth() {
        slideWidth = slides.outerWidth(true);
        updateGallery();
    }

    function updateGallery() {
        const offset = -(currentIndex * slideWidth);
        track.css('transform', `translateX(${offset}px)`);

        // Actualizar indicadores
        $('.indicator').removeClass('active');
        $('.indicator').eq(currentIndex).addClass('active');
    }

    function goToSlide(index) {
        currentIndex = index;
        if (currentIndex < 0) currentIndex = totalSlides - 1;
        if (currentIndex >= totalSlides) currentIndex = 0;
        updateGallery();
    }

    prevBtn.click(function () {
        goToSlide(currentIndex - 1);
    });

    nextBtn.click(function () {
        goToSlide(currentIndex + 1);
    });

    // Soporte para swipe en móvil
    let touchStartX = 0;
    let touchEndX = 0;

    track.on('touchstart', function (e) {
        touchStartX = e.touches[0].clientX;
    });

    track.on('touchend', function (e) {
        touchEndX = e.changedTouches[0].clientX;
        handleSwipe();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe izquierda - siguiente
                goToSlide(currentIndex + 1);
            } else {
                // Swipe derecha - anterior
                goToSlide(currentIndex - 1);
            }
        }
    }

    // Auto-advance (opcional - cada 5 segundos)
    // Descomenta si quieres que cambie automáticamente
    /*
    setInterval(() => {
        goToSlide(currentIndex + 1);
    }, 5000);
    */

    // Actualizar al cambiar tamaño de ventana
    $(window).resize(function () {
        updateSlideWidth();
    });

    // ========================================
    // ANIMACIONES DE SCROLL
    // ========================================
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }

    function animateOnScroll() {
        $('.timeline-item').each(function () {
            if (isElementInViewport(this)) {
                $(this).addClass('fade-in');
            }
        });

        $('section').each(function () {
            if (isElementInViewport(this)) {
                $(this).addClass('slide-up');
            }
        });
    }

    $(window).on('scroll', function () {
        animateOnScroll();
    });

    // ========================================
    // EFECTO DE POLAROID AL HACER HOVER
    // ========================================
    $('.polaroid').each(function (index) {
        $(this).hover(
            function () {
                // Mouse enter
                const randomRotate = (Math.random() - 0.5) * 10;
                $(this).css('transform', `translateY(-10px) rotate(${randomRotate}deg)`);
            },
            function () {
                // Mouse leave
                $(this).css('transform', 'translateY(0) rotate(0deg)');
            }
        );
    });

    // ========================================
    // LIGHTBOX PARA FOTOS (Opcional)
    // ========================================
    $('.polaroid img').click(function (e) {
        e.stopPropagation();
        const imgSrc = $(this).attr('src');
        const caption = $(this).siblings('.photo-caption').text();

        // Crear lightbox
        const lightbox = $(`
            <div class="lightbox" style="
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.9);
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
                flex-direction: column;
                cursor: pointer;
                animation: fadeIn 0.3s ease;
            ">
                <img src="${imgSrc}" style="
                    max-width: 90%;
                    max-height: 80vh;
                    border-radius: 10px;
                    box-shadow: 0 10px 50px rgba(255, 255, 255, 0.2);
                " />
                <p style="
                    color: white;
                    font-family: 'Sacramento', cursive;
                    font-size: 28px;
                    margin-top: 20px;
                    text-align: center;
                ">${caption}</p>
                <p style="
                    color: #D7BDE2;
                    font-size: 14px;
                    margin-top: 10px;
                ">Toca para cerrar</p>
            </div>
        `);

        $('body').append(lightbox);

        lightbox.click(function () {
            $(this).fadeOut(300, function () {
                $(this).remove();
            });
        });
    });

    // ========================================
    // CONFETTI AL ABRIR (Opcional)
    // ========================================
    function createConfetti() {
        const colors = ['#9B59B6', '#D7BDE2', '#F8BBD0', '#FFD700', '#FF69B4'];

        for (let i = 0; i < 50; i++) {
            const confetti = $('<div></div>');
            const color = colors[Math.floor(Math.random() * colors.length)];
            const left = Math.random() * 100;
            const animDuration = 2 + Math.random() * 3;
            const delay = Math.random() * 2;

            confetti.css({
                position: 'fixed',
                width: '10px',
                height: '10px',
                backgroundColor: color,
                left: left + '%',
                top: '-10px',
                opacity: 0.8,
                borderRadius: '50%',
                zIndex: 9999,
                animation: `fall ${animDuration}s linear ${delay}s 1 forwards`
            });

            $('body').append(confetti);

            setTimeout(() => {
                confetti.remove();
            }, (animDuration + delay) * 1000);
        }
    }

    // ========================================
    // MENSAJES SECRETOS (Easter Egg)
    // ========================================
    const secretMessages = [
        "¡Eres increíble! 💜",
        "Te amo más cada día 🌹",
        "Eres mi persona favorita ✨",
        "Gracias por existir 💕",
        "Eres mi felicidad 🌟"
    ];

    let clickCount = 0;
    $('.cover-title, .final-title').click(function () {
        clickCount++;
        if (clickCount % 3 === 0) {
            const randomMessage = secretMessages[Math.floor(Math.random() * secretMessages.length)];
            const popup = $(`
                <div style="
                    position: fixed;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    background: linear-gradient(135deg, #9B59B6, #D7BDE2);
                    color: white;
                    padding: 30px 50px;
                    border-radius: 20px;
                    font-family: 'Sacramento', cursive;
                    font-size: 32px;
                    z-index: 10000;
                    box-shadow: 0 10px 40px rgba(155, 89, 182, 0.5);
                    animation: fadeIn 0.5s ease, pulse 1s ease infinite;
                ">${randomMessage}</div>
            `);

            $('body').append(popup);

            setTimeout(() => {
                popup.fadeOut(500, function () {
                    $(this).remove();
                });
            }, 2000);
        }
    });

    // ========================================
    // SMOOTH SCROLL
    // ========================================
    $('a[href^="#"]').click(function (e) {
        e.preventDefault();
        const target = $(this.hash);
        if (target.length) {
            $('html, body').animate({
                scrollTop: target.offset().top - 20
            }, 800);
        }
    });

    // ========================================
    // INICIALIZACIÓN
    // ========================================
    console.log('💜 Carta de San Valentín cargada con amor 💜');

    // Precarga la música si existe
    if (music) {
        music.load();
    }
});
