# Particle Galaxy · React · Three.js · GSAP

![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-r158-000000?style=for-the-badge&logo=threedotjs&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-3.12-88CE02?style=for-the-badge&logo=greensock&logoColor=white)
![WebGL](https://img.shields.io/badge/WebGL-via_Three.js-000000?style=for-the-badge&logo=threedotjs)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)

## ✨ Overview

An interactive 3D particle galaxy built with React Three Fiber, featuring smooth GSAP animations, mouse-reactive camera movement, and real-time controls. A mesmerizing visual experience with minimal UI.

## 🎥 Demo

🔗 **Live Demo:** [View on Netlify](https://react-threejs-gsap-particle-galaxy.netlify.app)

## 🚀 Features

- 🌀 **10,000+ Animated Particles** — Realistic galaxy spiral formation
- 🖱️ **Mouse Tracking** — Interactive camera follows cursor
- 🎨 **Dynamic Colors** — Gradient from core to edge
- ⚙️ **Real-time Controls** — Adjust parameters with Leva GUI
- 📱 **Responsive Design** — Works on all devices
- ⚡ **Optimized Performance** — GPU-accelerated shaders

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI Framework |
| Three.js | 3D Graphics Engine |
| React Three Fiber | React renderer for Three.js |
| @react-three/drei | Useful helpers |
| GSAP | Smooth animations |
| Leva | Debug controls GUI |
| Tailwind CSS | Styling |
| Vite | Build tool |

## 📦 Installation

```bash
git clone https://github.com/smart-developer1791/react-threejs-gsap-particle-galaxy
cd react-threejs-gsap-particle-galaxy
npm install
```

## 🏃 Running Locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 🏗️ Build for Production

```bash
npm run build
```

## 📁 Project Structure

```text
react-threejs-gsap-particle-galaxy/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Galaxy.jsx
│   │   ├── Scene.jsx
│   │   └── Overlay.jsx
│   │   └── Loader.jsx
│   ├── hooks/
│   │   └── useGalaxyAnimation.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html 
├── netlify.toml
├── tailwind.config.js
├── vite.config.js
├── package.json
└── README.md
```

## ⚙️ Controls

| Control | Description |
|---------|-------------|
| **Particle Count** | Number of particles (1k-50k) |
| **Size** | Particle size |
| **Radius** | Galaxy radius |
| **Branches** | Spiral arm count |
| **Spin** | Twist amount |
| **Randomness** | Particle spread |
| **Inner Color** | Core color |
| **Outer Color** | Edge color |
