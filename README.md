# 🎭 EmoSense — Real-Time Face Emotion Detection

![Python](https://img.shields.io/badge/Python-3.10+-blue?style=flat-square&logo=python)
![Flask](https://img.shields.io/badge/Flask-3.0-black?style=flat-square&logo=flask)
![DeepFace](https://img.shields.io/badge/DeepFace-0.0.91-green?style=flat-square)
![OpenCV](https://img.shields.io/badge/OpenCV-4.9-red?style=flat-square&logo=opencv)

A real-time face emotion detection web app built with **DeepFace**, **OpenCV**, and **Flask**.  
Detects 7 emotions live from your webcam or from an uploaded image.

---

## 🚀 Features

- 🎥 **Live webcam** emotion detection with bounding boxes
- 📸 **Upload an image** for static analysis
- 📊 **Emotion breakdown bars** (happy, sad, angry, fear, surprise, disgust, neutral)
- 📋 **Real-time detection log** with timestamps
- 🖥️ Sleek dark-theme UI with animated overlays

---

## 🧠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Emotion AI | DeepFace (FER2013 model) |
| Face Detection | OpenCV Haar Cascade |
| Backend | Flask (Python) |
| Frontend | HTML, CSS, Vanilla JS |

---

## 📦 Installation

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/face-emotion-detection.git
cd face-emotion-detection
```

### 2. Create virtual environment
```bash
python -m venv venv
source venv/bin/activate        # Linux/Mac
venv\Scripts\activate           # Windows
```

### 3. Install dependencies
```bash
pip install -r requirements.txt
```

> ⚠️ First run will download DeepFace model weights (~100MB). This is automatic.

### 4. Run the app
```bash
python app.py
```

Open your browser at **http://localhost:5000**

---

## 🎮 Usage

| Action | How |
|--------|-----|
| Live detection | App starts webcam automatically |
| Upload image | Click `↑ UPLOAD IMAGE` or drag & drop |
| Back to webcam | Press `Esc` |

---

## 📁 Project Structure

```
face-emotion-detection/
│
├── app.py                  # Flask backend
├── requirements.txt        # Python dependencies
├── templates/
│   └── index.html          # Main UI
└── static/
    ├── css/
    │   └── style.css       # Styling
    └── js/
        └── main.js         # Frontend logic
```

---

## 🧪 How It Works

1. Flask captures frames from the webcam using **OpenCV**
2. Every 15 frames, **DeepFace** analyzes the face for 7 emotions
3. Results are served via `/emotions` JSON endpoint
4. Frontend polls every 500ms and updates the UI live

---

## 📸 Screenshots

> Add screenshots after running the app!

---

## 🌐 Deploy (Optional)

You can deploy this to **Render** or **Railway** for free:

- Add a `Procfile`: `web: python app.py`
- Set `PORT` environment variable
- Note: Webcam won't work on cloud — use image upload mode

---

## 👨‍💻 Author

Made by **[Your Name]** — AIML Student  
GitHub: [@YOUR_USERNAME](https://github.com/YOUR_USERNAME)

---

## 📄 License

MIT License — free to use and modify.
