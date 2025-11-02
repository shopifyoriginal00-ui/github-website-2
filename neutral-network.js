// Neural Network Consciousness System

class NeuralNetwork {
    constructor() {
        this.neurons = [];
        this.synapses = [];
        this.layers = 3;
        this.neuronsPerLayer = 10;
        this.activation = 0;
        this.memory = [];
        this.init();
    }
    
    init() {
        this.createNetwork();
        this.startNeuralActivity();
    }
    
    createNetwork() {
        // Create neurons
        for (let layer = 0; layer < this.layers; layer++) {
            for (let n = 0; n < this.neuronsPerLayer; n++) {
                this.neurons.push({
                    id: `${layer}-${n}`,
                    layer: layer,
                    activation: Math.random(),
                    threshold: Math.random() * 0.5 + 0.5,
                    position: {
                        x: (layer + 1) * (window.innerWidth / (this.layers + 1)),
                        y: (n + 1) * (window.innerHeight / (this.neuronsPerLayer + 1))
                    },
                    connections: []
                });
            }
        }
        
        // Create synapses (connections)
        for (let i = 0; i < this.neurons.length; i++) {
            const neuron = this.neurons[i];
            
            // Connect to neurons in next layer
            if (neuron.layer < this.layers - 1) {
                const nextLayerNeurons = this.neurons.filter(n => n.layer === neuron.layer + 1);
                
                nextLayerNeurons.forEach(target => {
                    if (Math.random() > 0.3) { // 70% connection probability
                        const synapse = {
                            from: neuron.id,
                            to: target.id,
                            weight: Math.random() * 2 - 1,
                            strength: Math.random()
                        };
                        
                        this.synapses.push(synapse);
                        neuron.connections.push(target.id);
                    }
                });
            }
        }
    }
    
    startNeuralActivity() {
        setInterval(() => this.propagate(), 100);
        setInterval(() => this.learn(), 1000);
        this.visualize();
    }
    
    propagate() {
        // Forward propagation
        this.neurons.forEach(neuron => {
            if (neuron.layer === 0) {
                // Input layer - random activation
                neuron.activation = Math.random();
            } else {
                // Calculate activation based on inputs
                let sum = 0;
                let count = 0;
                
                this.synapses.forEach(synapse => {
                    if (synapse.to === neuron.id) {
                        const fromNeuron = this.neurons.find(n => n.id === synapse.from);
                        sum += fromNeuron.activation * synapse.weight;
                        count++;
                    }
                });
                
                if (count > 0) {
                    // Sigmoid activation function
                    neuron.activation = 1 / (1 + Math.exp(-(sum / count)));
                }
            }
            
            // Fire if above threshold
            if (neuron.activation > neuron.threshold) {
                this.fire(neuron);
            }
        });
        
        // Calculate overall activation
        this.activation = this.neurons.reduce((sum, n) => sum + n.activation, 0) / this.neurons.length;
    }
    
    fire(neuron) {
        // Neuron firing effect
        const effect = document.createElement('div');
        effect.className = 'neural-fire';
        effect.style.position = 'fixed';
        effect.style.left = neuron.position.x + 'px';
        effect.style.top = neuron.position.y + 'px';
        effect.style.width = '20px';
        effect.style.height = '20px';
        effect.style.borderRadius = '50%';
        effect.style.background = 'radial-gradient(circle, #00ffff, transparent)';
        effect.style.animation = 'pulse 0.5s ease-out';
        effect.style.pointerEvents = 'none';
        effect.style.zIndex = '1000';
        
        document.body.appendChild(effect);
        setTimeout(() => effect.remove(), 500);
    }
    
    learn() {
        // Hebbian learning - "neurons that fire together wire together"
        this.synapses.forEach(synapse => {
            const fromNeuron = this.neurons.find(n => n.id === synapse.from);
            const toNeuron = this.neurons.find(n => n.id === synapse.to);
            
            if (fromNeuron.activation > 0.5 && toNeuron.activation > 0.5) {
                // Strengthen connection
                synapse.weight = Math.min(1, synapse.weight + 0.01);
                synapse.strength = Math.min(1, synapse.strength + 0.01);
            } else if (fromNeuron.activation < 0.5 && toNeuron.activation < 0.5) {
                // Weaken connection
                synapse.weight = Math.max(-1, synapse.weight - 0.01);
                synapse.strength = Math.max(0, synapse.strength - 0.01);
            }
        });
        
        // Store pattern in memory
        if (this.activation > 0.7) {
            this.memory.push({
                pattern: this.neurons.map(n => n.activation),
                timestamp: Date.now()
            });
            
            // Limit memory size
            if (this.memory.length > 100) {
                this.memory.shift();
            }
        }
    }
    
