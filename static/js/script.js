const loadingScreen = document.getElementById('loading-screen');

window.addEventListener('load', () => {
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 1000);
});

const startBtn = document.getElementById('start-btn');
const welcomeScreen = document.getElementById('welcome-screen');
const celebrationScreen = document.getElementById('celebration-screen');
const playlist = [
    document.getElementById('birthday-song-1'),
    document.getElementById('birthday-song-2'),
    document.getElementById('birthday-song-3')
];
let currentTrackIndex = 0;

const canvas = document.getElementById('celebration-canvas');
const ctx = canvas.getContext('2d');

let particles = [];
let balloons = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);

startBtn.addEventListener('click', () => {
    welcomeScreen.classList.add('hidden');
    celebrationScreen.classList.remove('hidden');
    
    const gallery = document.getElementById('memory-gallery');
    if (gallery) {
        gallery.classList.remove('hidden');
    }
    
    resizeCanvas();
    playCurrentTrack();
    initCelebrationEngine();
});

class FireworkParticle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.angle = Math.random() * Math.PI * 2;
        this.velocity = Math.random() * 6 + 2;
        this.gravity = 0.15;
        this.alpha = 1;
        this.decay = Math.random() * 0.015 + 0.01;
        this.speedX = Math.cos(this.angle) * this.velocity;
        this.speedY = Math.sin(this.angle) * this.velocity;
    }
    update() {
        this.speedY += this.gravity;
        this.x += this.speedX;
        this.y += this.speedY;
        this.alpha -= this.decay;
    }
    draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.restore();
    }
}

class Balloon {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + Math.random() * 100;
        this.radius = Math.random() * 20 + 20;
        this.speedY = Math.random() * 2 + 1;
        this.color = `hsl(${Math.random() * 360}, 85%, 60%)`;
        this.swingSpeed = Math.random() * 0.02;
        this.swingRange = Math.random() * 2;
        this.angle = Math.random() * 100;
    }
    update() {
        this.y -= this.speedY;
        this.angle += this.swingSpeed;
        this.x += Math.sin(this.angle) * this.swingRange;
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(this.x, this.y + this.radius);
        ctx.lineTo(this.x, this.y + this.radius + 20);
        ctx.strokeStyle = 'rgba(255,255,255,0.4)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
    }
}

function initCelebrationEngine() {
    function animate() {
        ctx.fillStyle = 'rgba(26, 0, 51, 0.2)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        if (Math.random() < 0.05) {
            const fireworkX = Math.random() * canvas.width;
            const fireworkY = Math.random() * (canvas.height * 0.6);
            const hueColor = `hsl(${Math.random() * 360}, 100%, 60%)`;
            for (let i = 0; i < 40; i++) {
                particles.push(new FireworkParticle(fireworkX, fireworkY, hueColor));
            }
        }

        particles = particles.filter(p => p.alpha > 0);
        particles.forEach(p => { p.update(); p.draw(); });

        if (Math.random() < 0.03 && balloons.length < 25) {
            balloons.push(new Balloon());
        }

        balloons = balloons.filter(b => b.y + b.radius > 0);
        balloons.forEach(b => { b.update(); b.draw(); });

        requestAnimationFrame(animate);
    }
    animate();
}

function playCurrentTrack() {
    if (currentTrackIndex < playlist.length) {
        let currentTrack = playlist[currentTrackIndex];
        
        currentTrack.play().catch(err => console.log("Audio stream error: ", err));
        
        currentTrack.onended = () => {
            currentTrackIndex++; 
            
            if (currentTrackIndex >= playlist.length) {
                currentTrackIndex = 0;
            }
            
            playCurrentTrack();
        };
    }
}

const memoryData = {
    1: { type: 'img', src: '/static/images/m1.jpg', text: 'Iske alawa mere pass sath ki koi aur moment nhi h 😒' },
    2: { type: 'img', src: '/static/images/m2.jpg', text: 'Akile akile ghumte ho, mujhe bhi bula liya kuro bhai 🌍' },
    3: { type: 'img', src: '/static/images/m3.jpg', text: 'I hope pahado pe gye ho to singule hi gye hoge, GirlFirend k sath jaate to... You know 😂😂' },
    4: { type: 'img', src: '/static/images/m4.jpg', text: 'Hotel 🤔🤔... Kahi ye OYO to nhi 😁😁' },
    5: { type: 'img', src: '/static/images/m5.jpg', text: 'Gore rang pe Kala Chashima, Ay Hyyy... 😍😍' },
    6: { type: 'img', src: '/static/images/m6.jpg', text: 'Rangdaaar Babuaa 👽👽' },
    7: { type: 'video', src: '/static/videos/v1.mp4', text: 'Zindagi k maze to aapke hi h 👌🥂🥂' },
    8: { type: 'img', src: '/static/images/m7.jpg', text: 'Ek baat to manani padegi, Handsum to ho aap 🐼😎' },
    9: { type: 'img', src: '/static/images/m8.jpg', text: 'Kabahu to samane dekh lo Asthetic ladle 🙄😶‍🌫️🤪' },
    10: { type: 'img', src: '/static/images/m9.jpg', text: 'Ab aapko isase bade aur Zindaa pthake ki need h 😂😅😀' },
    11: { type: 'img', src: '/static/images/m10.jpg', text: 'ye, ye kauun a pose aur filter h yrr batao hme? 🤔🤔' },
    12: { type: 'video', src: '/static/videos/v2.mp4', text: 'Looking sad ? kiya hua maalik kon si wali yaad aa rhi h 😁' },
    13: { type: 'img', src: '/static/images/m11.jpg', text: 'ee fotu sabse best hai , lgta h ki ha ek dam...💪 u khow!' },
    14: { type: 'img', src: '/static/images/m12.jpg', text: 'Hence proved, cute aap bachpun se hi ho 😻🐵👼' },
    15: { type: 'img', src: '/static/images/m13.jpg', text: 'ye moment syd yaad hoga aapko kb ki h? 🔓🔥' }
};

