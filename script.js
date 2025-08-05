// DOM elements
const catButton = document.getElementById('catButton');
const clickCount = document.getElementById('clickCount');
const warningMessage = document.getElementById('warningMessage');
const resetButton = document.getElementById('resetButton');

// Game state
let clicks = 0;
let lastClickTime = 0;
const doubleClickThreshold = 300; // ms between clicks to trigger double click

// Cat states with corresponding emojis and messages
const catStates = [
    { emoji: '😸', message: "I wouldn't click that if I were you..." },
    { emoji: '😾', message: "Hey! I said don't click!" },
    { emoji: '😡', message: "Now you've made me angry!" },
    { emoji: '💀', message: "Game Over - You didn't listen!" }
];

// Handle cat button clicks
catButton.addEventListener('click', (e) => {
    const currentTime = new Date().getTime();
    
    // Check for double click (easter egg)
    if (currentTime - lastClickTime < doubleClickThreshold) {
        activateRainbowMode();
        return;
    }
    lastClickTime = currentTime;

    // Update click counter
    clicks++;
    clickCount.textContent = clicks;

    // Update cat state
    const stateIndex = Math.min(Math.floor(clicks / 3), catStates.length - 1);
    catButton.textContent = catStates[stateIndex].emoji;
    warningMessage.textContent = catStates[stateIndex].message;

    // Add shake animation
    catButton.classList.add('shake');
    setTimeout(() => catButton.classList.remove('shake'), 500);
});

// Rainbow mode easter egg
function activateRainbowMode() {
    catButton.classList.add('rainbow');
    catButton.textContent = '🌈';
    warningMessage.textContent = "You found the rainbow cat!";
    
    // Remove rainbow effect after 3 seconds
    setTimeout(() => {
        catButton.classList.remove('rainbow');
        const stateIndex = Math.min(Math.floor(clicks / 3), catStates.length - 1);
        catButton.textContent = catStates[stateIndex].emoji;
        warningMessage.textContent = catStates[stateIndex].message;
    }, 3000);
}

// Reset game state
resetButton.addEventListener('click', () => {
    clicks = 0;
    clickCount.textContent = clicks;
    catButton.textContent = catStates[0].emoji;
    warningMessage.textContent = catStates[0].message;
    catButton.classList.remove('rainbow', 'shake');
});