    
        const audio = document.getElementById('backgroundMusic');
        const playPauseBtn = document.getElementById('playPauseBtn');
        const volumeSlider = document.getElementById('volumeSlider');
        const visualizer = document.getElementById('visualizer');
        for (let i = 0; i < 20; i++) {
            const bar = document.createElement('div');
            bar.classList.add('bar');
            visualizer.appendChild(bar);
        }

        const bars = document.querySelectorAll('.bar');
        playPauseBtn.addEventListener('click', function () {
            if (audio.paused) {
                audio.play().catch(function (error) {
                    console.log("Audio play failed:", error);
                    alert("Could not play audio. Please interact with the page first or check the audio file.");
                });
                playPauseBtn.innerHTML = '⏸';
            } else {
                audio.pause();
                playPauseBtn.innerHTML = '▶';
            }
        });
        volumeSlider.addEventListener('input', function () {
            audio.volume = volumeSlider.value;
        });
        function updateVisualizer() {
            if (!audio.paused) {
                bars.forEach(bar => {
                    const height = Math.random() * 50 + 10;
                    bar.style.height = height + 'px';
                });
            }
            requestAnimationFrame(updateVisualizer);
        }

        updateVisualizer();
        function createHeart() {
            const heart = document.createElement('div');
            heart.classList.add('heart-float');
            heart.innerHTML = 'Tannu';
            // heart.innerText= '❤';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
            heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
            document.getElementById('heartsContainer').appendChild(heart);

            setTimeout(() => {
                heart.remove();
            }, 5000);
        }

        setInterval(createHeart, 300);
        let currentQuote = 0;
        const quotes = document.querySelectorAll('.quote');

        function showNextQuote() {
            quotes[currentQuote].classList.remove('active');
            currentQuote = (currentQuote + 1) % quotes.length;
            quotes[currentQuote].classList.add('active');
        }

        quotes[0].classList.add('active');
        setInterval(showNextQuote, 4000);
        document.getElementById('loveButton').addEventListener('click', function () {
            const messages = [
                "You're the best thing that ever happened to me!",
                "I love you more than words can express!",
                "Every day with you is a blessing!",
                "You make my heart skip a beat!",
                "I'm so grateful to have you in my life!",
                "You're my dream come true!",
                "My love for you grows stronger every day!"
            ];

            const randomMessage = messages[Math.floor(Math.random() * messages.length)];
            alert(randomMessage);
            for (let i = 0; i < 10; i++) {
                setTimeout(() => {
                    createHeart();
                }, i * 100);
            }
        });

