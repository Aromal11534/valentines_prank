// Create floating hearts background
function createFloatingHearts() {
    const heartsContainer = document.getElementById('hearts');
    const heartEmojis = ['💕', '💗', '💖', '💓', '❤️', '💝', '💘'];

    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('span');
        heart.className = 'floating-heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (4 + Math.random() * 4) + 's';
        heart.style.animationDelay = Math.random() * 6 + 's';
        heart.style.fontSize = (15 + Math.random() * 20) + 'px';
        heartsContainer.appendChild(heart);
    }
}

// Initialize
createFloatingHearts();

const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const questionContainer = document.getElementById('questionContainer');
const successContainer = document.getElementById('successContainer');

let hoverCount = 0;

// Get random position within container
function getRandomPosition() {
    const containerRect = questionContainer.getBoundingClientRect();
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    const maxX = containerRect.width / 2 - btnWidth;
    const maxY = containerRect.height / 2 - btnHeight;

    const randomX = (Math.random() - 0.5) * 2 * maxX;
    const randomY = (Math.random() - 0.5) * 2 * maxY;

    return { x: randomX, y: randomY };
}

// Move button on top of yes button
function moveToYesButton() {
    noBtn.style.transform = 'translate(0px, 0px)';
    noBtn.style.position = 'absolute';
    noBtn.style.left = '50%';
    noBtn.style.top = '50%';
    noBtn.style.marginLeft = '-' + (noBtn.offsetWidth / 2) + 'px';
    noBtn.style.marginTop = '-' + (noBtn.offsetHeight / 2) + 'px';

    // Position it exactly over the yes button center
    const yesRect = yesBtn.getBoundingClientRect();
    const containerRect = document.querySelector('.buttons-container').getBoundingClientRect();

    const offsetX = (yesRect.left + yesRect.width / 2) - (containerRect.left + containerRect.width / 2);
    const offsetY = (yesRect.top + yesRect.height / 2) - (containerRect.top + containerRect.height / 2);

    noBtn.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
}

// Handle hover on no button - ALWAYS moves
function handleNoButtonHover(e) {
    e.preventDefault();
    hoverCount++;

    // After 4 position changes, move to yes button
    if (hoverCount >= 4) {
        moveToYesButton();
        // Reset counter so next hover escapes again
        setTimeout(() => {
            hoverCount = 0;
        }, 100);
    } else {
        // Random position
        const pos = getRandomPosition();
        noBtn.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
    }
}

// Check if no button is over yes button
function isOverYesButton() {
    const noRect = noBtn.getBoundingClientRect();
    const yesRect = yesBtn.getBoundingClientRect();

    const noCenterX = noRect.left + noRect.width / 2;
    const noCenterY = noRect.top + noRect.height / 2;

    return (
        noCenterX >= yesRect.left &&
        noCenterX <= yesRect.right &&
        noCenterY >= yesRect.top &&
        noCenterY <= yesRect.bottom
    );
}

// No button click handler
noBtn.addEventListener('click', (e) => {
    // If no button is on top of yes button, trigger yes
    if (isOverYesButton()) {
        e.preventDefault();
        e.stopPropagation();
        showSuccess();
    }
});

// No button hover - ALWAYS triggers movement
noBtn.addEventListener('mouseenter', handleNoButtonHover);

// Touch support
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();

    if (isOverYesButton()) {
        showSuccess();
    } else {
        handleNoButtonHover(e);
    }
});

// Yes button click - show success screen
yesBtn.addEventListener('click', showSuccess);

function showSuccess() {
    questionContainer.style.display = 'none';
    successContainer.classList.add('show');

    // Create celebration hearts
    createCelebrationHearts();
}

function createCelebrationHearts() {
    const heartsContainer = document.getElementById('hearts');
    const heartEmojis = ['💕', '💗', '💖', '💓', '❤️', '💝', '💘', '🎉', '✨'];

    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const heart = document.createElement('span');
            heart.className = 'floating-heart';
            heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDuration = (3 + Math.random() * 3) + 's';
            heart.style.fontSize = (20 + Math.random() * 30) + 'px';
            heartsContainer.appendChild(heart);
        }, i * 100);
    }
}
