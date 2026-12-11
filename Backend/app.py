from fastapi import FastAPI, UploadFile, File
import tensorflow as tf
import numpy as np
from PIL import Image
import io
import uuid
import os
from pathlib import Path
import uvicorn
app = FastAPI()

from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------------
# Load your trained model
# -----------------------------
MODEL_PATH = Path(__file__).resolve().parent / "coconut_leaf_model_balanced.keras"

print("Loading model...")
model = tf.keras.models.load_model(MODEL_PATH)
print("Model loaded successfully!")

IMG_SIZE = (300, 300)
class_names = ["Healthy", "Whitefly", "Yellowing"]

# In-memory storage for results
task_results = {}

# -----------------------------
# Helper function
# -----------------------------
def preprocess_image(image_bytes):
    img = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    img = np.array(img)

    img = tf.image.resize(img, IMG_SIZE)
    img = tf.keras.applications.efficientnet.preprocess_input(img)
    img = tf.expand_dims(img, axis=0)

    return img

# -----------------------------
# ENDPOINT 1: Upload Image
# -----------------------------
@app.post("/api/detect")
async def detect_leaf(file: UploadFile = File(...)):

    image_bytes = await file.read()
    img = preprocess_image(image_bytes)

    pred = model.predict(img)
    pred_index = int(np.argmax(pred))
    confidence = float(np.max(pred) * 100)
    predicted_class = class_names[pred_index]

    # Generate unique task ID
    task_id = str(uuid.uuid4())

    # Store result temporarily
    task_results[task_id] = {
        "class": predicted_class,
        "confidence": round(confidence, 2)
    }

    return {
        "task_id": task_id,
        "message": "Image received. Use /api/result/{task_id} to get result."
    }

# -----------------------------
# ENDPOINT 2: Get Result
# -----------------------------
@app.get("/api/result/{task_id}")
def get_result(task_id: str):

    if task_id not in task_results:
        return {"error": "Invalid task_id or expired"}

    result = task_results[task_id]
    leaf_type = result["class"]

    # Your explanations (same logic as Colab)
    if leaf_type == "Healthy":
        advice = {
            "english": "Leaf is healthy. Maintain irrigation and organic manure.",
            "tamil": "இலை ஆரோக்கியமாக உள்ளது. முறையான பாசனம் மற்றும் இயற்கை உரம் பயன்படுத்தவும்."
        }

    elif leaf_type == "Whitefly":
        advice = {
            "english": "Use neem oil spray and sticky traps.",
            "tamil": "வேப்பெண்ணெய் தெளிக்கவும் மற்றும் மஞ்சள் ஒட்டும் வலைகளை பயன்படுத்தவும்."
        }

    else:  # Yellowing
        advice = {
            "english": "Check soil nutrients and improve drainage.",
            "tamil": "மண் சோதனை செய்து நீர்வழிச்செலுத்தலை மேம்படுத்தவும்."
        }

    return {
        "leaf_type": leaf_type,
        "confidence": result["confidence"],
        "advice": advice
    }

FRONTEND_DIST = Path(__file__).resolve().parent.parent / "leafguard-ai" / "dist"
if FRONTEND_DIST.is_dir():
    from fastapi.staticfiles import StaticFiles

    app.mount("/", StaticFiles(directory=FRONTEND_DIST, html=True), name="frontend")

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=int(os.environ.get("PORT", "8000")))