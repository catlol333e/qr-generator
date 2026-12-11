const input = document.getElementById('qr-input');
const generateBtn = document.getElementById('generate-btn');
const qrResult = document.getElementById('qr-result');
const qrcodeDiv = document.getElementById('qrcode');
const downloadBtn = document.getElementById('download-btn');
const langSelect = document.getElementById('lang');

// переводы
const translations = {
    ru: {
        title: 'Генератор QR-кодов',
        subtitle: 'Введите текст или ссылку, чтобы получить QR-код.',
        placeholder: 'https://example.com или любой текст...',
        generate: 'Сгенерировать',
        download: 'Скачать PNG',
        emptyInput: 'Введите текст или ссылку'
    },
    en: {
        title: 'QR Code Generator',
        subtitle: 'Enter text or a link to generate a QR code.',
        placeholder: 'https://example.com or any text...',
        generate: 'Generate',
        download: 'Download PNG',
        emptyInput: 'Please enter text or a link'
    },
    es: {
        title: 'Generador de códigos QR',
        subtitle: 'Introduce texto o un enlace para generar un código QR.',
        placeholder: 'https://example.com o cualquier texto...',
        generate: 'Generar',
        download: 'Descargar PNG',
        emptyInput: 'Por favor, introduce texto o un enlace'
    }
};

let currentLang = localStorage.getItem('lang') || 'ru';

function t(key) {
    return translations[currentLang][key] || key;
}

function applyLang() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (el.tagName === 'TITLE') {
            document.title = t(key);
        } else {
            el.textContent = t(key);
        }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    langSelect.value = currentLang;
}

langSelect.addEventListener('change', () => {
    currentLang = langSelect.value;
    localStorage.setItem('lang', currentLang);
    applyLang();
});

let qrCodeInstance = null;

function generateQR() {
    const text = input.value.trim();
    if (!text) {
        alert(t('emptyInput'));
        return;
    }

    qrcodeDiv.innerHTML = '';
    qrResult.classList.remove('hidden');

    qrCodeInstance = new QRCode(qrcodeDiv, {
        text: text,
        width: 256,
        height: 256,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });
}

function downloadQR() {
    const canvas = qrcodeDiv.querySelector('canvas');
    if (!canvas) return;

    const link = document.createElement('a');
    link.download = 'qrcode.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
}

generateBtn.addEventListener('click', generateQR);
downloadBtn.addEventListener('click', downloadQR);

input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') generateQR();
});

// старт
applyLang();
