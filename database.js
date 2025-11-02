// Firebase Configuration - FREE Database Setup
// First add this to your HTML before other scripts:
/*
<script src="https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.0.0/firebase-firestore-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.0.0/firebase-auth-compat.js"></script>
*/

// Initialize Firebase (Get these FREE from firebase.google.com)
const firebaseConfig = {
    apiKey: "AIzaSyD...", // Replace with your config
    authDomain: "mindmaze-unique.firebaseapp.com",
    projectId: "mindmaze-unique",
    storageBucket: "mindmaze-unique.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef"
};

// Initialize Firebase (comment out if not using)
let db, auth;
try {
    if (typeof firebase !== 'undefined') {
        firebase.initializeApp(firebaseConfig);
        db = firebase.firestore();
        auth = firebase.auth();
        
        // Anonymous Authentication
        auth.signInAnonymously().then(() => {
            console.log('Connected to Quantum Cloud');
            loadUserData();
        });
    }
} catch (error) {
    console.log('Using local storage only');
}

// Local Storage Database (Works without Firebase)
class LocalDatabase {
    constructor() {
        this.dbName = 'MindMazeDB';
        this.init();
    }
    
    init() {
        if (!localStorage.getItem(this.dbName)) {
            localStorage.setItem(this.dbName, JSON.stringify({
                users: {},
                memories: [],
                dna: {},
                mining: {
                    coins: 0,
                    rate: 1,
                    total: 0
                }
            }));
        }
    }
    
    getData() {
        return JSON.parse(localStorage.getItem(this.dbName));
    }
    
    setData(data) {
        localStorage.setItem(this.dbName, JSON.stringify(data));
    }
    
    saveMemory(memory) {
        const data = this.getData();
        data.memories.push({
            id: Date.now(),
            text: memory,
            timestamp: new Date().toISOString(),
            encrypted: btoa(memory)
        });
        this.setData(data);
        return data.memories.length - 1;
    }
    
    saveDNA(fingerprint, patterns) {
        const data = this.getData();
        data.dna = {
            fingerprint: fingerprint,
            mousePattern: patterns.mouse || [],
            keyboardPattern: patterns.keyboard || [],
            voiceSignature: patterns.voice || null,
            timestamp: Date.now()
        };
        this.setData(data);
    }
    
    updateMining(coins, rate) {
        const data = this.getData();
        data.mining.coins = coins;
        data.mining.rate = rate;
        data.mining.total += coins;
        data.mining.lastUpdate = Date.now();
        this.setData(data);
    }
    
    getMemories() {
        return this.getData().memories;
    }
    
    getMining() {
        return this.getData().mining;
    }
}

// Initialize Local Database
const localDB = new LocalDatabase();

// Store Digital DNA
async function storeDigitalDNA(fingerprint, patterns) {
    try {
        if (db) {
            // Firebase
            const userId = auth.currentUser?.uid || 'anonymous';
            await db.collection('digitalDNA').doc(userId).set({
                fingerprint: fingerprint,
                patterns: patterns,
                timestamp: firebase.firestore.FieldValue.serverTimestamp(),
                device: {
                    browser: navigator.userAgent,
                    screen: `${screen.width}x${screen.height}`,
                    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
                    language: navigator.language,
                    platform: navigator.platform,
                    cores: navigator.hardwareConcurrency,
                    memory: navigator.deviceMemory || 'unknown'
                }
            });
        } else {
            // Local Storage
            localDB.saveDNA(fingerprint, patterns);
        }
        console.log('Digital DNA stored successfully');
    } catch (error) {
        console.error('Error storing DNA:', error);
        localDB.saveDNA(fingerprint, patterns);
    }
}

// Store Memory
async function storeMemory(memoryText, emotion) {
    try {
        if (db) {
            const userId = auth.currentUser?.uid || 'anonymous';
            const memoryRef = await db.collection('memories').add({
                userId: userId,
                text: memoryText,
                emotion: emotion || 'neutral',
                timestamp: firebase.firestore.FieldValue.serverTimestamp(),
                encrypted: btoa(memoryText)
            });
            return memoryRef.id;
        } else {
            return localDB.saveMemory(memoryText);
        }
    } catch (error) {
        console.error('Error storing memory:', error);
        return localDB.saveMemory(memoryText);
    }
}

// Update Mining Stats
async function updateMiningStats(coins, rate) {
    try {
        if (db) {
            const userId = auth.currentUser?.uid || 'anonymous';
            await db.collection('mining').doc(userId).set({
                coins: coins,
                rate: rate,
                lastUpdate: firebase.firestore.FieldValue.serverTimestamp()
            }, { merge: true });
        } else {
            localDB.updateMining(coins, rate);
        }
    } catch (error) {
        console.error('Error updating mining:', error);
        localDB.updateMining(coins, rate);
    }
}

// Load User Data
async function loadUserData() {
    try {
        if (db) {
            const userId = auth.currentUser?.uid || 'anonymous';
            
            // Load DNA
            const dnaDoc = await db.collection('digitalDNA').doc(userId).get();
            if (dnaDoc.exists) {
                console.log('DNA loaded:', dnaDoc.data());
            }
            
            // Load Memories
            const memoriesSnapshot = await db.collection('memories')
                .where('userId', '==', userId)
                .get();
            
            memoriesSnapshot.forEach(doc => {
                const memory = doc.data();
                recreateMemoryCrystal(memory);
            });
            
            // Load Mining
            const miningDoc = await db.collection('mining').doc(userId).get();
            if (miningDoc.exists) {
                const data = miningDoc.data();
                window.coins = data.coins || 0;
                document.getElementById('coins').textContent = window.coins;
            }
        } else {
            // Load from local storage
            const mining = localDB.getMining();
            window.coins = mining.coins;
            document.getElementById('coins').textContent = window.coins;
            
            const memories = localDB.getMemories();
            memories.forEach(memory => recreateMemoryCrystal(memory));
        }
    } catch (error) {
        console.error('Error loading data:', error);
    }
}

// Recreate Memory Crystal in UI
function recreateMemoryCrystal(memory) {
    const crystalDisplay = document.getElementById('crystalDisplay');
    if (!crystalDisplay) return;
    
    const crystal = document.createElement('div');
    crystal.className = 'crystal';
    crystal.title = memory.text;
    crystal.style.animationDelay = `${Math.random() * 2}s`;
    crystal.onclick = () => alert('Memory: ' + memory.text);
    crystalDisplay.appendChild(crystal);
}