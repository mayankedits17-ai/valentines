// Get elements
const introScreen = document.getElementById('introScreen');
const container = document.querySelector('.container');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const successModal = document.getElementById('successModal');
const rejectionModal = document.getElementById('rejectionModal');
const rejectionMsg = document.getElementById('rejectionMsg');
const counter = document.getElementById('counter');

// State variables
let noButtonClickCount = 0;
const maxAttempts = 6;

// Quirky rejection messages
const rejectionMessages = [
    "Hmm, are you sure? 🤔",
    "Give it another thought! 💭",
    "I won't give up that easily! 😏",
    "Come on, you know you want to! 😉",
    "Last chance before things get silly! 👀",
    "Okay, final warning! 😤",
    "You made me do this... 🤐"
];

// Event listeners
yesBtn.addEventListener('click', handleYes);
noBtn.addEventListener('click', handleNo);

function handleYes() {
    // Hide the page content
    document.querySelector('.container').style.display = 'none';
    
    // Show success modal
    successModal.classList.remove('hidden');
    
    // Create confetti
    createConfetti();
    
    // Play celebration (optional sound effect - you can add this)
    playSound('tada');
}

function handleNo() {
    noButtonClickCount++;
    
    // Show rejection message
    showRejectionMessage();
    
    // Update button sizes
    updateButtonSizes();
    
    // Update counter
    updateCounter();
    
    // Add shake animation to no button
    noBtn.style.animation = 'none';
    setTimeout(() => {
        noBtn.style.animation = 'shake 0.5s';
    }, 10);
    
    // If max attempts reached, convert no button to yes button
    if (noButtonClickCount >= maxAttempts) {
        convertNoToYes();
    }
}

function updateButtonSizes() {
    // Calculate size multiplier based on clicks
    const yesScale = 1 + (noButtonClickCount * 0.15); // Yes grows
    const noScale = Math.max(0.5, 1 - (noButtonClickCount * 0.12)); // No shrinks but doesn't go too small
    
    yesBtn.style.transform = `scale(${yesScale})`;
    noBtn.style.transform = `scale(${noScale})`;
    
    // Make yes button more prominent
    yesBtn.style.padding = `${12 + noButtonClickCount * 3}px ${30 + noButtonClickCount * 5}px`;
}

function updateCounter() {
    if (noButtonClickCount < maxAttempts) {
        counter.textContent = `Attempts left: ${maxAttempts - noButtonClickCount}`;
    } else {
        counter.textContent = 'Game over! All buttons are now YES! 😄';
    }
}

function showRejectionMessage() {
    rejectionMsg.textContent = rejectionMessages[Math.min(noButtonClickCount - 1, rejectionMessages.length - 1)];
    rejectionModal.classList.remove('hidden');
    
    // Hide after 2 seconds
    setTimeout(() => {
        rejectionModal.classList.add('hidden');
    }, 2000);
}

function convertNoToYes() {
    // Change no button to yes button
    noBtn.textContent = 'Yes! 💕';
    noBtn.classList.remove('btn-no');
    noBtn.classList.add('btn-yes');
    
    // Update the click handler
    noBtn.removeEventListener('click', handleNo);
    noBtn.addEventListener('click', handleYes);
    
    // Add a special message
    counter.textContent = 'Both buttons are now YES! You can\'t escape! 😂💕';
    counter.style.color = '#f5576c';
    counter.style.fontWeight = 'bold';
}

function createConfetti() {
    const confettiContainer = document.getElementById('confetti');
    const colors = ['#f5576c', '#667eea', '#764ba2', '#f093fb', '#FFD700', '#FF69B4'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.width = Math.random() * 10 + 5 + 'px';
        confetti.style.height = confetti.style.width;
        confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        confettiContainer.appendChild(confetti);
    }
}

function playSound(type) {
    // This uses the Web Audio API to create simple sounds
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    if (type === 'tada') {
        // Play a cheerful sound
        const now = audioContext.currentTime;
        const notes = [784, 784, 784, 523]; // Frequencies
        
        notes.forEach((freq, index) => {
            const osc = audioContext.createOscillator();
            const gain = audioContext.createGain();
            
            osc.connect(gain);
            gain.connect(audioContext.destination);
            
            osc.frequency.value = freq;
            osc.type = 'sine';
            
            gain.gain.setValueAtTime(0.3, now + index * 0.1);
            gain.gain.exponentialRampToValueAtTime(0.01, now + index * 0.1 + 0.1);
            
            osc.start(now + index * 0.1);
            osc.stop(now + index * 0.1 + 0.1);
        });
    }
}

// Add shake animation via CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0) scale(${1 - (noButtonClickCount * 0.12)}); }
        25% { transform: translateX(-5px) scale(${1 - (noButtonClickCount * 0.12)}); }
        75% { transform: translateX(5px) scale(${1 - (noButtonClickCount * 0.12)}); }
    }
`;
document.head.appendChild(style);

// Initialize intro animation
function initializeIntro() {
    // Show intro for 3.5 seconds then fade to main content
    setTimeout(() => {
        introScreen.classList.add('fade-out');
        container.classList.remove('hidden');
        container.classList.add('show');
    }, 3500);
}

// Initialize counter display
updateCounter();

// Start the intro animation
initializeIntro();

// Add keyboard support (Enter for yes, Escape for no)
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') yesBtn.click();
    if (e.key === 'Escape') noBtn.click();
});
