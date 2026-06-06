# 🎭 EmoSense — Real-Time Face Emotion Detection

<div align="center">

![Python](https://img.shields.io/badge/Python-3.10-blue?style=for-the-badge&logo=python)
![Flask](https://img.shields.io/badge/Flask-3.0-black?style=for-the-badge&logo=flask)
![DeepFace](https://img.shields.io/badge/DeepFace-AI-green?style=for-the-badge)
![OpenCV](https://img.shields.io/badge/OpenCV-4.9-red?style=for-the-badge&logo=opencv)
![HuggingFace](https://img.shields.io/badge/🤗-Live%20Demo-yellow?style=for-the-badge)

**A real-time face emotion detection web app that detects 7 emotions using AI**

[🚀 Live Demo](https://huggingface.co/spaces/rahul2719/face-emotion-detection) · [📂 GitHub](https://github.com/rahul-codestech/face-emotion-detection) · [👤 LinkedIn](https://linkedin.com/in/rahulbangwal)

</div>

---

## 📸 Demo

> Upload any face image and get instant emotion analysis!

| Emotion | Emoji | Description |
|---------|-------|-------------|
| Happy | 😄 | Joyful expression |
| Sad | 😢 | Sorrowful expression |
| Angry | 😠 | Angry expression |
| Fear | 😨 | Fearful expression |
| Surprise | 😲 | Surprised expression |
| Disgust | 🤢 | Disgusted expression |
| Neutral | 😐 | Neutral expression |

---

## ✨ Features

- 🎥 **Live Webcam Detection** — Real-time emotion detection with bounding boxes
- 📸 **Image Upload** — Upload any face image for instant analysis
- 📊 **Emotion Breakdown** — See percentage scores for all 7 emotions
- 📋 **Detection Log** — Real-time log with timestamps
- 🌐 **Live Demo** — Deployed on Hugging Face Spaces
- 🖥️ **Sleek Dark UI** — Animated scan-line overlay with real-time bars

---

## 🧠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Emotion AI | DeepFace |
| Face Detection | OpenCV Haar Cascade |
| Backend | Flask (Python) |
| Frontend | HTML, CSS, Vanilla JS |
| Live Demo | Hugging Face Spaces + Gradio |

---

## 📁 Project Structure

```
face-emotion-detection/
│
├── app.py                  ← Flask backend (webcam + image upload)
├── requirements.txt        ← Python dependencies
├── README.md               ← You are here!
├── .gitignore
│
├── templates/
│   └── index.html          ← Main UI
│
└── static/
    ├── css/
    │   └── style.css       ← Dark theme styling
    └── js/
        └── main.js         ← Real-time emotion polling
```

---

## 🚀 Run Locally

### 1. Clone the repo
```bash
git clone https://github.com/rahul-codestech/face-emotion-detection.git
cd face-emotion-detection
```

### 2. Create virtual environment
```bash
python -m venv venv
venv\Scripts\activate        # Windows
source venv/bin/activate     # Mac/Linux
```

### 3. Install dependencies
```bash
pip install -r requirements.txt
```

### 4. Run the app
```bash
python app.py
```

Open browser at **http://localhost:5000** 🎉

> ⚠️ First run downloads DeepFace model weights (~100MB) automatically.

---

## 🌐 Live Demo

Try it instantly — no setup needed!

👉 **[https://huggingface.co/spaces/rahul2719/face-emotion-detection](https://huggingface.co/spaces/rahul2719/face-emotion-detection)**

---

## 🎮 How to Use

| Action | How |
|--------|-----|
| Live webcam detection | App starts automatically |
| Upload image | Click `↑ UPLOAD IMAGE` or drag & drop |
| Back to webcam | Press `Esc` |

---

## 🔧 How It Works

```
Image Input
    ↓
OpenCV Face Detection (Haar Cascade)
    ↓
DeepFace Emotion Analysis
    ↓
7 Emotion Scores (Happy, Sad, Angry, Fear, Surprise, Disgust, Neutral)
    ↓
Real-time UI Update
```

---

## 👨‍💻 Author

**Rahul Bangwal**
- 🎓 B.Tech CSE (AI & ML) — Maharishi Dayanand University
- 💼 [LinkedIn](https://linkedin.com/in/rahulbangwal)
- 🐙 [GitHub](https://github.com/rahul-codestech)
- 📧 radherahul0727@gmail.com

---

## 📄 License

MIT License — free to use and modify.

---

<div align="center">
⭐ <b>If you found this useful, please star the repo!</b> ⭐
</div>
