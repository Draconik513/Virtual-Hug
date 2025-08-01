document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const body = document.body;
    const hugButton = document.getElementById('hug-button');
    const typingText = document.getElementById('typing-text');
    const fromNameInput = document.getElementById('from-name');
    const toNameInput = document.getElementById('to-name');
    const musicSelect = document.getElementById('music-select');
    const playMusicButton = document.getElementById('play-music');
    const stopMusicButton = document.getElementById('stop-music');
    const backgroundMusic = document.getElementById('background-music');
    const colorOptions = document.querySelectorAll('.color-option');
    const particles = document.querySelector('.particles');
    const fullscreenHug = document.getElementById('fullscreen-hug');
    const hugMessage = document.querySelector('.hug-message');
    
    // Message to display
    const message = "This is how I would hug you if I was there.";
    
    // Create particles
    createParticles();
    
    // Set initial theme
    setTheme('soft-pink');
    
    // Event Listeners
    hugButton.addEventListener('click', triggerHug);
    playMusicButton.addEventListener('click', playMusic);
    stopMusicButton.addEventListener('click', stopMusic);
    
    colorOptions.forEach(option => {
        option.addEventListener('click', function() {
            const color = this.getAttribute('data-color');
            setTheme(color);
        });
    });
    
    fromNameInput.addEventListener('input', updateMessage);
    toNameInput.addEventListener('input', updateMessage);
    
    // Type the message
    typeMessage();
    
    // Functions
    function createParticles() {
        particles.innerHTML = '';
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.style.setProperty('--i', Math.random() * 10);
            particle.style.setProperty('--x', (Math.random() * 2 - 1));
            particle.style.left = `${Math.random() * 100}%`;
            particles.appendChild(particle);
        }
    }
    
    function setTheme(color) {
        body.classList.remove('soft-pink', 'baby-blue', 'warm-beige', 'midnight-purple');
        body.classList.add(color);
    }
    
    function triggerHug() {
        // Update message with recipient's name
        hugMessage.textContent = `${toNameInput.value || 'You'} are loved!`;
        
        // Add vibration effect
        body.classList.add('vibrate');
        
        // Change background color temporarily
        const currentColor = getComputedStyle(body).getPropertyValue('--primary-color');
        body.style.backgroundColor = lightenColor(currentColor, 20);
        
        // Activate fullscreen hug
        fullscreenHug.classList.add('active');
        
        // Create heart particles
        createHearts();
        
        // Reset after animation
        setTimeout(() => {
            body.classList.remove('vibrate');
            body.style.backgroundColor = '';
        }, 1000);
        
        // Hide after 4 seconds
        setTimeout(() => {
            fullscreenHug.classList.remove('active');
        }, 6000);
    }
    
    function createHearts() {
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.classList.add('heart');
                heart.style.left = `${Math.random() * 100}%`;
                heart.style.animation = `floatHeart ${2 + Math.random() * 3}s ease-out forwards`;
                fullscreenHug.appendChild(heart);
                
                // Remove heart after animation
                setTimeout(() => {
                    heart.remove();
                }, 5000);
            }, i * 200);
        }
    }
    
    function typeMessage() {
        let i = 0;
        typingText.textContent = '';
        typingText.classList.add('typing');
        
        const typingInterval = setInterval(() => {
            if (i < message.length) {
                typingText.textContent += message.charAt(i);
                i++;
            } else {
                clearInterval(typingInterval);
                typingText.classList.remove('typing');
            }
        }, 50);
    }
    
    function updateMessage() {
        console.log(`From: ${fromNameInput.value}, To: ${toNameInput.value}`);
    }
    
    function playMusic() {
        const selectedTrack = musicSelect.value;
        let trackPath = '';
        
        switch(selectedTrack) {
            case 'kiss-the-rain':
                trackPath = 'music/kiss-the-rain.mp3';
                break;
            case 'comptine':
                trackPath = 'music/comptine.mp3';
                break;
            case 'canon':
                trackPath = 'music/canon.mp3';
                break;
            default:
                trackPath = 'music/default-piano.mp3';
        }
        
        backgroundMusic.src = trackPath;
        backgroundMusic.play()
            .then(() => console.log("Music playing"))
            .catch(e => console.error("Error playing music:", e));
    }
    
    function stopMusic() {
        backgroundMusic.pause();
        backgroundMusic.currentTime = 0;
    }
    
    function lightenColor(color, percent) {
        return color;
    }
    
    // Initialize
    updateMessage();
});