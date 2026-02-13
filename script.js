let musicPlaying = false;

document.addEventListener('DOMContentLoaded', function() {
    const musicControl = document.getElementById('musicControl');
    const music = document.getElementById('bgMusic');
    const musicIcon = document.getElementById('musicIcon');

    if (musicControl && music) {
        musicControl.addEventListener('click', function() {
            if (music.paused) {
                music.play();
                musicIcon.textContent = '🎵';
                musicPlaying = true;
                localStorage.setItem('musicPlaying', 'true');
            } else {
                music.pause();
                musicIcon.textContent = '🔇';
                musicPlaying = false;
                localStorage.setItem('musicPlaying', 'false');
            }
        });
    }

    const savedTime = localStorage.getItem('musicTime');
    const wasPlaying = localStorage.getItem('musicPlaying');

    if (music) {
        if (savedTime) {
            music.currentTime = parseFloat(savedTime);
        }

        if (wasPlaying === 'true') {
            music.play().then(() => {
                musicPlaying = true;
                if (musicIcon) musicIcon.textContent = '🎵';
            }).catch(error => {
                console.log('Click music button to play');
                if (musicIcon) musicIcon.textContent = '🔇';
                musicPlaying = false;
            });
        } else {
            if (musicIcon) musicIcon.textContent = '🔇';
        }

        setInterval(() => {
            if (!music.paused) {
                localStorage.setItem('musicTime', music.currentTime);
            }
        }, 1000);
    }

    if (document.querySelector('.particles')) {
        function createFloatingHeart() {
            const heart = document.createElement('div');
            heart.className = 'floating-particle';
            heart.innerHTML = ['❤️', '💕', '💖', '💗'][Math.floor(Math.random() * 4)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
            heart.style.fontSize = (Math.random() * 10 + 20) + 'px';
            document.querySelector('.particles').appendChild(heart);

            setTimeout(() => heart.remove(), 7000);
        }

        setInterval(createFloatingHeart, 300);
    }

    if (document.querySelector('.floating-hearts-bg')) {
        function createFloatingHeart() {
            const heart = document.createElement('div');
            heart.innerHTML = ['❤️', '💕', '💖', '💗', '💓'][Math.floor(Math.random() * 5)];
            heart.className = 'bg-floating-heart';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDuration = (Math.random() * 3 + 5) + 's';
            heart.style.fontSize = (Math.random() * 15 + 25) + 'px';
            document.querySelector('.floating-hearts-bg').appendChild(heart);

            setTimeout(() => heart.remove(), 8000);
        }

        setInterval(createFloatingHeart, 600);
    }

    const voiceMessage = document.getElementById('voiceMessage');
    const soundWave = document.querySelector('.sound-wave');

    if (voiceMessage && soundWave) {
        voiceMessage.addEventListener('play', () => {
            soundWave.classList.add('active');
        });

        voiceMessage.addEventListener('pause', () => {
            soundWave.classList.remove('active');
        });
    }

    if (document.querySelector('.heart-burst-container')) {
        function createHeartBurst() {
            const hearts = ['❤️', '💕', '💖', '💗', '💓', '💝', '💞'];
            const container = document.querySelector('.heart-burst-container');

            for (let i = 0; i < 12; i++) {
                setTimeout(() => {
                    const heart = document.createElement('div');
                    heart.className = 'burst-heart';
                    heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
                    const angle = (i * 30) + Math.random() * 20;
                    heart.style.setProperty('--angle', angle + 'deg');
                    heart.style.fontSize = (Math.random() * 15 + 25) + 'px';
                    container.appendChild(heart);

                    setTimeout(() => heart.remove(), 3000);
                }, i * 80);
            }
        }

        setTimeout(createHeartBurst, 1000);
        setInterval(createHeartBurst, 6000);
    }

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-up').forEach(element => {
        observer.observe(element);
    });
});