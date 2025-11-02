// Quantum Consciousness Engine

class QuantumEngine {
    constructor() {
        this.particles = [];
        this.entanglements = [];
        this.quantumField = null;
        this.entropy = 0;
        this.coherence = 100;
        this.init();
    }
    
    init() {
        this.createQuantumField();
        this.initializeParticles();
        this.startQuantumLoop();
    }
    
    createQuantumField() {
        const canvas = document.createElement('canvas');
        canvas.id = 'quantumCanvas';
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.zIndex = '-2';
        canvas.style.opacity = '0.3';
        document.body.appendChild(canvas);
        
        this.quantumField = canvas.getContext('2d');
    }
    
    initializeParticles() {
        for (let i = 0; i < 200; i++) {
            this.particles.push({
                id: i,
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                vx: (Math.random() - 0.5) * 2,
                vy: (Math.random() - 0.5) * 2,
                spin: Math.random() > 0.5 ? 'up' : 'down',
                energy: Math.random(),
                entangled: null,
                color: `hsl(${Math.random() * 360}, 100%, 50%)`,
                observed: false,
                superposition: true,
                phase: Math.random() * Math.PI * 2
            });
        }
    }
    
    startQuantumLoop() {
        this.animate();
        
        // Quantum measurements
        setInterval(() => this.measureQuantumState(), 1000);
        
        // Decoherence
        setInterval(() => this.applyDecoherence(), 5000);
        
        // Quantum tunneling
        setInterval(() => this.quantumTunneling(), 3000);
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        
        // Clear with trail effect
        this.quantumField.fillStyle = 'rgba(0, 0, 0, 0.05)';
        this.quantumField.fillRect(0, 0, window.innerWidth, window.innerHeight);
        
        // Update and draw particles
        this.particles.forEach(particle => {
            // Quantum behavior
            if (particle.superposition) {
                particle.x += particle.vx + Math.sin(particle.phase) * 0.5;
                particle.y += particle.vy + Math.cos(particle.phase) * 0.5;
                particle.phase += 0.05;
            } else {
                particle.x += particle.vx;
                particle.y += particle.vy;
            }
            
            // Boundary conditions (quantum reflection)
            if (particle.x < 0 || particle.x > window.innerWidth) {
                particle.vx *= -1;
                particle.spin = particle.spin === 'up' ? 'down' : 'up';
            }
            if (particle.y < 0 || particle.y > window.innerHeight) {
                particle.vy *= -1;
                particle.spin = particle.spin === 'up' ? 'down' : 'up';
            }
            
            // Draw particle
            this.quantumField.beginPath();
            
            if (particle.observed) {
                // Collapsed state
                this.quantumField.fillStyle = particle.color;
                this.quantumField.arc(particle.x, particle.y, 3, 0, Math.PI * 2);
            } else if (particle.superposition) {
                // Superposition state (blurry)
                const gradient = this.quantumField.createRadialGradient(
                    particle.x, particle.y, 0,
                    particle.x, particle.y, 10
                );
                gradient.addColorStop(0, particle.color);
                gradient.addColorStop(1, 'transparent');
                this.quantumField.fillStyle = gradient;
                this.quantumField.arc(particle.x, particle.y, 10, 0, Math.PI * 2);
            } else {
                // Normal state
                this.quantumField.fillStyle = particle.color;
                this.quantumField.arc(particle.x, particle.y, 2, 0, Math.PI * 2);
            }
            
            this.quantumField.fill();
            
            // Draw entanglement lines
            if (particle.entangled !== null) {
                const other = this.particles[particle.entangled];
                if (other) {
                    this.quantumField.beginPath();
                    this.quantumField.strokeStyle = `rgba(255, 255, 255, 0.2)`;
                    this.quantumField.moveTo(particle.x, particle.y);
                    this.quantumField.lineTo(other.x, other.y);
                    this.quantumField.stroke();
                }
            }
        });
        
        // Update entropy display
        this.updateEntropyDisplay();
    }
    
    measureQuantumState() {
        // Randomly measure particles (causes wave function collapse)
        const particleIndex = Math.floor(Math.random() * this.particles.length);
        const particle = this.particles[particleIndex];
        
        if (particle.superposition) {
            particle.observed = true;
            particle.superposition = false;
            
            // Collapse entangled particles
            if (particle.entangled !== null) {
                const entangled = this.particles[particle.entangled];
                entangled.observed = true;
                entangled.superposition = false;
                entangled.spin = particle.spin === 'up' ? 'down' : 'up';
            }
            
            // Reset observation after delay
            setTimeout(() => {
                particle.observed = false;
                particle.superposition = true;
            }, 2000);
        }
        
        // Calculate entropy
        this.calculateEntropy();
    }
    
