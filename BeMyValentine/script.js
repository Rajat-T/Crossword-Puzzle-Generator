document.addEventListener('DOMContentLoaded', () => {
    const noBtn = document.getElementById('noBtn');
    const yesBtn = document.getElementById('yesBtn');
    const celebration = document.getElementById('celebration');
    const container = document.querySelector('.container');

    const moveButton = () => {
        // Calculate safe bounds
        const x = Math.max(0, Math.random() * (window.innerWidth - noBtn.offsetWidth - 20));
        const y = Math.max(0, Math.random() * (window.innerHeight - noBtn.offsetHeight - 20));

        noBtn.style.position = 'fixed';
        noBtn.style.left = `${x}px`;
        noBtn.style.top = `${y}px`;
        noBtn.style.zIndex = '9999'; // Ensure it stays on top
        noBtn.style.transition = 'left 0.3s ease, top 0.3s ease'; // Smooth movement

        // Add a funny rotation
        const randomRotation = Math.floor(Math.random() * 40) - 20;
        noBtn.style.transform = `rotate(${randomRotation}deg)`;
    };

    // Events to trigger movement
    noBtn.addEventListener('mouseover', moveButton);
    noBtn.addEventListener('touchstart', (e) => {
        e.preventDefault(); // Prevent click on touch devices
        moveButton();
    });
    noBtn.addEventListener('click', (e) => {
        e.preventDefault();
        moveButton();
    });

    // Yes button celebration
    yesBtn.addEventListener('click', () => {
        celebration.style.display = 'flex';
        createConfetti();
    });

    // Simple confetti effect
    function createConfetti() {
        const colors = ['#ff4d6d', '#ff8fa3', '#fff0f3', '#ffccd5'];
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = -10 + 'px';
            confetti.style.borderRadius = '50%';
            confetti.style.zIndex = '99';
            document.body.appendChild(confetti);

            const animation = confetti.animate([
                { transform: `translate(0, 0) rotate(0deg)`, opacity: 1 },
                { transform: `translate(${Math.random() * 100 - 50}px, 100vh) rotate(720deg)`, opacity: 0 }
            ], {
                duration: Math.random() * 2000 + 1500,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                fill: 'forwards'
            });

            animation.onfinish = () => confetti.remove();
        }
    }
});
