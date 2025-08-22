// ===== BUY ripple-ефект при кліку (щоб було приємно натискати) =====
const buyBtn = document.getElementById('buyBtn');
if (buyBtn) {
  buyBtn.addEventListener('click', (e) => {
    // Якщо посилання-демо (#buy) — не переходимо нікуди
    if (buyBtn.getAttribute('href') === '#buy') e.preventDefault();

    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    buyBtn.appendChild(ripple);

    const rect = buyBtn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (e.clientX - rect.left - size/2) + 'px';
    ripple.style.top  = (e.clientY - rect.top  - size/2) + 'px';

    ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
  });

  // Стилі ripple додамо через JS, щоб не засмічувати CSS
  const rippleStyle = document.createElement('style');
  rippleStyle.innerHTML = `
    .btn-buy { position: relative; overflow: hidden; }
    .btn-buy .ripple {
      position: absolute;
      border-radius: 50%;
      transform: scale(0);
      background: rgba(255, 255, 255, 0.65);
      animation: ripple 600ms ease-out;
      pointer-events: none;
    }
    @keyframes ripple { to { transform: scale(3); opacity: 0; } }
  `;
  document.head.appendChild(rippleStyle);
}

// ===== Копіювання контракт-адреси =====
const copyBtnEl = document.getElementById('copyBtn');
const contractFieldEl = document.getElementById('contractField');

function copyContract() {
  const text = contractFieldEl?.value || '';
  if (!text) return;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => copiedUI(), fallbackCopy);
  } else {
    fallbackCopy();
  }

  function fallbackCopy() {
    contractFieldEl.select();
    document.execCommand('copy');
    copiedUI();
  }

  function copiedUI() {
    const old = copyBtnEl.textContent;
    copyBtnEl.textContent = 'Copied!';
    copyBtnEl.disabled = true;
    setTimeout(() => { copyBtnEl.textContent = old; copyBtnEl.disabled = false; }, 1400);
  }
}

if (copyBtnEl && contractFieldEl) {
  copyBtnEl.addEventListener('click', copyContract);
}

