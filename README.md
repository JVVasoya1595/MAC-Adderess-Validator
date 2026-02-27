# MAC Address Validator (MERN Stack)

A premium, full-stack educational tool for validating and analyzing MAC (Media Access Control) addresses. Built with the MERN stack (MongoDB, Express, React, Node.js) and featuring a modern Glassmorphism UI.

## 🚀 Key Features

### 1. Robust Validation
- **MAC Address Format**: Validates standard formats (XX:XX:XX:XX:XX:XX, XX-XX-XX-XX-XX-XX, XXXXXXXXXXXX).
- **Checksum Verification**: Performs industry-standard MAC address validation checks.
- **OUI Lookup**: Retrieves manufacturer information from the Organization Unique Identifier database.
- **Backend Security**: Uses Node.js for reliable, standards-compliant validation.

### 2. Visual & Educational Analysis
- **Interactive Breakdown**: Splits MAC addresses into octets and validates each one individually (Green/Red indicators).
- **Device Insights**: Automatically detects and displays:
    - **Manufacturer Name** (via OUI lookup)
    - **Address Type** (Universal/Local, Unicast/Multicast)
- **Format Conversion**: One-click conversion between different MAC address formats.
- **Step-by-Step Logic**: Shows the exact checklist of rules the MAC address passed or failed.

### 3. User Experience (UX)
- **History System**: Saves validation history to MongoDB. Click any history item to instantly reload and re-analyze it.
- **Visual Feedback**: Toast notifications, loading spinners, and auto-scrolling for a smooth feel.
- **Data Visualization**: A Pie Chart showing the ratio of Valid vs. Invalid checks.
- **Dark Mode UI**: Professional "Glassmorphism" aesthetic with responsive design.

## 🛠️ Tech Stack
- **Frontend**: React.js, Vite, Tailwind CSS (via custom styles), Chart.js
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **Tools**: Axios, React Hot Toast

## 📦 Installation & Setup

### Prerequisites
- Node.js installed
- MongoDB installed and running locally on port 27017

### 1. Start the Backend
```sh
cd backend
npm install
npm run dev
```
*Server runs on: http://localhost:5000*

### 2. Start the Frontend
Open a new terminal:
```sh
cd frontend
npm install
npm run dev
```
*App runs on: http://localhost:5173* (or 5174 if port is busy)

### 3. Quick Start (Windows)
You can run both backend and frontend with a single script:
```powershell
.\run_project.ps1
```

## 🧪 Testing Guide

| Input | Expected Result | Analysis Shown |
|-------|----------------|----------------|
| `00:1A:2B:3C:4D:5E` | **Valid MAC** | Colon format, Manufacturer info |
| `00-1A-2B-3C-4D-5E` | **Valid MAC** | Dash format, Manufacturer info |
| `001A2B3C4D5E` | **Valid MAC** | No separator format, Manufacturer info |
| `FF:FF:FF:FF:FF:FF` | **Valid MAC** | Broadcast address, Unicast/Multicast info |
| `00:1A:2B:3C:4D` | **Invalid** | "Format Check" fails (only 5 octets) |
| `00:1A:2B:3C:4D:GG` | **Invalid** | "Hex Check" fails (G is not valid hex) |

## 🎓 Project Goal
To provide computer network students with a tool that not only validates MAC addresses but explains **WHY**—turning validation into a learning experience about network interfaces and device identification.
