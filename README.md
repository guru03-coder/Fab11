# Fab11
**AI-Powered Next-Gen Emergency Response System**

Fab11 reimagines the 911 dispatch experience with an empathetic, human-in-the-loop AI system. By aggregating emergency calls, analyzing caller data in real-time, and detecting emotions, Fab11 empowers dispatchers to make faster, more informed decisions when seconds count.

---

## 🚀 Key Features

-   **Live Emergency Feed**: Real-time aggregation of incoming calls with severity ranking (Critical, High, Moderate).
-   **Emotion Intelligence**: Integrated **Hume AI** detects caller sentiment (Fear, Panic, Calm) to guide operator responses.
-   **Futuristic Dashboard**: A glassmorphic, dark-mode interface optimized for high-stress environments.
-   **Smart Dispatch**: One-click resource deployment for Police, Fire, and Paramedics.
-   **Real-time Transcription**: Live speech-to-text conversion for immediate situational awareness.
-   **Dynamic Mapping**: Interactive dark-mode maps powered by CartoDB and Google Maps Geocoding.

## 🛠 Tech Stack

### Frontend
-   **Framework**: Next.js (React)
-   **Styling**: TailwindCSS + Shadcn UI + Framer Motion
-   **Mapping**: Leaflet + CartoDB Dark Matter
-   **Design**: Glassmorphism & Neon Aesthetics

### Backend
-   **Server**: Python (FastAPI/Uvicorn)
-   **Telephony**: Twilio
-   **AI/ML**: 
    -   **LLM**: Fine-tuned Mistral Model (Emergency Response)
    -   **Emotion**: Hume AI (EVI)
    -   **Voice**: Retell AI
-   **Services**: Google Maps API (Geocoding/Street View)

## Getting Started

### Prerequisites
- Node.js & npm
- Python 3.8+
- Google Cloud API Key (for Geocoding & Maps)

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/your-username/fab11.git
    cd fab11
    ```

2.  **Frontend Setup**
    ```bash
    cd client
    npm install
    # Create .env.local if needed (MapTiler key is optional/removed in recent versions)
    npm run dev
    ```

3.  **Backend Setup**
    ```bash
    cd server
    python -m venv venv
    source venv/bin/activate  # On Windows: venv\Scripts\activate
    pip install -r requirements.txt
    
    # Create .env file with your keys
    # GOOGLE_API_KEY=your_key_here
    
    python -m server.main
    ```

## Future Vision
- Expand the training dataset with more diverse emergency scenarios
- Collaborate with local emergency services for real-world testing and feedback
- Explore future integration with smart city infrastructure




