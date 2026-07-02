// 100 Love Messages
const loveMessages = [
    "You make my heart skip a beat every single time I see you 💙",
    "Your smile lights up my entire world 🌟",
    "I love the way you laugh without caring what anyone thinks 😊",
    "You're my favorite reason to smile 💕",
    "Every moment with you feels like a beautiful dream 🌙",
    "You inspire me to be a better person every day 💪",
    "Your kindness is truly one of a kind 🧠",
    "I'm so grateful for your presence in my life 🙏",
    "You make ordinary moments feel extraordinary ✨",
    "I love how you care so deeply for others 💚",
    "Your strength amazes me every single day 🌟",
    "You have the biggest heart I've ever known 💖",
    "I love how you never give up, no matter how hard things get 💪",
    "You're my safe place, my comfort, my home 🏠",
    "I'm so proud of everything you've accomplished 🎉",
    "Your creativity and imagination inspire me 🎨",
    "I love the way you see the beauty in everything 🌸",
    "You make me want to be the best version of myself 👑",
    "Your authenticity is one of the things I love most about you ✨",
    "I love how you make everyone around you feel special 💬",
    "You're braver than you believe, stronger than you seem 💪",
    "I love your wild, free spirit 🦉",
    "You bring out the best in me 🌟",
    "I'm constantly amazed by your courage 🤺",
    "You have a heart of gold ✨",
    "I love how you always know exactly what to say 🎯",
    "Your hugs make everything better 🤗",
    "I love how thoughtful and considerate you are 💝",
    "You're my favorite adventure 🗺️",
    "I love the sparkle in your eyes when you're happy 💫",
    "You make me believe in magic 🪄",
    "I love how loyal and devoted you are 🤝",
    "You're my person, my forever 💞",
    "I love watching you grow and evolve 🌱",
    "You inspire me to dream bigger 🌌",
    "I love how you handle challenges with grace 👑",
    "You're the reason I believe in true love 💕",
    "I love your infectious energy and positivity ☀️",
    "You make my heart feel so full 💓",
    "I love how you light up every room you enter 💡",
    "You're an absolute blessing in my life 🙏",
    "I love how you see the good in everyone 🕊️",
    "You're my greatest adventure 🌍",
    "I love every little thing about you 🎪",
    "You make life feel like an adventure 🎢",
    "I love how you celebrate my wins like they're your own 🎊",
    "You're my favorite chapter in this beautiful story 📖",
    "I love your strength and resilience 🏔️",
    "You make me feel understood like no one else can 💭",
    "I love how you dream fearlessly 🌬️",
    "You're the missing piece I didn't know I needed 🧩",
    "I love your beautiful, ambitious heart 🎯",
    "You make me so incredibly happy 😄",
    "I love how you're always there for me 🤰",
    "You're my favorite person to exist with 👥",
    "I love your incredible sense of humor 😂",
    "You bring out my best self 🌟",
    "I love how you make everything feel possible 🚀",
    "You're my rock, my anchor, my stability 🪨",
    "I love your passionate soul 🔥",
    "You make every day feel like a celebration 🎉",
    "I love how you love so fiercely 💗",
    "You're my greatest treasure 💎",
    "I love your infectious enthusiasm 🌟",
    "You make me believe I can do anything 💪",
    "I love how you're always growing 🍃",
    "You're my favorite reason to wake up 🌅",
    "I love your beautiful mind 🧠",
    "You make ordinary days feel special ✨",
    "I love how deeply you feel 💖",
    "You're my sunshine on cloudy days ☀️",
    "I love your strength and vulnerability combined 🤝",
    "You make me feel like I'm home 🏡",
    "I love how you inspire greatness in others 👑",
    "You're my favorite chapter, my favorite story 📚",
    "I love your boundless optimism 🌈",
    "You make me want to be braver 🤺",
    "I love how you impact everyone you meet 🌍",
    "You're my greatest blessing 🙏",
    "I love your wise, beautiful soul 🔮",
    "You make life feel worth living 🎭",
    "I love how you stand up for what you believe in 💪",
    "You're my favorite dream come true 💭",
    "I love your compassionate heart 💚",
    "You make me feel so loved and cherished 💕",
    "I love how you bring light to darkness 💡",
    "You're my person forever and always 👰",
    "I love your courage to be yourself 🦉",
    "You make my life so much better 🌟",
    "I love how you love me unconditionally 💞",
    "You're the best thing that ever happened to me 🎁",
    "I love you more than words could ever express 💙",
    "Happy 18th birthday to my most favorite person in the entire world 🎂",
    "Thank you for being you, for making me happy every single day 🙏",
    "I can't wait for all the amazing memories we'll create together 🌟",
    "You deserve all the happiness in the world and so much more 👑"
];

