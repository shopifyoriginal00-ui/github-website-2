// Advanced Voice Recognition & Synthesis System

class VoiceSystem {
    constructor() {
        this.recognition = null;
        this.synthesis = window.speechSynthesis;
        this.voicePattern = [];
        this.voiceCommands = {};
        this.voicePrint = null;
        this.isListening = false;
        this.init();
    }
    
    init() {
        this.setupRecognition();
        this.setupCommands();
        this.loadVoicePrint();
    }
    
    setupRecognition() {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        
        if (SpeechRecognition) {
            this.recognition = new SpeechRecognition();
            this.recognition.continuous = true;
            this.recognition.interimResults = true;
            this.recognition.maxAlternatives = 3;
            
            this.recognition.onstart = () => {
                console.log('Voice recognition started');
                this.isListening = true;
                this.updateUI('listening');
            };
            
            this.recognition.onresult = (event) => {
                const current = event.resultIndex;
                const transcript = event.results[current][0].transcript;
                const confidence = event.results[current][0].confidence;
                
                this.processVoiceInput(transcript, confidence);
                
                if (event.results[current].isFinal) {
                    this.executeCommand(transcript);
                    this.analyzeVoicePattern(transcript, confidence);
                }
            };
            
            this.recognition.onerror = (event) => {
                console.error('Voice recognition error:', event.error);
                this.updateUI('error');
            };
            
            this.recognition.onend = () => {
                this.isListening = false;
                this.updateUI('stopped');
                
                // Auto-restart if needed
                if (this.shouldRestart) {
                    setTimeout(() => this.start(), 1000);
                }
            };
        }
    }
    
    setupCommands() {
        this.voiceCommands = {
            // Navigation commands
            'go to vault': () => this.navigate('#vault'),
            'open vault': () => this.navigate('#vault'),
            'show memories': () => this.navigate('#vault'),
            
            // Mining commands
            'start mining': () => this.startMining(),
            'stop mining': () => this.stopMining(),
            'show coins': () => this.showCoins(),
            
            // Memory commands
            'save memory': () => this.promptMemory(),
            'crystallize': () => document.getElementById('crystallize')?.click(),
            
            // AI commands
            'activate AI': () => this.activateAI(),
            'talk to twin': () => this.navigate('#ai'),
            
            // System commands
            'quantum boost': () => this.quantumBoost(),
            'show stats': () => this.showStats(),
            'help': () => this.showHelp()
        };
    }
    
    start() {
        if (this.recognition && !this.isListening) {
            this.recognition.start();
            this.shouldRestart = true;
            
            // Start voice pattern recording
            this.startPatternRecording();
        }
    }
    
    stop() {
        if (this.recognition && this.isListening) {
            this.shouldRestart = false;
            this.recognition.stop();
        }
    }
    
    processVoiceInput(transcript, confidence) {
        // Real-time voice processing
        const words = transcript.toLowerCase().split(' ');
        
        // Check for wake word
        if (words.includes('mind') && words.includes('maze')) {
            this.speak('Yes, I am listening');
        }
        
        // Update voice transcript display
        const display = document.getElementById('voiceTranscript');
        if (display) {
            display.textContent = transcript;
            display.style.opacity = confidence;
        }
    }
    
    executeCommand(transcript) {
        const command = transcript.toLowerCase().trim();
        
        // Check exact commands
        if (this.voiceCommands[command]) {
            this.voiceCommands[command]();
            this.speak('Command executed');
            return;
        }
        
        // Check partial commands
        for (let cmd in this.voiceCommands) {
            if (command.includes(cmd)) {
                this.voiceCommands[cmd]();
                this.speak('Command executed');
                return;
            }
        }
        
        // If no command found, treat as memory or AI input
        if (command.length > 10) {
            this.saveAsMemory(command);
        }
    }
    
    analyzeVoicePattern(transcript, confidence) {
        // Analyze voice characteristics
        const pattern = {
            text: transcript,
            confidence: confidence,
            timestamp: Date.now(),
            wordCount: transcript.split(' ').length,
            speed: transcript.length / 5, // Approximate speaking speed
            pitch: this.estimatePitch(transcript),
            emotion: this.detectEmotion(transcript)
        };
        
        this.voicePattern.push(pattern);
        
        // Generate voice print after enough samples
        if (this.voicePattern.length >= 10) {
            this.generateVoicePrint();
        }
        
        // Store pattern
        this.storeVoicePattern(pattern);
    }
    
    estimatePitch(text) {
        // Estimate pitch based on text characteristics
        const exclamations = (text.match(/!/g) || []).length;
        const questions = (text.match(/\?/g) || []).length;
        const capitals = (text.match(/[A-Z]/g) || []).length;
        
        return {
            energy: exclamations * 10 + capitals,
            intonation: questions > 0 ? 'rising' : 'neutral'
        };
    }
    
    detectEmotion(text) {
        const emotions = {
            happy: ['happy', 'joy', 'excited', 'great', 'wonderful', 'amazing', 'love'],
            sad: ['sad', 'unhappy', 'depressed', 'lonely', 'miss', 'cry'],
            angry: ['angry', 'mad', 'furious', 'hate', 