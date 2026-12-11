* { box-sizing: border-box; margin: 0; padding: 0; }

body {
    font-family: system-ui, -apple-system, sans-serif;
    /* красивый мягкий градиент */
    background: linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%);
    color: #222;
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 24px;
    position: relative;
    overflow: hidden;
}

/* декоративные размытые круги на фоне для глубины */
body::before,
body::after {
    content: '';
    position: absolute;
    border-radius: 50%;
    filter: blur(80px);
    z-index: 0;
    opacity: 0.6;
}

body::before {
    width: 400px;
    height: 400px;
    background: #ff9a9e;
    top: -100px;
    left: -100px;
}

body::after {
    width: 500px;
    height: 500px;
    background: #a18cd1;
    bottom: -150px;
    right: -100px;
}

/* анимация появления */
.animate-in {
    opacity: 0;
    transform: translateY(20px) scale(0.98);
    animation: slideUpFade 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    position: relative;
    z-index: 1; /* чтобы карточка была поверх кругов */
}

@keyframes slideUpFade {
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

/* основная карточка (стеклянная) */
main {
    /* полупрозрачный белый фон */
    background: rgba(255, 255, 255, 0.85);
    /* размытие заднего фона (эффект матового стекла) */
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    padding: 40px;
    border-radius: 24px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.6);
    border: 1px solid rgba(255, 255, 255, 0.5);
    width: 100%;
    max-width: 500px;
    text-align: center;
}

.topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 8px;
}

h1 { font-size: 1.5rem; letter-spacing: -0.5px; }

#lang {
padding: 6px 10px;
border-radius: 8px;
border: 1px solid rgba(0,0,0,0.1);
background: rgba(255,255,255,0.7);
font-size: 0.9rem;
cursor: pointer;
outline: none;
transition: background 0.2s;
}

#lang:hover {
background: rgba(255,255,255,0.9);
}

p { color: #555; margin-bottom: 24px; font-size: 0.95rem; }

.input-group {
    display: flex;
    gap: 8px;
    margin-bottom: 24px;
}

input {
    flex: 1;
    padding: 14px;
    border: 1px solid rgba(0,0,0,0.1);
    border-radius: 12px;
    font-size: 1rem;
    background: rgba(255,255,255,0.8);
    transition: all 0.2s;
}

input:focus {
    outline: none;
    border-color: #8ec5fc;
    background: #fff;
    box-shadow: 0 0 0 3px rgba(142, 197, 252, 0.3);
}

button {
    padding: 14px 24px;
    background: #222;
    color: #fff;
    border: none;
    border-radius: 12px;
    cursor: pointer;
    font-size: 1rem;
    font-weight: 500;
    transition: all 0.2s;
}

button:hover {
    background: #444;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

#qr-result {
display: flex;
flex-direction: column;
align-items: center;
gap: 16px;
margin-top: 24px;
padding-top: 24px;
border-top: 1px solid rgba(0,0,0,0.05);
}

#qrcode {
padding: 16px;
background: #fff;
border-radius: 16px;
box-shadow: 0 4px 12px rgba(0,0,0,0.05);
}

.hidden { display: none; }

#download-btn {
background: #007bff;
width: 100%;
}
#download-btn:hover { background: #0056b3; }