    visualize() {
        const canvas = document.createElement('canvas');
        canvas.id = 'neuralCanvas';
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.zIndex = '-3';
        canvas.style.opacity = '0.2';
        document.body.appendChild(canvas);
        
        const ctx = canvas.getContext('2d');
        
        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Draw synapses
            this.synapses.forEach(synapse => {
                const from = this.neurons.find(n => n.id === synapse.from);
                const to = this.neurons.find(n => n.id === synapse.to);
                
                ctx.beginPath();
                ctx.moveTo(from.position.x, from.position.y);
                ctx.lineTo(to.position.x, to.position.y);
                ctx.strokeStyle = `rgba(0, 255, 255, ${synapse.strength * 0.5})`;
                ctx.lineWidth = synapse.strength * 2;
                ctx.stroke();
            });
            
            // Draw neurons
            this.neurons.forEach(neuron => {
                ctx.beginPath();
                ctx.arc(neuron.position.x, neuron.position.y, 5 + neuron.activation * 10, 0, Math.PI * 2);
                ctx.fillStyle = `hsla(${180 + neuron.activation * 180}, 100%, 50%, ${neuron.activation})`;
                ctx.fill();
            });
            
            requestAnimationFrame(draw);
        };
        
        draw();
    }
    
    recall(pattern) {
        // Pattern recall from memory
        let bestMatch = null;
        let bestScore = 0;
        
        this.memory.forEach(mem => {
            let score = 0;
            for (let i = 0; i < pattern.length && i < mem.pattern.length; i++) {
                score += 1 - Math.abs(pattern[i] - mem.pattern[i]);
            }
            
            if (score > bestScore) {
                bestScore = score;
                bestMatch = mem;
            }
        });
        
        return bestMatch;
    }
}

// Brain Wave Generator
class BrainWaveGenerator {
    constructor() {
        this.waves = {
            delta: { frequency: 2, amplitude: 1, phase: 0 },  // Deep sleep
            theta: { frequency: 6, amplitude: 0.8, phase: 0 }, // Meditation
            alpha: { frequency: 10, amplitude: 0.6, phase: 0 }, // Relaxed
            beta: { frequency: 20, amplitude: 0.4, phase: 0 },  // Active
            gamma: { frequency: 40, amplitude: 0.2, phase: 0 }  // Peak focus
        };
        this.currentState = 'alpha';
        this.canvas = null;
        this.ctx = null;
        this.init();
    }
    
    init() {
        this.canvas = document.getElementById('brainWave');
        if (this.canvas) {
            this.ctx = this.canvas.getContext('2d');
            this.canvas.width = 200;
            this.canvas.height = 100;
            this.animate();
        }
    }
    
    animate() {
        if (!this.ctx) return;
        
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw composite wave
        this.ctx.beginPath();
        this.ctx.strokeStyle = '#00ffff';
        this.ctx.lineWidth = 2;
        
        for (let x = 0; x < this.canvas.width; x++) {
            let y = this.canvas.height / 2;
            
            // Add all wave components
            for (let wave in this.waves) {
                const w = this.waves[wave];
                y += Math.sin((x / this.canvas.width) * w.frequency * Math.PI * 2 + w.phase) * 
                     w.amplitude * 20;
                
                // Update phase for animation
                w.phase += 0.001 * w.frequency;
            }
            
            if (x === 0) {
                this.ctx.moveTo(x, y);
            } else {
                this.ctx.lineTo(x, y);
            }
        }
        
        this.ctx.stroke();
        
        requestAnimationFrame(() => this.animate());
    }
    
    setState(state) {
        this.currentState = state;
        
        // Adjust wave amplitudes based on state
        switch(state) {
            case 'sleep':
                this.waves.delta.amplitude = 1;
                this.waves.theta.amplitude = 0.5;
                this.waves.alpha.amplitude = 0.2;
                this.waves.beta.amplitude = 0.1;
                this.waves.gamma.amplitude = 0;
                break;
            case 'meditate':
                this.waves.delta.amplitude = 0.3;
                this.waves.theta.amplitude = 1;
                this.waves.alpha.amplitude = 0.7;
                this.waves.beta.amplitude = 0.2;
                this.waves.gamma.amplitude = 0.1;
                break;
            case 'focus':
                this.waves.delta.amplitude = 0;
                this.waves.theta.amplitude = 0.2;
                this.waves.alpha.amplitude = 0.5;
                this.waves.beta.amplitude = 0.8;
                this.waves.gamma.amplitude = 1;
                break;
            case 'active':
                this.waves.delta.amplitude = 0.1;
                this.waves.theta.amplitude = 0.3;
                this.waves.alpha.amplitude = 0.6;
                this.waves.beta.amplitude = 1;
                this.waves.gamma.amplitude = 0.5;
                break;
        }
    }
}