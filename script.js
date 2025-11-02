// Generate Unique Digital Fingerprint
function generateFingerprint() {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const txt = 'MINDMAZE';
    ctx.textBaseline = "top";
    ctx.font = "14px 'Arial'";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = "#f60";
    ctx.fillRect(125,1,62,20);
    ctx.fillStyle = "#069";
    ctx.fillText(txt, 2, 15);
    ctx.fillStyle = "rgba(102, 204, 0, 0.7)";
    ctx.fillText(txt, 4, 17);
    
    const dataURL = canvas.toDataURL();
    const hash = btoa(dataURL).substring(0, 16);
    
    // Add browser info
    const browserInfo = navigator.userAgent.substring(0, 20);
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const fingerprint = hash + '-' + btoa(browserInfo).substring(0, 8) + '-' + btoa(timeZone).substring(0, 4);
    
    document.getElementById('fingerprint').textContent = fingerprint;
    return fingerprint;
}

// DNA Canvas Animation
function animateDNA() {
    const canvas = document.getElementById('dnaCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 300;
    canvas.height = 300;
    
    let rotation = 0;
    
    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.save();
        ctx.translate(150, 150);
        ctx.rotate(rotation);
        
        // Draw DNA helix
        for (let i = 0; i < 360; i += 30) {
            const x = Math.cos(i * Math.PI / 180) * 100;
            const y = Math.sin(i * Math.PI / 180) * 100;
            
            ctx.beginPath();
            ctx.arc(x, y, 5, 0, Math.PI * 2);
            ctx.fillStyle = `hsl(${i}, 100%, 50%)`;
            ctx.fill();
            
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(-x, -y);
            ctx.strokeStyle = `hsla(${i}, 100%, 50%, 0.3)`;
            ctx.stroke();
        }
        
        ctx.restore();
        rotation += 0.01;
        requestAnimationFrame(draw);
    }
    
    draw();
}

// Scan Button Functionality
document.getElementById('scanBtn').addEventListener('click', function() {
    this.textContent = 'SCANNING...';
    this.style.background = 'linear-gradient(45deg, #ff0000, #ffff00)';
    
    setTimeout(() => {
        this.textContent = 'CONSCIOUSNESS VERIFIED';
        this.style.background = 'linear-gradient(45deg, #00ff00, #00ffff)';
        
        // Start earning coins
        startMining();
        
        setTimeout(() => {
            this.textContent = 'SCAN MY CONSCIOUSNESS';
            this.style.background = 'linear-gradient(45deg, #00ffff, #ff00ff)';
        }, 3000);
    }, 3000);
});

// Memory Crystallization
let crystalCount = 0;
document.getElementById('crystallize').addEventListener('click', function() {
    const memoryText = document.getElementById('memoryText').value;
    if (!memoryText) return;
    
    const crystalDisplay = document.getElementById('crystalDisplay');
    const crystal = document.createElement('div');
    crystal.className = 'crystal';
    crystal.style.animationDelay = `${Math.random() * 2}s`;
    crystal.title = memoryText;
    
    // Store in localStorage (free database)
    const memories = JSON.parse(localStorage.getItem('memories') || '[]');
    memories.push({
        id: Date.now(),
        text: memoryText,
        timestamp: new Date().toISOString()
    });
    localStorage.setItem('memories', JSON.stringify(memories));
    
    crystalDisplay.appendChild(crystal);
    document.getElementById('memoryText').value = '';
    
    crystal.addEventListener('click', function() {
        alert('Memory: ' + memoryText);
    });
});

// Consciousness Mining
let coins = 0;
let miningInterval;

function startMining() {
    if (miningInterval) return;
    
    miningInterval = setInterval(() => {
        coins += Math.floor(Math.random() * 10) + 1;
        document.getElementById('coins').textContent = coins;
        localStorage.setItem('mindCoins', coins);
        
        // Draw brain wave
        drawBrainWave();
    }, 1000);
}

// Brain Wave Visualization
function drawBrainWave() {
    const canvas = document.getElementById('brainWave');
    const ctx = canvas.getContext('2d');
    canvas.width = 200;
    canvas.height = 100;
    
    ctx.beginPath();
    ctx.strokeStyle = '#00ffff';
    ctx.lineWidth = 2;
    
    for (let x = 0; x < canvas.width; x++) {
        const y = canvas.height / 2 + Math.sin(x * 0.1 + Date.now() * 0.001) * 30;
        if (x === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }
    
    ctx.stroke();
}

// Particle Background
function createParticles() {
    const particleContainer = document.getElementById('particles');
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = '2px';
        particle.style.height = '2px';
        particle.style.background = '#ffffff';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `float ${Math.random() * 10 + 5}s ease-in-out infinite`;
        particleContainer.appendChild(particle);
    }
}

// Mouse Trail Effect
let mouseTrail = [];
document.addEventListener('mousemove', (e) => {
    mouseTrail.push({ x: e.clientX, y: e.clientY, time: Date.now() });
    if (mouseTrail.length > 20) mouseTrail.shift();
});

// Load saved data
window.addEventListener('load', () => {
    generateFingerprint();
    animateDNA();
    createParticles();
    
    // Load saved coins
    const savedCoins = localStorage.getItem('mindCoins');
    if (savedCoins) {
        coins = parseInt(savedCoins);
        document.getElementById('coins').textContent = coins;
    }
    
    // Auto-start mining after 5 seconds
    setTimeout(startMining, 5000);
});

// Unique Feature: Voice Pattern (if user allows microphone)
async function captureVoicePattern() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const audioContext = new AudioContext();
        const source = audioContext.createMediaStreamSource(stream);
        const analyser = audioContext.createAnalyser();
        source.connect(analyser);
        
        // Voice pattern captured
        console.log('Voice pattern captured for additional security');
    } catch (err) {
        console.log('Voice capture not available');
    }
}

// Save user's unique interaction pattern
let interactionPattern = [];
document.addEventListener('click', (e) => {
    interactionPattern.push({
        x: e.clientX,
        y: e.clientY,
        time: Date.now()
    });
    
    // Create unique pattern ID
    if (interactionPattern.length >= 10) {
        const patternId = btoa(JSON.stringify(interactionPattern)).substring(0, 10);
        console.log('Unique Interaction Pattern:', patternId);
        interactionPattern = [];
    }
});