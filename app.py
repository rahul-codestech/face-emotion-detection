from flask import Flask, render_template, Response, jsonify
import cv2
import numpy as np
import base64
import json
from deepface import DeepFace
import threading
import time

app = Flask(__name__)

# Global state
current_emotions = {}
lock = threading.Lock()

EMOTION_EMOJIS = {
    "happy": "😄",
    "sad": "😢",
    "angry": "😠",
    "fear": "😨",
    "surprise": "😲",
    "disgust": "🤢",
    "neutral": "😐"
}

EMOTION_COLORS = {
    "happy": "#FFD700",
    "sad": "#4A90D9",
    "angry": "#FF4444",
    "fear": "#9B59B6",
    "surprise": "#FF8C00",
    "disgust": "#2ECC71",
    "neutral": "#95A5A6"
}

def analyze_frame(frame):
    """Analyze a frame and return emotion data."""
    try:
        result = DeepFace.analyze(
            frame,
            actions=["emotion"],
            enforce_detection=False,
            silent=True
        )
        if isinstance(result, list):
            result = result[0]
        return result.get("emotion", {}), result.get("dominant_emotion", "neutral")
    except Exception as e:
        return {}, "neutral"

def generate_frames():
    """Generate frames from webcam with emotion overlay."""
    cap = cv2.VideoCapture(0)
    cap.set(cv2.CAP_PROP_FRAME_WIDTH, 640)
    cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 480)

    frame_count = 0

    while True:
        success, frame = cap.read()
        if not success:
            break

        frame_count += 1

        # Analyze every 15 frames to reduce CPU load
        if frame_count % 15 == 0:
            emotions, dominant = analyze_frame(frame)
            with lock:
                current_emotions["emotions"] = emotions
                current_emotions["dominant"] = dominant

        # Draw overlay on frame
        with lock:
            dominant = current_emotions.get("dominant", "neutral")
            emotions = current_emotions.get("emotions", {})

        # Face detection for bounding box
        face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
        gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
        faces = face_cascade.detectMultiScale(gray, 1.1, 4)

        for (x, y, w, h) in faces:
            # Draw rectangle
            cv2.rectangle(frame, (x, y), (x + w, y + h), (0, 255, 136), 2)
            # Draw label
            label = f"{dominant.upper()}"
            cv2.putText(frame, label, (x, y - 10),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 255, 136), 2)

        # Encode frame
        ret, buffer = cv2.imencode('.jpg', frame, [cv2.IMWRITE_JPEG_QUALITY, 80])
        frame_bytes = buffer.tobytes()

        yield (b'--frame\r\n'
               b'Content-Type: image/jpeg\r\n\r\n' + frame_bytes + b'\r\n')

    cap.release()


@app.route('/')
def index():
    return render_template('index.html',
                           emotion_emojis=json.dumps(EMOTION_EMOJIS),
                           emotion_colors=json.dumps(EMOTION_COLORS))


@app.route('/video_feed')
def video_feed():
    return Response(generate_frames(),
                    mimetype='multipart/x-mixed-replace; boundary=frame')


@app.route('/emotions')
def get_emotions():
    with lock:
        emotions = current_emotions.get("emotions", {})
        dominant = current_emotions.get("dominant", "neutral")

    return jsonify({
        "emotions": emotions,
        "dominant": dominant,
        "emoji": EMOTION_EMOJIS.get(dominant, "😐"),
        "color": EMOTION_COLORS.get(dominant, "#95A5A6")
    })


@app.route('/analyze_image', methods=['POST'])
def analyze_image():
    """Analyze a base64 uploaded image."""
    from flask import request
    data = request.json
    img_data = data.get("image", "")

    # Decode base64
    img_data = img_data.split(",")[1] if "," in img_data else img_data
    img_bytes = base64.b64decode(img_data)
    nparr = np.frombuffer(img_bytes, np.uint8)
    frame = cv2.imdecode(nparr, cv2.IMREAD_COLOR)

    emotions, dominant = analyze_frame(frame)

    return jsonify({
        "emotions": emotions,
        "dominant": dominant,
        "emoji": EMOTION_EMOJIS.get(dominant, "😐"),
        "color": EMOTION_COLORS.get(dominant, "#95A5A6")
    })


if __name__ == '__main__':
    app.run(debug=True, port=5000)
