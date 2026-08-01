// Screen Transition Logic
function nextScreen(hideId, showId) {
    document.getElementById(hideId).classList.add('hidden');
    setTimeout(() => {
        document.getElementById(hideId).classList.remove('active');
        const showElement = document.getElementById(showId);
        showElement.classList.add('active');
        showElement.classList.remove('hidden');
        
        // Trigger specific events
        if(showId === 'screen-timer') startTypewriter();
        if(showId === 'screen-mirror') startCamera();
        if(showId === 'screen-finale') launchFireworks();
    }, 1000);
}

// 1. Password Check
function checkPassword() {
    const input = document.getElementById('passInput').value.trim().toLowerCase();
    if (input === 'aaru' || input === 'aarushi') {
        document.getElementById('passError').classList.add('hidden');
        nextScreen('screen-password', 'screen-mood');
    } else {
        const err = document.getElementById('passError');
        err.classList.remove('hidden');
        err.style.animation = "none";
        setTimeout(() => err.style.animation = "pump 0.3s 3", 10);
    }
}

// 2. Mood Jukebox
function setMood(mood) {
    let audio = document.getElementById('bgMusic');
    if(audio) {
        let playPromise = audio.play();
        if (playPromise !== undefined) {
            playPromise.catch(error => console.log("Gaana nahi mila, par aage badh rahe hain."));
        }
    }
    nextScreen('screen-mood', 'screen-timer');
}

// 3. Live Age Clock (Birthday: 01.08.2007)
// Note: In JavaScript, months are 0-indexed (0 = Jan, 7 = Aug)
const startDate = new Date(2007, 7, 1); 

function updateClock() {
    const now = new Date();
    const diff = now - startDate;
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById('live-clock').innerText = 
        `${days} दिन, ${hours} घंटे, ${minutes} मिनट, ${seconds} सेकंड`;
}
setInterval(updateClock, 1000);

// Typewriter Effect
const introText = "जन्मदिन की बहुत-बहुत शुभकामनाएँ मेरी चुलबुली दोस्त! भले ही हम अभी तक नहीं मिले हैं, पर मेरी ज़िंदगी में तुम्हारी जगह बहुत खास है...";
let i = 0;
function startTypewriter() {
    if (i < introText.length) {
        document.getElementById('typewriter-text').innerHTML += introText.charAt(i);
        i++;
        setTimeout(startTypewriter, 100);
    }
}

// 4. Teasing Button Logic ("Yes I will share chocolate" runs away)
const noBtn = document.getElementById('noBtn');
function moveButton() {
    const x = Math.random() * (window.innerWidth - 150) - (window.innerWidth/2) + 75;
    const y = Math.random() * (window.innerHeight - 250) - (window.innerHeight/2) + 125;
    noBtn.style.transform = `translate(${x}px, ${y}px)`;
}
noBtn.addEventListener('mouseover', moveButton);
noBtn.addEventListener('touchstart', (e) => { e.preventDefault(); moveButton(); });

// 5. Carousel Logic
const cards = document.querySelectorAll('.card');
let currentCard = 0;

function showCard(index) {
    cards.forEach((card, i) => {
        card.classList.remove('active-card');
        if(i === index) card.classList.add('active-card');
    });
}

function nextShayari() {
    if(currentCard < cards.length - 1) {
        currentCard++;
        showCard(currentCard);
    } else {
        nextScreen('screen-shayari', 'screen-quiz');
    }
}

function prevShayari() {
    if(currentCard > 0) {
        currentCard--;
        showCard(currentCard);
    }
}

// 6. Magic Mirror (Camera Setup)
function startCamera() {
    const video = document.getElementById('camera-feed');
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia({ video: true })
            .then(stream => { video.srcObject = stream; })
            .catch(err => console.log("Camera access denied."));
    }
}

// 7. Fingerprint Scanner (Chocolate DNA Scanner)
const fingerprint = document.getElementById('fingerprint');
const scanResult = document.getElementById('scan-result');
let pressTimer;
let scanSuccess = false;

function startPress(e) {
    if(scanSuccess) return;
    e.preventDefault();
    fingerprint.classList.add('pressing');
    
    scanResult.innerText = "Scanning Chocolate DNA... 🍫";
    scanResult.classList.remove('hidden');
    
    pressTimer = window.setTimeout(() => {
        scanSuccess = true;
        fingerprint.classList.remove('pressing');
        scanResult.innerText = "1000% Chocolate Lover! 🍫";
        scanResult.style.animation = "pump 0.5s infinite";
        
        setTimeout(() => {
            nextScreen('screen-mirror', 'screen-finale');
        }, 2000);
    }, 3000); 
}

function endPress() {
    if(scanSuccess) return;
    clearTimeout(pressTimer);
    fingerprint.classList.remove('pressing');
    
    if (scanResult.innerText === "Scanning Chocolate DNA... 🍫") {
        scanResult.innerText = "अरे 3 सेकंड तक दबा कर रखो! 🥺";
        setTimeout(() => {
            if(!scanSuccess) scanResult.classList.add('hidden');
        }, 1500);
    }
}

