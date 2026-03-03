// Confetti animation utility

const colors = ['#FF6B35', '#4ECDC4', '#7BC950', '#FFD93D', '#9B5DE5', '#FF85A1', '#5B9BD5'];

export function showConfetti(count = 50) {
  const container = document.getElementById('confetti-container');
  if (!container) return;

  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + '%';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = Math.random() * 0.5 + 's';
    piece.style.animationDuration = (2 + Math.random() * 2) + 's';
    piece.style.setProperty('--drift', (Math.random() * 100 - 50) + 'px');

    // Random shapes
    if (Math.random() > 0.5) {
      piece.style.borderRadius = '50%';
    }
    if (Math.random() > 0.7) {
      piece.style.width = '8px';
      piece.style.height = '16px';
    }

    container.appendChild(piece);

    // Clean up after animation
    setTimeout(() => {
      piece.remove();
    }, 4000);
  }
}

export function showStarBurst(x, y) {
  const container = document.getElementById('confetti-container');
  if (!container) return;

  for (let i = 0; i < 8; i++) {
    const star = document.createElement('div');
    star.textContent = '\u2B50';
    star.style.position = 'absolute';
    star.style.left = x + 'px';
    star.style.top = y + 'px';
    star.style.fontSize = '1.5rem';
    star.style.pointerEvents = 'none';
    star.style.zIndex = '2001';

    const angle = (i / 8) * Math.PI * 2;
    const distance = 60 + Math.random() * 40;
    const endX = x + Math.cos(angle) * distance;
    const endY = y + Math.sin(angle) * distance;

    star.animate([
      { left: x + 'px', top: y + 'px', opacity: 1, transform: 'scale(0)' },
      { left: endX + 'px', top: endY + 'px', opacity: 0, transform: 'scale(1.5)' },
    ], {
      duration: 600,
      easing: 'ease-out',
      fill: 'forwards',
    });

    container.appendChild(star);

    setTimeout(() => star.remove(), 700);
  }
}
