// Quantum Consciousness Field Simulation

class QuantumField {
    constructor() {
        this.particles = [];
        this.entropy = 0;
        this.consciousness = 0;
        this.field = document.getElementById('quantumField');
        this.init();
    }
    
    init() {
        // Create quantum particles
        for (let i = 0; i < 50; i++) {
            this.createParticle();
        }
        
        // Start quantum simulation
        this.animate();
        this.calculateEntropy();
        
        // Quantum entanglement with user
        this.entangleWithUser();
    }
    
    createParticle() {
        const particle = document.createElement('div');
        particle.className = 'quantum-particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.dataset.spin = Math.random() > 0.5 ? 'up' : 'down';
        particle.dataset.entangled = 'false';
        
        this.field.appendChild(particle);
        this.particles.push(particle);
        
        // Quantum behavior
        this.applyQuantumBehavior(particle);
    }
    
    applyQuantumBehavior(particle) {
        // Superposition
        const superposition = () => {
            const states = ['exist', 'not-exist', 'both'];
            const state = states[Math.floor(Math.random() * states.length)];
            
            switch(state) {
                case 'exist':
                    particle.style.opacity = '1';
                    break;
                case 'not-exist':
                    particle.style.opacity = '0';
                    break;
                case 'both':
                    particle.style.opacity = '0.5';
                    break;
            }
        };
        
        // Wave function collapse on observation
        particle.addEventListener('mouseover', () => {
            particle.dataset.observed = 'true';
            particle.style.opacity = '1';
            particle.style.transform = 'scale(2)';
            this.consciousness += 0.1;
            this.updateConsciousness();
        });
        
        // Quantum tunneling
        setInterval(() => {
            if (Math.random() < 0.01) { // 1% chance
                particle.style.left = Math.random() * 100 + '%';
                particle.style.top = Math.random() * 100 + '%';
                particle.style.transition = 'none';
                setTimeout(() => {
                    particle.style.transition = 'all 0.3s';
                }, 100);
            }
        }, 1000);
        
        // Apply superposition
        setInterval(superposition, 3000);
    }
    
    entangleWithUser() {
        // Create quantum entanglement with user's mouse
        document.addEventListener('mousemove', (e) => {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;
            
            // Affect nearby particles
            this.particles.forEach(particle => {
                const rect = particle.getBoundingClientRect();
                const px = rect.left / window.innerWidth;
                const py = rect.top / window.innerHeight;
                
                const distance = Math.sqrt(Math.pow(x - px, 2) + Math.pow(y - py, 2));
                
                if (distance < 0.1) { // Within entanglement range
                    particle.dataset.entangled = 'true';
                    particle.style.background = 'radial-gradient(circle, #ff00ff, transparent)';
                    particle.style.boxShadow = '0 0 20px #ff00ff';
                }
            });
        });
    }
    
    calculateEntropy() {
        setInterval(() => {
            // Quantum entropy calculation
            let order = 0;
            let chaos = 0;
            
            this.particles.forEach(particle => {
                if (particle.dataset.entangled === 'true') order++;
                else chaos++;
            });
            
            this.entropy = (chaos / (order + chaos)) * Math.random();
            document.getElementById('entropy').textContent = this.entropy.toFixed(5);
            
            // Entropy affects mining rate
            if (window.coins) {
                window.coins += Math.floor(this.entropy * 10);
                document.getElementById('coins').textContent = window.coins;
            }
        }, 1000);
    }
    
    updateConsciousness() {
        document.getElementById('consciousness').textContent = Math.min(100, Math.floor(this.consciousness));
        
        // Unlock features based on consciousness level
        if (this.consciousness > 50) {
            document.body.classList.add('high-consciousness');
        }
        
        if (this.consciousness > 75) {
            this.unlockQuantumFeatures();
        }
    }
    
    unlockQuantumFeatures() {
        // Unlock special features
        console.log('Quantum features unlocked!');
        
        // Create portal to parallel universe
        const portal = document.createElement('div');
        portal.className = 'quantum-portal';
        portal.innerHTML = '<h3>Portal to Parallel Universe Unlocked</h3>';
        this.field.appendChild(portal);
    }
    
    animate() {
        // Continuous quantum field animation
        requestAnimationFrame(() => this.animate());
    }
}

// Initialize Quantum Field
const quantumField = new QuantumField();

// Matrix Rain Effect
function createMatrixRain() {
    const container = document.getElementById('matrixRain');
    const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%^&*()';
    
    for (let i = 0; i < 50; i++) {
        const drop = document.createElement('div');
        drop.className = 'matrix-drop';
        drop.style.left = Math.random() * 100 + '%';
        drop.style.animationDuration = Math.random() * 3 + 2 + 's';
        drop.style.animationDelay = Math.random() * 2 + 's';
        
        setInterval(() => {
            drop.textContent = chars[Math.floor(Math.random() * chars.length)];
        }, 100);
        
        container.appendChild(drop);
    }
}

createMatrixRain();