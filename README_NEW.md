# Network Analyzer Pro (MERN Stack) 🛡️

A **premium, enterprise-level network monitoring and analysis tool** built with the MERN stack. Features real-time device scanning, intrusion detection, live monitoring dashboard, and comprehensive reporting. Originally a MAC address validator, now evolved into a complete network security solution.

## ⚡ Major Features

### 1. Real-Time Network Device Scanner
- **Automatic IP Range Scanning** (192.168.1.1 – 192.168.1.255)
- **ARP Table Analysis** (Windows: `arp -a` command)
- **Ping-based Device Discovery**
- **Get in Real-Time:**
  - IP Addresses
  - MAC Addresses
  - Vendor Names (OUI Lookup)
  - Device Status (Active/Inactive)
- **Auto-Scan Every 30 Seconds** with background scheduler

### 2. Live Device Monitoring Dashboard
- **Real-Time Device Updates** via WebSockets (Socket.io)
- **Device Connection Timeline:**
  - Connection Time
  - Disconnection Time
  - Total Active Devices
- **Live Statistics:**
  - Total Devices
  - Active Device Count
  - Unresolved Alerts
- **Instant Notifications** for device changes

### 3. Network Intrusion Detection System (IDS)
- **Unknown Device Detection:**
  - Marks suspicious devices automatically
  - Creates alerts with severity levels
- **Trusted Device Management:**
  - Add devices to trusted list
  - Whitelist known devices
- **Alert System with Severity Levels:**
  - 🔴 Critical - Immediate threat
  - 🟠 High - Potential threat
  - 🟡 Medium - Suspicious behavior
  - 🟢 Low - Generic alert
- **Smart Anomaly Detection**

### 4. Device History & Analytics
- **Complete Device Lifecycle Tracking:**
  - First Seen Timestamp
  - Last Seen Timestamp
  - Connection Count
  - Status History
- **Activity Timeline View**
- **Historical Data Storage** (MongoDB)
- **Connection Duration Tracking**

### 5. Admin Authentication System 🔐
- **User Roles:**
  - **Admin** - Full system access
  - **Network Manager** - Device management
  - **Viewer** - Read-only access
- **Secure Login/Registration:**
  - JWT Token-based Authentication
  - Password Hashing (bcryptjs)
  - Last Login Tracking
- **Role-Based Access Control (RBAC)**

### 6. Professional REST API
- **Device Endpoints:**
  - `GET /api/devices` - List all devices
  - `GET /api/devices/:mac` - Device details
  - `POST /api/devices/scan` - Manual network scan
  - `POST /api/devices/trusted/add` - Add trusted device
  
- **Alert Endpoints:**
  - `GET /api/devices/alerts/list` - Get alerts
  - `POST /api/devices/alerts/:id/resolve` - Resolve alert
  
- **Statistics Endpoints:**
  - `GET /api/devices/stats/summary` - Network statistics
  
- **Export Endpoints:**
  - `GET /api/export/pdf/devices` - PDF report
  - `GET /api/export/csv/devices` - CSV report
  - `GET /api/export/csv/alerts` - Alert report

### 7. Interactive Network Visualization
- **Pie Charts:**
  - Active vs Inactive Devices
  - Device Status Distribution
- **Bar Charts:**
  - Top Vendors Statistics
  - Device Type Distribution
- **Real-Time Dashboard Updates**
- **Chart.js Integration** for smooth animations

### 8. Vendor Statistics Engine
- **Auto-Detection of Manufacturers:**
  - Apple devices count
  - Samsung devices count
  - Dell devices count
  - And 100+ other vendors
- **Vendor Breakdown Charts**
- **Device Type Classification**

### 9. Report Export Engine
- **PDF Reports:**
  - Formatted device summary
  - Statistics overview
  - Timestamp information
- **CSV Export:**
  - Complete device data
  - Alert history
  - Easy spreadsheet import
- **One-Click Exports**

### 10. CLI Tool for Scanning
```bash
# Run network scan from command line
node cli/scan.js scan

# Show help
node cli/scan.js help
```

## 📚 Original Feature: MAC Address Validator
The project includes the original MAC address validation system:
- ✓ Multiple format support (colon, dash, continuous)
- ✓ OUI manufacturer lookup
- ✓ Address type detection
- ✓ Validation history
- ✓ Interactive breakdown view

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime
- **Express.js** - API Framework
- **MongoDB** - Database (Mongoose ODM)
- **Socket.io** - Real-time communication
- **Node-ARP** - ARP table parsing
- **node-schedule** - Task scheduling
- **PDFKit** - PDF generation
- **CSV Writer** - CSV export
- **bcryptjs** - Password hashing
- **JWT** - Authentication tokens

### Frontend
- **React.js** - UI Framework
- **Vite** - Build tool
- **React Router** - Navigation
- **Socket.io Client** - Real-time updates
- **Axios** - HTTP requests
- **Chart.js** - Data visualization
- **React Hot Toast** - Notifications
- **D3.js** - Advanced visualizations