// 18 Gifts Array
const gifts = [
    "🎁 Gift 1",
    "🎀 Gift 2",
    "💝 Gift 3",
    "🎊 Gift 4",
    "✨ Gift 5",
    "💎 Gift 6",
    "🌹 Gift 7",
    "🎉 Gift 8",
    "💐 Gift 9",
    "🎈 Gift 10",
    "💍 Gift 11",
    "🌺 Gift 12",
    "🎀 Gift 13",
    "💋 Gift 14",
    "🌸 Gift 15",
    "👑 Gift 16",
    "🌟 Gift 17",
    "💖 Gift 18"
];

let currentSlide = 1;
let currentMessageIndex = 0;
let giftMessages = {};

// Initialize gifts grid
function initGifts() {
    const giftsGrid = document.getElementById('giftsGrid');
    giftsGrid.innerHTML = '';
    
    gifts.forEach((gift, index) => {
        const giftBox = document.createElement('div');
        giftBox.className = 'gift-box';
        giftBox.innerHTML = '🎁';
        giftBox.onclick = () => openGiftModal(index);
        giftsGrid.appendChild(giftBox);
    });
}

// Open gift modal
function openGiftModal(index) {
    const modal = document.getElementById('giftModal');
    const giftTitle = document.getElementById('giftTitle');
    const giftMessage = document.getElementById('giftMessage');
    
    giftTitle.textContent = `${gifts[index]}`;
    giftMessage.value = giftMessages[index] || '';
    
    // Store current gift index
    modal.dataset.giftIndex = index;
    
    modal.classList.add('show');
}

// Close modal
function closeModal() {
    const modal = document.getElementById('giftModal');
    modal.classList.remove('show');
}

// Save gift message
function saveGiftMessage() {
    const modal = document.getElementById('giftModal');
    const giftIndex = modal.dataset.giftIndex;
    const message = document.getElementById('giftMessage').value;
    
    giftMessages[giftIndex] = message;
    closeModal();
}

// Go to slide
function goToSlide(slideNumber) {
    // Hide current slide
    const currentSlideEl = document.getElementById(`slide${currentSlide}`);
    if (currentSlideEl) {
        currentSlideEl.classList.remove('active');
    }
    
    // Show new slide
    const newSlideEl = document.getElementById(`slide${slideNumber}`);
    if (newSlideEl) {
        newSlideEl.classList.add('active');
    }
    
    currentSlide = slideNumber;
    
    // Special actions for specific slides
    if (slideNumber === 2) {
        createConfetti();
    }
    
    if (slideNumber === 3) {
        initGifts();
    }
    
    if (slideNumber === 5) {
        displayMessage(0);
    }
}

// Create confetti effect
function createConfetti() {
    const confettiContainer = document.getElementById('confetti');
    confettiContainer.innerHTML = '';
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = ['#f093fb', '#f5576c', '#667eea', '#764ba2', '#FFD700'][Math.floor(Math.random() * 5)];
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        confettiContainer.appendChild(confetti);
    }
}

// Display love message
function displayMessage(index) {
    const messageDisplay = document.getElementById('messageDisplay');
    const currentMessage = document.getElementById('currentMessage');
    
    messageDisplay.textContent = loveMessages[index];
    currentMessage.textContent = index + 1;
    
    currentMessageIndex = index;
}

// Next message
function nextMessage() {
    let nextIndex = currentMessageIndex + 1;
    if (nextIndex >= loveMessages.length) {
        nextIndex = 0;
    }
    displayMessage(nextIndex);
}

// Previous message
function previousMessage() {
    let prevIndex = currentMessageIndex - 1;
    if (prevIndex < 0) {
        prevIndex = loveMessages.length - 1;
    }
    displayMessage(prevIndex);
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('giftModal');
    if (event.target == modal) {
        modal.classList.remove('show');
    }
}

// Initialize on page load
window.addEventListener('load', () => {
    // Show first slide
    const firstSlide = document.getElementById('slide1');
    if (firstSlide) {
        firstSlide.classList.add('active');
    }
    
    // Set total messages count
    document.getElementById('totalMessages').textContent = loveMessages.length;
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (currentSlide === 5) {
        if (e.key === 'ArrowRight') {
            nextMessage();
        } else if (e.key === 'ArrowLeft') {
            previousMessage();
        }
    }
});