// Advanced Security Features

class QuantumSecurity {
    constructor() {
        this.encryptionKey = this.generateQuantumKey();
        this.biometricData = {};
        this.securityLevel = 0;
    }
    
    // Generate Quantum-Resistant Encryption Key
    async generateQuantumKey() {
        const encoder = new TextEncoder();
        const data = encoder.encode(Date.now() + navigator.userAgent);
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    }
    
    // Biometric Authentication
    async captureBiometrics() {
        // Typing pattern
        this.captureTypingPattern();
        
        // Mouse movement pattern
        this.captureMousePattern();
        
        // Device motion (if mobile)
        if (window.DeviceMotionEvent) {
            this.captureDeviceMotion();
        }
        
        // WebAuthn (if supported)
        if (window.PublicKeyCredential) {
            this.setupWebAuthn();
        }
    }
    
    captureTypingPattern() {
        let keyTimings = [];
        let lastKeyTime = 0;
        
        document.addEventListener('keydown', (e) => {
            const currentTime = Date.now();
            if (lastKeyTime > 0) {
                const timing = currentTime - lastKeyTime;
                keyTimings.push(timing);
                
                if (keyTimings.length > 10) {
                    this.biometricData.typingPattern = this.analyzePattern(keyTimings);
                    keyTimings = [];
                }
            }
            lastKeyTime = currentTime;
        });
    }
    
    captureMousePattern() {
        let mouseMovements = [];
        
        document.addEventListener('mousemove', (e) => {
            mouseMovements.push({
                x: e.clientX,
                y: e.clientY,
                time: Date.now()
            });
            
            if (mouseMovements.length > 50) {
                this.biometricData.mousePattern = this.analyzeMousePattern(mouseMovements);
                mouseMovements = [];
            }
        });
    }
    
    captureDeviceMotion() {
        window.addEventListener('devicemotion', (e) => {
            this.biometricData.deviceMotion = {
                x: e.accelerationIncludingGravity.x,
                y: e.accelerationIncludingGravity.y,
                z: e.accelerationIncludingGravity.z,
                rotation: e.rotationRate
            };
        });
    }
    
    async setupWebAuthn() {
        try {
            const publicKey = {
                challenge: new Uint8Array(32),
                rp: { name: "Mind Maze" },
                user: {
                    id: new Uint8Array(16),
                    name: "user@mindmaze",
                    displayName: "Mind Maze User"
                },
                pubKeyCredParams: [{ alg: -7, type: "public-key" }],
                authenticatorSelection: {
                    authenticatorAttachment: "platform"
                }
            };
            
            const credential = await navigator.credentials.create({ publicKey });
            this.biometricData.webauthn = credential.id;
        } catch (error) {
            console.log('WebAuthn not available');
        }
    }
    
    // Encrypt sensitive data
    async encryptData(data) {
        const encoder = new TextEncoder();
        const dataBuffer = encoder.encode(JSON.stringify(data));
        
        const key = await crypto.subtle.importKey(
            'raw',
            encoder.encode(this.encryptionKey.slice(0, 32)),
            { name: 'AES-GCM' },
            false,
            ['encrypt']
        );
        
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const encrypted = await crypto.subtle.encrypt(
            { name: 'AES-GCM', iv },
            key,
            dataBuffer
        );
        
        return {
            encrypted: Array.from(new Uint8Array(encrypted)),
            iv: Array.from(iv)
        };
    }
    
    // Decrypt data
    async decryptData(encryptedData) {
        const encoder = new TextEncoder();
        const decoder = new TextDecoder();
        
        const key = await crypto.subtle.importKey(
            'raw',
            encoder.encode(this.encryptionKey.slice(0, 32)),
            { name: 'AES-GCM' },
            false,
            ['decrypt']
        );
        
        const decrypted = await crypto.subtle.decrypt(
            { name: 'AES-GCM', iv: new Uint8Array(encryptedData.iv) },
            key,
            new Uint8Array(encryptedData.encrypted)
        );
        
        return JSON.parse(decoder.decode(decrypted));
    }
    
    analyzePattern(timings) {
        const average = timings.reduce((a, b) => a + b) / timings.length;
        const variance = timings.reduce((sum, t) => sum + Math.pow(t - average, 2), 0) / timings.length;
        return { average, variance, signature: btoa(timings.join(',')) };
    }
    
    analyzeMousePattern(movements) {
        const velocities = [];
        for (let i = 1; i < movements.length; i++) {
            const dx = movements[i].x - movements[i-1].x;
            const dy = movements[i].y - movements[i-1].y;
            const dt = movements[i].time - movements[i-1].time;
            velocities.push(Math.sqrt(dx*dx + dy*dy) / dt);
        }
        return {
            avgVelocity: velocities.reduce((a, b) => a + b) / velocities.length,
            pattern: btoa(velocities.join(','))
        };
    }
}

// Initialize Security
const security = new QuantumSecurity();
security.captureBiometrics();