// EmoSense — Face Emotion Detection Frontend
// Polls /emotions endpoint and updates UI

const dominantEmoji = document.getElementById('dominantEmoji');
const dominantName = document.getElementById('dominantName');
const dominantConfidence = document.getElementById('dominantConfidence');
const dominantCard = document.getElementById('dominantCard');
const barsContainer = document.getElementById('barsContainer');
const historyLog = document.getElementById('historyLog');
const fileInput = document.getElementById('fileInput');
const videoFeed = document.getElementById('videoFeed');

let lastDominant = null;
let isUploadMode = false;

// Emotion display order
const EMOTION_ORDER = ['happy', 'neutral', 'sad', 'angry', 'fear', 'surprise', 'disgust'];

// Initialize bars
function initBars() {
    barsContainer.innerHTML = '';
    EMOTION_ORDER.forEach(emotion => {
        const color = EMOTION_COLORS[emotion] || '#666';
        const emoji = EMOTION_EMOJIS[emotion] || '😐';
        barsContainer.innerHTML += `
            <div class="bar-row" id="row-${emotion}">
                <div class="bar-label">
                    <span>${emoji}</span>
                    <span>${emotion}</span>
                </div>
                <div class="bar-track">
                    <div class="bar-fill" id="bar-${emotion}" style="width:0%; background:${color}"></div>
                </div>
                <div class="bar-value" id="val-${emotion}">0%</div>
            </div>
        `;
    });
}

// Update bars with new emotion data
function updateBars(emotions) {
    EMOTION_ORDER.forEach(emotion => {
        const val = emotions[emotion] || 0;
        const pct = Math.round(val);
        const bar = document.getElementById(`bar-${emotion}`);
        const valEl = document.getElementById(`val-${emotion}`);
        if (bar) bar.style.width = `${pct}%`;
        if (valEl) valEl.textContent = `${pct}%`;
    });
}

// Update dominant emotion display
function updateDominant(dominant, emoji, color, confidence) {
    dominantEmoji.textContent = emoji;
    dominantName.textContent = dominant.toUpperCase();
    dominantName.style.color = color;
    dominantCard.style.borderLeft = `3px solid ${color}`;

    if (confidence !== undefined) {
        dominantConfidence.textContent = `Confidence: ${Math.round(confidence)}%`;
    } else {
        dominantConfidence.textContent = 'Real-time detection';
    }
}

// Add to history log
function addLog(dominant, emoji, color) {
    const now = new Date();
    const time = now.toLocaleTimeString('en-US', { hour12: false });

    const entry = document.createElement('div');
    entry.className = 'log-entry';
    entry.innerHTML = `
        <span class="log-time">[${time}]</span>
        <span style="color:${color}">${emoji}</span>
        <span class="log-emotion">${dominant.toUpperCase()} detected</span>
    `;

    historyLog.insertBefore(entry, historyLog.firstChild);

    // Keep last 20 entries
    while (historyLog.children.length > 20) {
        historyLog.removeChild(historyLog.lastChild);
    }
}

// Poll emotions from server
async function pollEmotions() {
    if (isUploadMode) return;

    try {
        const res = await fetch('/emotions');
        const data = await res.json();

        updateBars(data.emotions);
        updateDominant(data.dominant, data.emoji, data.color, data.emotions[data.dominant]);

        // Log if emotion changed
        if (data.dominant !== lastDominant && Object.keys(data.emotions).length > 0) {
            addLog(data.dominant, data.emoji, data.color);
            lastDominant = data.dominant;
        }
    } catch (err) {
        console.error('Poll error:', err);
    }
}

// Handle image upload
fileInput.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    isUploadMode = true;

    // Show image in camera frame
    const reader = new FileReader();
    reader.onload = async (ev) => {
        const base64 = ev.target.result;

        // Replace video feed with uploaded image
        videoFeed.src = base64;
        videoFeed.style.objectFit = 'contain';

        try {
            const res = await fetch('/analyze_image', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ image: base64 })
            });
            const data = await res.json();

            updateBars(data.emotions);
            updateDominant(data.dominant, data.emoji, data.color, data.emotions[data.dominant]);
            addLog(data.dominant, data.emoji, data.color);

        } catch (err) {
            console.error('Upload analysis error:', err);
        }
    };
    reader.readAsDataURL(file);
});

// Drag and drop support
const uploadZone = document.getElementById('uploadZone');

uploadZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadZone.style.borderColor = 'var(--accent)';
});

uploadZone.addEventListener('dragleave', () => {
    uploadZone.style.borderColor = '';
});

uploadZone.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadZone.style.borderColor = '';
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
        const dt = new DataTransfer();
        dt.items.add(file);
        fileInput.files = dt.files;
        fileInput.dispatchEvent(new Event('change'));
    }
});

// Reset to live feed button (if user wants to go back)
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isUploadMode) {
        isUploadMode = false;
        videoFeed.src = '/video_feed';
        videoFeed.style.objectFit = 'cover';
    }
});

// Init
initBars();
setInterval(pollEmotions, 500); // Poll every 500ms
