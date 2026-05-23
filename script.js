function handleYes() {
    const response = document.getElementById('response');
    response.textContent = "Yay! 🎉 Welcome to my friend circle! 💕";
    
    // Create sparkles
    createSparkles(50);
    
    // Disable buttons
    document.querySelectorAll('.btn').forEach(btn => btn.disabled = true);
}

function handleNo() {
    const noBtn = document.querySelector('.no-btn');
    const yesBtn = document.querySelector('.yes-btn');
    
    // Make "No" button harder to click
    noBtn.style.position = 'absolute';
    noBtn.style.left = Math.random() * 80 + '%';
    noBtn.style.top = Math.random() * 80 + '%';
}

function createSparkles(count) {
    for (let i = 0; i < count; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.width = Math.random() * 10 + 5 + 'px';
        sparkle.style.height = sparkle.style.width;
        sparkle.style.background = ['#ff6b9d', '#667eea', '#764ba2', '#ffd700'][Math.floor(Math.random() * 4)];
        sparkle.style.borderRadius = '50%';
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => sparkle.remove(), 1000);
    }
}

// Add background animation with floating elements
window.addEventListener('mousemove', (e) => {
    const container = document.querySelector('.content');
    const x = (e.clientX / window.innerWidth) * 10;
    const y = (e.clientY / window.innerHeight) * 10;
    container.style.transform = `perspective(1000px) rotateX(${y}deg) rotateY(${x}deg)`;
});

window.addEventListener('mouseleave', () => {
    const container = document.querySelector('.content');
    container.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
});