### Database
- **MongoDB** - NoSQL database
- **Mongoose** - Schema & validation

## 📦 Installation & Quick Start

### Prerequisites
- **Node.js** (v14+ recommended)
- **MongoDB** (running on `localhost:27017`)
- **Windows/Linux/Mac**

### 1️⃣ Clone & Navigate
```bash
cd "cn project"
```

### 2️⃣ Install Backend Dependencies
```bash
cd backend
npm install
```

### 3️⃣ Configure Backend
Create `.env` file in `backend/` folder:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/network_analyzer
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

### 4️⃣ Start Backend
```bash
npm run dev
```
✓ Server runs on: `http://localhost:5000`

### 5️⃣ Install Frontend Dependencies (New Terminal)
```bash
cd frontend
npm install
```

### 6️⃣ Start Frontend
```bash
npm run dev
```
✓ App runs on: `http://localhost:5173`

### 7️⃣ Quick Start (All-in-One - Windows)
```powershell
.\run_project.ps1
```

## 🔐 Default Login Credentials
After first setup, create an admin user:
```
Email: admin@example.com
Password: YourSecurePassword123
Role: Admin
```

## 📊 API Examples

### Scan Network
```bash
POST http://localhost:5000/api/devices/scan
Authorization: Bearer YOUR_JWT_TOKEN
```

### Get Device Details
```bash
GET http://localhost:5000/api/devices/AA:BB:CC:DD:EE:FF
Authorization: Bearer YOUR_JWT_TOKEN
```

### Get Network Statistics
```bash
GET http://localhost:5000/api/devices/stats/summary
Authorization: Bearer YOUR_JWT_TOKEN
```

### Export Devices as PDF
```bash
GET http://localhost:5000/api/export/pdf/devices
Authorization: Bearer YOUR_JWT_TOKEN
```

## 🧪 Testing Guide

### MAC Validator Tests
| Input | Expected Result |
|-------|-----------------|
| `00:1A:2B:3C:4D:5E` | ✓ Valid (Colon format) |
| `00-1A-2B-3C-4D-5E` | ✓ Valid (Dash format) |
| `001A2B3C4D5E` | ✓ Valid (No separators) |
| `FF:FF:FF:FF:FF:FF` | ✓ Valid (Broadcast) |
| `00:1A:2B:3C:4D` | ✗ Invalid (Too short) |

### Network Scanner Tests
1. Click "🔍 Scan Network" button
2. Wait for devices to be discovered
3. Check Dashboard for results
4. View device details
5. Add trusted devices

### Alert System Tests
1. Scan network
2. Unknown devices trigger alerts
3. View alerts in Alerts panel
4. Resolve or block devices

## 📈 Project Statistics
- **10 Major Features Implemented**
- **10+ RESTful API Endpoints**
- **Real-Time WebSocket Communication**
- **Enterprise-Grade Security (JWT + Roles)**
- **5 Frontend Dashboards**
- **Professional Export Reports (PDF/CSV)**
- **CLI Tool for Automation**
- **Automated Scanning Every 30 Seconds**

## 🎓 Learning Outcomes
This project teaches:
- Network device discovery & enumeration
- MAC address validation & analysis
- Real-time data streaming (WebSockets)
- JWT authentication & RBAC
- REST API design
- Database modeling (MongoDB)
- React component architecture
- Real-time dashboard development
- PDF/CSV report generation
- Network security principles

## 🚀 Bonus Features (Future Enhancements)
- [ ] Machine Learning anomaly detection
- [ ] Packet sniffing capabilities (tcpdump/Wireshark)
- [ ] Geolocation mapping
- [ ] API rate limiting
- [ ] Email alerts
- [ ] Mobile app version
- [ ] Kubernetes deployment
- [ ] Advanced firewall integration

## ⚙️ System Architecture

```
┌─────────────────────────────────────────┐
│       FRONTEND (React + Vite)           │
│  ┌─────────────────────────────────┐   │
│  │ Dashboard  │ Devices │ Alerts   │   │
│  │ Statistics │ MAC Val │ Reports  │   │
│  └─────────────────────────────────┘   │
└──────────────┬──────────────────────────┘
               │ REST API + WebSocket
┌──────────────▼──────────────────────────┐
│      BACKEND (Node.js + Express)        │
│  ┌─────────────────────────────────┐   │
│  │ Auth │ Devices │ Alerts │ Export│   │
│  │Network Scanner │ Scheduler      │   │
│  └─────────────────────────────────┘   │
└──────────────┬──────────────────────────┘
               │ Mongoose ODM
┌──────────────▼──────────────────────────┐
│      DATABASE (MongoDB)                 │
│  Users │ Devices │ Logs │ Alerts │...  │
└─────────────────────────────────────────┘
```

## 📝 License
ISC License - Free for educational use

## 🤝 Contributing
Contributions welcome! Submit issues and pull requests.

## 👨‍💻 Author
Created for Computer Networking Education

---

**Made with ❤️ for Network Engineers & Security Professionals**