    calculateEntropy() {
        let order = 0;
        let chaos = 0;
        
        this.particles.forEach(particle => {
            if (particle.entangled !== null) order++;
            else chaos++;
            
            if (particle.superposition) chaos++;
            else order++;
        });
        
        this.entropy = (chaos / (order + chaos)) * 100;
        this.coherence = 100 - this.entropy;
    }
    
    applyDecoherence() {
        // Environmental decoherence
        this.particles.forEach(particle => {
            if (Math.random() < 0.1) {
                particle.superposition = false;
                setTimeout(() => {
                    particle.superposition = true;
                }, 1000);
            }
        });
    }
    
    quantumTunneling() {
        // Random quantum tunneling events
        const particle = this.particles[Math.floor(Math.random() * this.particles.length)];
        
        if (Math.random() < 0.01) { // 1% probability
            // Tunnel to random location
            particle.x = Math.random() * window.innerWidth;
            particle.y = Math.random() * window.innerHeight;
            
            // Create visual effect
            this.createTunnelingEffect(particle.x, particle.y);
        }
    }
    
    createTunnelingEffect(x, y) {
        const effect = document.createElement('div');
        effect.className = 'tunneling-effect';
        effect.style.position = 'fixed';
        effect.style.left = x + 'px';
        effect.style.top = y + 'px';
        effect.style.width = '50px';
        effect.style.height = '50px';
        effect.style.borderRadius = '50%';
        effect.style.border = '2px solid #00ffff';
        effect.style.animation = 'tunneling-pulse 1s ease-out';
        effect.style.pointerEvents = 'none';
        effect.style.zIndex = '9999';
        
        document.body.appendChild(effect);
        setTimeout(() => effect.remove(), 1000);
    }
    
    entangleParticles(x, y) {
        // Find nearby particles and entangle them
        const range = 100;
        const nearby = [];
        
        this.particles.forEach((particle, index) => {
            const distance = Math.sqrt(
                Math.pow(particle.x - x, 2) + 
                Math.pow(particle.y - y, 2)
            );
            
            if (distance < range) {
                nearby.push(index);
            }
        });
        
        // Entangle pairs
        for (let i = 0; i < nearby.length - 1; i += 2) {
            const p1 = this.particles[nearby[i]];
            const p2 = this.particles[nearby[i + 1]];
            
            p1.entangled = nearby[i + 1];
            p2.entangled = nearby[i];
            
            // Opposite spins for entangled particles
            p2.spin = p1.spin === 'up' ? 'down' : 'up';
            
            this.entanglements.push([nearby[i], nearby[i + 1]]);
        }
        
        // Update UI
        const count = document.getElementById('entangledCount');
        if (count) count.textContent = this.entanglements.length;
    }
    
    updateEntropyDisplay() {
        const entropyBar = document.getElementById('entropyBar');
        const entropyValue = document.getElementById('entropyValue');
        
        if (entropyBar) entropyBar.style.width = this.entropy + '%';
        if (entropyValue) entropyValue.textContent = this.entropy.toFixed(1);
        
        // Update quantum state
        const stateElement = document.getElementById('quantumState');
        if (stateElement) {
            if (this.entropy < 30) stateElement.textContent = 'Coherent';
            else if (this.entropy < 60) stateElement.textContent = 'Superposition';
            else if (this.entropy < 80) stateElement.textContent = 'Decoherent';
            else stateElement.textContent = 'Chaotic';
        }
    }
}

// Quantum Random Number Generator
class QuantumRandom {
    constructor() {
        this.pool = [];
        this.initPool();
    }
    
    initPool() {
        // Generate initial quantum random pool
        for (let i = 0; i < 100; i++) {
            this.pool.push(this.generateQuantumBit());
        }
    }
    
    generateQuantumBit() {
        // Simulate quantum randomness
        const sources = [
            Date.now() % 1000,
            Math.random() * 1000,
            performance.now() % 1000,
            (window.crypto?.getRandomValues(new Uint32Array(1))[0] || Math.random() * 1000000) % 1000
        ];
        
        let bit = 0;
        sources.forEach(source => {
            bit ^= Math.floor(source) & 1;
        });
        
        return bit;
    }
    
    getQuantumRandom() {
        // Get quantum random number
        let result = 0;
        for (let i = 0; i < 32; i++) {
            if (this.pool.length === 0) this.initPool();
            result = (result << 1) | this.pool.pop();
        }
        return result / 0xFFFFFFFF; // Normalize to 0-1
    }
    
    async getTrue QuantumRandom() {
        try {
            // Try to get true quantum random from ANU Quantum API (FREE)
            const response = await fetch('https://qrng.anu.edu.au/API/jsonI.php?length=1&type=uint8');
            const data = await response.json();
            return data.data[0] / 255; // Normalize to 0-1
        } catch (error) {
            // Fallback to local quantum simulation
            return this.getQuantumRandom();
        }
    }
}