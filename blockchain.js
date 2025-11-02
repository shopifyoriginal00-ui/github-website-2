// Blockchain-based Memory Storage (Local Implementation)

class MemoryBlockchain {
    constructor() {
        this.chain = [];
        this.pendingMemories = [];
        this.miningReward = 100;
        this.difficulty = 2;
        this.init();
    }
    
    init() {
        // Create genesis block
        this.createGenesisBlock();
        
        // Load existing chain from localStorage
        const saved = localStorage.getItem('memoryChain');
        if (saved) {
            try {
                this.chain = JSON.parse(saved);
            } catch (e) {
                console.log('Creating new blockchain');
            }
        }
    }
    
    createGenesisBlock() {
        const genesisBlock = {
            index: 0,
            timestamp: Date.now(),
            memories: [{
                text: "Genesis Memory - The beginning of digital consciousness",
                emotion: "neutral",
                author: "System"
            }],
            previousHash: "0",
            hash: this.calculateHash(0, Date.now(), [], "0"),
            nonce: 0
        };
        
        this.chain.push(genesisBlock);
    }
    
    getLatestBlock() {
        return this.chain[this.chain.length - 1];
    }
    
    calculateHash(index, timestamp, memories, previousHash, nonce = 0) {
        const data = index + timestamp + JSON.stringify(memories) + previousHash + nonce;
        
        // Simple hash function (replace with crypto.subtle.digest for production)
        let hash = 0;
        for (let i = 0; i < data.length; i++) {
            const char = data.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        
        return Math.abs(hash).toString(16);
    }
    
    addMemory(memory) {
        // Add memory to pending transactions
        this.pendingMemories.push({
            text: memory.text,
            emotion: memory.emotion || 'neutral',
            timestamp: Date.now(),
            author: memory.author || 'User',
            encrypted: btoa(memory.text)
        });
        
        // Auto-mine when enough memories accumulated
        if (this.pendingMemories.length >= 3) {
            this.minePendingMemories('User');
        }
    }
    
    minePendingMemories(miningRewardAddress) {
        const block = {
            index: this.chain.length,
            timestamp: Date.now(),
            memories: this.pendingMemories,
            previousHash: this.getLatestBlock().hash
        };
        
        // Proof of Work
        block.nonce = 0;
        block.hash = this.calculateHash(
            block.index,
            block.timestamp,
            block.memories,
            block.previousHash,
            block.nonce
        );
        
        while (!block.hash.startsWith('0'.repeat(this.difficulty))) {
            block.nonce++;
            block.hash = this.calculateHash(
                block.index,
                block.timestamp,
                block.memories,
                block.previousHash,
                block.nonce
            );
        }
        
        console.log('Block mined:', block.hash);
        
        // Add block to chain
        this.chain.push(block);
        
        // Clear pending memories
        this.pendingMemories = [];
        
        // Save to localStorage
        this.saveChain();
        
        // Reward miner
        if (window.coins !== undefined) {
            window.coins += this.miningReward;
            document.getElementById('coins').textContent = window.coins;
        }
        
        return block;
    }
    
    validateChain() {
        for (let i = 1; i < this.chain.length; i++) {
            const currentBlock = this.chain[i];
            const previousBlock = this.chain[i - 1];
            
            // Validate current block hash
            const calculatedHash = this.calculateHash(
                currentBlock.index,
                currentBlock.timestamp,
                currentBlock.memories,
                currentBlock.previousHash,
                currentBlock.nonce
            );
            
            if (currentBlock.hash !== calculatedHash) {
                return false;
            }
            
            // Validate link to previous block
            if (currentBlock.previousHash !== previousBlock.hash) {
                return false;
            }
        }
        
        return true;
    }
    
    getAllMemories() {
        const memories = [];
        
        this.chain.forEach(block => {
            if (block.memories) {
                block.memories.forEach(memory => {
                    memories.push({
                        ...memory,
                        blockIndex: block.index,
                        blockHash: block.hash
                    });
                });
            }
        });
        
        return memories;
    }
    
    saveChain() {
        localStorage.setItem('memoryChain', JSON.stringify(this.chain));
    }
    
    exportChain() {
        const data = {
            chain: this.chain,
            timestamp: Date.now(),
            signature: this.generateSignature()
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `memory-blockchain-${Date.now()}.json`;
        a.click();
    }
    
    generateSignature() {
        // Generate unique signature for the chain
        const lastBlock = this.getLatestBlock();
        return btoa(lastBlock.hash + Date.now());
    }
    
    visualizeChain(container) {
        if (!container) return;
        
        container.innerHTML = '';
        
        this.chain.forEach((block, index) => {
            const blockElement = document.createElement('div');
            blockElement.className = 'blockchain-block';
            blockElement.innerHTML = `
                <h4>Block #${block.index}</h4>
                <p>Hash: ${block.hash.substring(0, 10)}...</p>
                <p>Memories: ${block.memories ? block.memories.length : 0}</p>
                <p>Nonce: ${block.nonce}</p>
            `;
            
            if (index > 0) {
                const link = document.createElement('div');
                link.className = 'blockchain-link';
                container.appendChild(link);
            }
            
            container.appendChild(blockElement);
        });
    }
}

// Initialize Blockchain
const memoryBlockchain = new MemoryBlockchain();