let viewedMemories = new Set();

function openMemoryModel(element) {

    const id = element.getAttribute('data-id');
    const modal = document.getElementById('memory-modal');
    const modalImg = document.getElementById('modal-img');
    const modalVideo = document.getElementById('modal-video');
    const modalText = document.getElementById('modal-text');
    
    modalImg.classList.add('hidden');
    modalVideo.classList.add('hidden');
    modalVideo.pause(); 
    
    const media = memoryData[id];
    if (media) {
        modalText.innerText = media.text;
        
        if (media.type === 'video') {
            modalVideo.src = media.src;
            modalVideo.classList.remove('hidden');
            modalVideo.play().catch(e => console.log(e));
        } else {
            modalImg.src = media.src;
            modalImg.classList.remove('hidden');
        }
        
        modal.classList.remove('hidden');
        viewedMemories.add(id);
        
        const targetLock = document.getElementById(`lock-${id}`);
        if (targetLock) {
            targetLock.innerText = '🔓';
            element.style.borderColor = '#00f2fe';
        }
    }
}

function closeMemoryModal() {
    document.getElementById('memory-modal').classList.add('hidden');
    document.getElementById('modal-video').pause();
    
    if (viewedMemories.size === 15) {
        const nextBtn = document.getElementById('gallery-next-btn');
        if (nextBtn) {
            nextBtn.classList.remove('hidden');
        }
    }
}

const galleryNextBtn = document.getElementById('gallery-next-btn');
const masterDashboard = document.querySelector('.master-dashboard') || document.getElementById('master-dashboard-box'); 
const cakeCuttingZone = document.getElementById('cake-cutting-zone');
const cutCakeBtn = document.getElementById('cut-cake-btn');
const cakeCandle = document.getElementById('cake-candle');
const topLayer = document.querySelector('.layer-top');

if (galleryNextBtn) {
    galleryNextBtn.addEventListener('click', () => {
        
        if (masterDashboard) {
            masterDashboard.classList.add('hidden');
        }
        if (cakeCuttingZone) {
            cakeCuttingZone.classList.remove('hidden');
        }
    });
}

if (cakeCandle) {
    cakeCandle.addEventListener('click', () => {
        cakeCandle.innerText = '🧀❌🧀';
        cakeCandle.style.opacity = '0.5';
    });
}

if (cutCakeBtn) {
    cutCakeBtn.addEventListener('click', () => {

        cakeCandle.innerText = '🧀❌🧀';
        
        if (topLayer) {
            topLayer.classList.add('cake-cut-effect');
        }
        
        if (playlist[currentTrackIndex]) {
            playlist[currentTrackIndex].pause();
        }
        currentTrackIndex = 2;
        playCurrentTrack();
        
        for (let i = 0; i < 100; i++) {
            particles.push(new FireworkParticle(canvas.width / 2, canvas.height / 2, `hsl(${Math.random() * 360}, 100%, 60%)`));
        }
        
        cutCakeBtn.innerText = '🎉 HAIPI BADAY! 🥳';
        cutCakeBtn.style.background = 'linear-gradient(45deg, #00f2fe, #4cc9f0)';
        cutCakeBtn.disabled = true;

        setTimeout(() => {
            const memoryGallery = document.getElementById('memory-gallery');
            if (memoryGallery) {
                memoryGallery.classList.add('hidden');
            }

            const masterDashboard = document.querySelector('.master-dashboard') || document.getElementById('master-dashboard-box');
            if (masterDashboard) {
                masterDashboard.classList.add('hidden');
            }
            
            if (cakeCuttingZone) {
                cakeCuttingZone.classList.add('hidden');
            }
            
            const finalSurpriseZone = document.getElementById('final-surprise-zone');
            if (finalSurpriseZone) {
                finalSurpriseZone.classList.remove('hidden');
            }
        }, 3500);
    });    
}

