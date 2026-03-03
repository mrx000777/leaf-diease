# 🥔 Potato Leaf Disease Prediction System

A Deep Learning powered web application that detects potato leaf diseases using a Convolutional Neural Network (CNN) model built with TensorFlow and deployed using FastAPI + React.

---

## 🚀 Live Prediction Workflow

1. User uploads a potato leaf image
2. React frontend sends image to FastAPI backend
3. Backend preprocesses image and loads trained CNN model
4. Model predicts disease class
5. Prediction + confidence score returned to UI

---

## 🧠 Model Details

- Architecture: Custom CNN
- Framework: TensorFlow / Keras
- Input Size: 256x256 RGB
- Output Classes:
  - Potato___Early_blight
  - Potato___Late_blight
  - Potato___healthy
- Activation: Softmax
- Loss: SparseCategoricalCrossentropy
- Optimizer: Adam

---

## 🏗️ Tech Stack

### 🔹 Backend
- FastAPI
- TensorFlow
- NumPy
- Pillow
- Uvicorn

### 🔹 Frontend
- React
- Material UI
- Axios

---


