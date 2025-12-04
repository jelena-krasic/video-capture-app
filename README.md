# Video Capture App

A React application that captures photos from your camera with a countdown timer. Built with React, Vite, and the WebRTC getUserMedia API.

## Features

-  Camera access with permission handling
-  5-second countdown timer
-  Automatic photo capture
-  Modern, responsive UI
-  Mobile-friendly

## Demo
<iframe src="https://drive.google.com/file/d/1gObLQMwGE1VSp0H6TgsdHd2YxnnG-nZY/preview" width="640" height="480" allow="autoplay"></iframe>

## Prerequisites

- Node.js (version 20.19+ or 22.12+)
- npm or yarn
- A device with a camera
- Modern browser (Chrome, Safari, Firefox, Edge)

## Installation

1. Clone or download the project
2. Navigate to the project directory:
   ```bash
   cd video-capture-app
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

## Running the Application

### 🖥️ Desktop (Local Development)

Start the development server:

```bash
npm run dev
```

The app will open at: **http://localhost:5173/**

### 📱 Mobile Testing (Same WiFi Network)

To test on mobile devices, you need to run the server with HTTPS and network access.

#### Step 1: Start the server with network access

```bash
npm run dev -- --host
```

#### Step 2: Find your network URL

Look for the "Network" URLs in the terminal output:
```
➜  Local:   https://localhost:5173/
➜  Network: https://192.168.x.x:5173/
```

#### Step 3: Access on your mobile device

1. Connect your phone to the **same WiFi network** as your computer
2. Open your phone's browser (Safari on iOS, Chrome on Android)
3. Navigate to the Network URL (e.g., `https://192.168.x.x:5173/`)
4. **Accept the SSL certificate warning** (it's a self-signed certificate for development)
5. Allow camera permissions when prompted
6. Test the app!

### 🔒 HTTPS Configuration

The app requires HTTPS for camera access on mobile devices. HTTPS is already configured in `vite.config.js` using `@vitejs/plugin-basic-ssl`.

**Note:** You'll see a browser warning about an untrusted certificate. This is normal for local development. Click "Advanced" → "Proceed to site" (or equivalent in your browser).

## Project Structure

```
video-capture-app/
├── src/
│   ├── components/
│   │   ├── captured-image/      # Displays captured photo
│   │   ├── instructions/         # Instructions and start button
│   │   └── video-preview/        # Live video feed and countdown
│   ├── hooks/
│   │   └── useCamera.js          # Custom hook for camera logic
│   ├── App.jsx                   # Main app component
│   └── main.jsx                  # App entry point
└── vite.config.js               # Vite configuration
```

## How It Works

1. Click the **"Start"** button to request camera access
2. Allow camera permissions in your browser
3. The camera feed appears with a **5-second countdown**
4. A photo is automatically captured when the countdown reaches 0
5. The captured photo is displayed below
6. Click **"Start again"** to take another photo

## Browser Compatibility

- ✅ Chrome/Edge (v90+)
- ✅ Firefox (v85+)
- ✅ Safari (v14+)
- ✅ Mobile Safari (iOS 14.3+)
- ✅ Chrome Mobile (Android)


This project was created as a technical assessment.