const quizquestions = [
    {
        q: "Do U Remember Our 1st Meeting When & Where It Happened?🤔",
        options: ["2k22 Patna 🏪", "2k22 Muzaffarpur👌", "2k23 My Hometown 🙆‍♂️", "2k23 Your Hometown 🙋‍♂️", "At College🎓"],
        correct: 2,
        funnyMsg: "Correct ✅"
    },
    {
        q: "Can You Guess How Many Times Have We Met Up So Far?🤔",
        options: ["5 Times 5️⃣", "3 Times 3️⃣", "4 Times 4️⃣", "2 Times 2️⃣", "More Than % Times ⌛"],
        correct: 1,
        funnyMsg: "Hmmm Not Bad IQ 👍"
    },
    {
        q: "Can You Please Tell Me Whose Your Best Friend🤔",
        options: ["Sayta 🙋‍♂️", "Abhinav 🙋‍♂️", "Ravikant 🙋‍♂️", "Someone Else 🙋‍♂️", "Saqib (mai)🙋‍♂️"],
        correct: 4,
        funnyMsg: "Perfect 👌"
    }
];

let currentQIndex = 0;
let userScore = 0;

function startQuizScene() {
    const secretLetterZone = document.getElementById('secret-letter-zone') || document.getElementById('final-surprise-zone');
    if (secretLetterZone) secretLetterZone.classList.add('hidden');

    const quizZone = document.getElementById('quiz-zone');
    if (quizZone) quizZone.classList.remove('hidden');

    loadQuestion();
}

function loadQuestion() {
    const currentQ = quizquestions[currentQIndex];
    document.getElementById('quiz-question').innerText = currentQ.q;
    document.getElementById('quiz-progress').innerText = `Question ${currentQIndex + 1} of ${quizquestions.length}`;
    document.getElementById('quiz-score').innerText = `Score: ${userScore}`;

    const optionsContainer = document.getElementById('quiz-options-container') || document.getElementById('quiz-questions-container') || document.querySelector('.options-grid');
    
    if (optionsContainer) {
        optionsContainer.innerHTML = '';

        currentQ.options.forEach((optText, optIdx) => {
            const btn = document.createElement('button');
            btn.className = 'quiz-opt-btn';
            btn.type = 'button';
            btn.innerText = `${optIdx + 1}. ${optText}`;
            btn.onclick = () => selectAnswer(optIdx);
            optionsContainer.appendChild(btn);
        });
    }
}

function selectAnswer(selectIndex) {
    const currentQ = quizquestions[currentQIndex];

    if (selectIndex !== currentQ.correct) {
        alert("❌ Arey Yaar! Galat jawab hai, ek baar fir se dhyan se soch kar try karo! 😂");
        return;
    }

    userScore += 10;
    
    if (typeof particles !== 'undefined') {
        for (let i = 0; i < 40; i++) {
            particles.push(new FireworkParticle(window.innerWidth / 2, window.innerHeight / 2, `hsl(${Math.random() * 360}, 100%, 60%)`));
        }
    }

    alert(currentQ.funnyMsg);

    document.getElementById('quiz-score').innerText = `Score: ${userScore}`;

    currentQIndex++;

    if (currentQIndex < quizquestions.length) {
        loadQuestion();
    } else {
        document.getElementById('quiz-question').innerText = `🎉 Quiz Completed! Final Score: ${userScore}/30 👑`;
        const optionsContainer = document.getElementById('quiz-options-container') || document.querySelector('.options-grid');
        if (optionsContainer) {
            optionsContainer.innerHTML = `<p style="color:#00f2fe; font-size:1.1rem; text-align:center;">Congrats!!! 🎉🎉🎉 You Won The IQ Test!</p>`;
        }
        document.getElementById('quiz-next-btn').classList.remove('hidden');
    }
}

function finishQuiz() {
    document.getElementById('quiz-question').innerText = `🎉 Quiz Completed! Final Score: ${userScore}/30 👑`;
    
    const optionsContainer = document.getElementById('quiz-options-container') || document.querySelector('.options-grid');
    if (optionsContainer) {
        optionsContainer.innerHTML = `<p style="color:#00f2fe; font-size:1.1rem; text-align:center;">Congrats!!! 🎉 You Won The IQ Test!</p>`;
    }

    const quizNextBtn = document.getElementById('quiz-next-btn');
    if (quizNextBtn) {
        quizNextBtn.innerText = "Click to End Celebration 🏆";
        quizNextBtn.classList.remove('hidden');
    }
}

const quizNextBtn = document.getElementById('quiz-next-btn');
if (quizNextBtn) {
    quizNextBtn.addEventListener('click', () => {
        const quizZone = document.getElementById('quiz-zone');
        if (quizZone) quizZone.classList.add('hidden');

        const finalThankyouZone = document.getElementById('final-thankyou-zone');
        if (finalThankyouZone) {
            finalThankyouZone.classList.remove('hidden');
        }

        if (typeof particles !== 'undefined') {
            for (let i = 0; i < 150; i++) {
                particles.push(new FireworkParticle(window.innerWidth / 2, window.innerHeight / 2, `hsl(${Math.random() * 360}, 100%, 60%)`));
            }
        }
    });
}

playlist.forEach((song, index) => {
    song.addEventListener('ended', () => {
        let nextIndex = (index + 1) % playlist.length;
        playlist[nextIndex].play();
    });
});