fingerprint.addEventListener('mousedown', startPress);
fingerprint.addEventListener('mouseup', endPress);
fingerprint.addEventListener('mouseleave', endPress);
fingerprint.addEventListener('touchstart', startPress);
fingerprint.addEventListener('touchend', endPress);

// 8. Finale Audio, Fireworks & Click-to-Pause Logic
let isCheerPlaying = false;

function playVoice() {
    let bgMusic = document.getElementById('bgMusic');
    let cheer = document.getElementById('cheerAudio');
    let voice = document.getElementById('voiceNote');
    let playBtn = document.getElementById('playVoiceBtn');
    
    if(bgMusic) bgMusic.pause(); 
    if(cheer) { cheer.pause(); isCheerPlaying = false; }
    
    if(playBtn) {
        playBtn.innerHTML = '<i class="fas fa-pause"></i> Playing...';
        playBtn.style.transform = "scale(0.95)";
        playBtn.style.boxShadow = "0 0 30px #facc15";
    }
    
    if(voice) {
        let playPromise = voice.play();
        if (playPromise !== undefined) {
            playPromise.catch(error => {
                console.log("Voice note file missing.");
                if(playBtn) playBtn.innerHTML = '<i class="fas fa-play"></i> Voice File Missing';
            });
        }
    }
}

function launchFireworks() {
    let bgMusic = document.getElementById('bgMusic');
    let cheer = document.getElementById('cheerAudio');
    
    if(bgMusic) bgMusic.pause();
    
    if(cheer) {
        cheer.loop = true;
        let p = cheer.play();
        if(p !== undefined) {
            p.then(() => { isCheerPlaying = true; }).catch(e => console.log("Cheer audio missing"));
        }
    }

    const finaleScreen = document.getElementById('screen-finale');
    finaleScreen.addEventListener('click', function(e) {
        if(e.target.closest('button') || e.target.closest('textarea')) return;
        
        let voiceAudio = document.getElementById('voiceNote');
        if(voiceAudio && !voiceAudio.paused) return; 

        if(cheer) {
            if(isCheerPlaying) {
                cheer.pause();
                isCheerPlaying = false;
            } else {
                cheer.play();
                isCheerPlaying = true;
            }
        }
    });

    // Fireworks Generate (Chocolates & Confetti!)
    const emojis = ['🍫', '🍬', '🧁', '🎉', '🥳', '✨'];
    const colors = ['#facc15', '#d2691e', '#8b4513', '#ffffff'];
    for(let j=0; j<150; j++) {
        let f = document.createElement('div');
        f.className = 'particle';
        
        if(Math.random() > 0.6) {
            f.innerHTML = emojis[Math.floor(Math.random()*emojis.length)];
            f.style.fontSize = (Math.random() * 25 + 15) + 'px';
            f.style.backgroundColor = 'transparent';
            f.style.boxShadow = 'none';
        } else {
            f.style.backgroundColor = colors[Math.floor(Math.random()*colors.length)];
            f.style.width = f.style.height = (Math.random() * 12 + 5) + 'px';
            f.style.boxShadow = `0 0 10px ${f.style.backgroundColor}`;
        }
        
        f.style.left = Math.random() * 100 + 'vw';
        f.style.top = '100vh'; 
        f.style.animation = `floatUp ${Math.random() * 2 + 1}s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards`;
        document.getElementById('particles').appendChild(f);
    }

    // Secret Popup for Birthday
    setTimeout(() => {
        const popup = document.getElementById('crazy-popup');
        if(popup) {
            popup.classList.remove('hidden');
            popup.classList.add('animate-pop');
            setTimeout(() => {
                popup.classList.remove('animate-pop');
                popup.style.animation = "popIn 0.5s reverse forwards";
                setTimeout(() => popup.classList.add('hidden'), 500);
            }, 3500);
        }
    }, 4000);
}

// Background Particles Init
for (let i = 0; i < 50; i++) {
    let p = document.createElement('div');
    p.className = 'particle';
    p.style.width = p.style.height = (Math.random() * 6 + 2) + 'px';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.animationDuration = (Math.random() * 8 + 4) + 's';
    p.style.animationDelay = Math.random() * 5 + 's';
    document.getElementById('particles').appendChild(p);
}

const voiceAudio = document.getElementById('voiceNote');
if(voiceAudio) {
    voiceAudio.addEventListener('ended', function() {
        document.getElementById('playVoiceBtn').innerHTML = '<i class="fas fa-check"></i> आवाज़ सुन ली 🥳';
        const feedback = document.getElementById('feedback-section');
        feedback.classList.remove('hidden');
        feedback.classList.add('animate-pop');
    });
}

function sendToWhatsApp() {
    let msg = document.getElementById('whatsappMsg').value.trim();
    if(msg === "") {
        msg = "थैंक्यू यार! मुझे तुम्हारा ये Birthday Surprise और Chocolates बहुत अच्छे लगे! 🍫🥳"; 
    }
    
    // Replace with YOUR WhatsApp number
    let phone = "919431190188"; 
    let url = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
}