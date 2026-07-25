// =====================================================
// FOR YOU — Love Letter interactions
// =====================================================

// ---- pindah antar "screen" dengan fade + slide ----
function goToScreen(fromId, toId) {
    const from = document.getElementById(fromId);
    const to = document.getElementById(toId);

    from.classList.add('leaving');
    from.classList.remove('active');

    setTimeout(() => {
        from.classList.remove('leaving');
        to.classList.add('active');
        onScreenEnter(toId);
    }, 400);
}

// ---- efek khusus tiap screen dibuka ----
function onScreenEnter(id) {
    if (id === 'letter') revealLetter();
    if (id === 'memory') revealGallery();
}

// ---- 1. OPENING: klik hati -> amplop kebuka -> lanjut ke greeting ----
const envelope = document.getElementById('envelope');
const heart = document.getElementById('heart');
const bgMusic = document.getElementById('bgMusic');

heart.addEventListener('click', () => {
    envelope.classList.add('open');
    heart.style.pointerEvents = 'none';
    setTimeout(() => {
        goToScreen('opening', 'greeting');
    }, 900);
    bgMusic.play();
});

// ---- 2. GREETING -> SURPRISE ----
document.getElementById('btnGreeting').addEventListener('click', () => {
    goToScreen('greeting', 'surprise');
});

// ---- 3. SURPRISE -> LETTER ----
document.getElementById('btnSurprise').addEventListener('click', () => {
    goToScreen('surprise', 'letter');
});

// ---- 4. LETTER: reveal baris satu-satu, lalu tombol muncul ----
let letterRevealed = false;

function revealLetter() {
    if (letterRevealed) return;
    letterRevealed = true;

    const lines = document.querySelectorAll('#letterText p, #letterText h2');
    const btnMemory = document.getElementById('btnMemory');

    lines.forEach((line, i) => {
        setTimeout(() => {
            line.classList.add('show');
        }, i * 550);
    });

    setTimeout(() => {
        btnMemory.classList.add('show');
    }, lines.length * 550 + 300);
}

document.getElementById('btnMemory').addEventListener('click', () => {
    goToScreen('letter', 'memory');
});

// ---- 5. MEMORY: foto muncul stagger, lalu ke ENDING ----
function revealGallery() {
    const gallery = document.querySelector('.gallery');
    setTimeout(() => gallery.classList.add('show'), 150);
}

document.getElementById('btnEnding').addEventListener('click', () => {
    goToScreen('memory', 'ending');
});

// ---- Ambient floating hearts di background ----
const heartsContainer = document.getElementById('floatingHearts');
const heartEmojis = ['🩵', '💙', '🤍', '💫'];

function spawnFloatingHeart() {
    const span = document.createElement('span');
    span.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    span.style.left = Math.random() * 100 + '%';
    span.style.setProperty('--drift', (Math.random() * 80 - 40) + 'px');
    const duration = 6 + Math.random() * 5;
    span.style.animationDuration = duration + 's';
    span.style.fontSize = (0.9 + Math.random() * 0.9) + 'rem';
    heartsContainer.appendChild(span);
    setTimeout(() => span.remove(), duration * 1000);
}

setInterval(spawnFloatingHeart, 900);