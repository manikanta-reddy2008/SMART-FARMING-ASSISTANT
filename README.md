# 🌱 SMART FARMING ASSISTANT

### Smart Agriculture Monitoring and Virtual Irrigation System

**HackWithAditya 2026 – Project Submission**

---

## 📌 Project Overview

Smart Farming Assistant is a smart agriculture demonstration project designed to help farmers monitor agricultural conditions and understand intelligent irrigation management through a user-friendly digital dashboard.

The project combines web technologies, interactive data visualization, simulated sensor readings, and a 3D virtual farm environment to demonstrate how technology can support modern farming.

The system provides a centralized interface for monitoring soil moisture, temperature, humidity, irrigation activity, and other agricultural parameters.

## 🎯 Project Objectives

- Demonstrate smart agriculture monitoring.
- Provide an interactive farming dashboard.
- Demonstrate automatic and manual irrigation control.
- Visualize agricultural sensor information.
- Provide a 3D virtual representation of a smart farm.
- Help users understand technology-based farming management.

## ✨ Key Features

### 1. Smart Dashboard
- Modern agricultural dashboard.
- Sensor monitoring cards.
- Pump status display.
- Navigation between project modules.

### 2. Live Sensor Monitoring
Displays simulated:
- Soil moisture.
- Temperature.
- Humidity.
- Pump status.

### 3. Smart Irrigation System
- Automatic irrigation demonstration.
- Manual mode controls.
- Adjustable soil moisture threshold.
- Virtual water pump status.
- Irrigation status information.

### 4. NPK Monitoring
Demonstrates nitrogen, phosphorus, and potassium information through sample interface values.

### 5. Paddy Disease Module
Provides an interface for selecting and previewing a paddy leaf image.

**Note:** AI-based disease classification is not implemented in the current version.

### 6. Plant Growth Monitoring
Displays sample plant growth indicators and growth-stage information.

### 7. Environmental Monitoring
Displays environmental parameters such as:
- Leaf wetness.
- Light intensity.
- Soil pH.

### 8. 3D Virtual Farm
An interactive 3D agricultural environment developed using Three.js.

It demonstrates:
- Virtual farm layout.
- Crops and agricultural elements.
- ESP32 representation.
- Soil moisture sensor representation.
- DHT11 sensor representation.
- Motor driver and water pump representation.
- Conceptual connections and water flow animation.

### 9. Smart Alert Centre
Provides a dashboard interface for agricultural alerts and notifications.

### 10. Sensor Reports
- Sensor reading records.
- Timestamp display.
- Report table.
- CSV report download.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Webpage structure |
| CSS3 | Dashboard styling |
| JavaScript | Application functionality |
| Three.js | 3D virtual farm |
| Chart.js | Data visualization |
| Python | Optional local HTTP server |
| GitHub | Source code hosting |

---

## 📂 Project Structure

```text
SMART-FARMING-ASSISTANT/
│
├── index.html
├── dashboard-style.css
├── dashboard-script.js
│
├── virtual-farm.html
├── virtual-farm-style.css
├── virtual-farm-script.js
│
├── Start_Smart_Farming.bat
├── README.md
│
└── screenshots/
    ├── 01-dashboard.png
    ├── 02-sensors.png
    ├── 03-irrigation.png
    ├── 04-virtual-farm.png
    └── 05-reports.png
```

---

## 🚀 How to Run the Project

### Option 1: Windows Local Setup

**Requirements:**
- Windows 10 or Windows 11.
- Python installed.

**Steps:**

1. Download or extract the project folder.
2. Open the project folder.
3. Double-click `Start_Smart_Farming.bat`.
4. The local server will start.
5. Open the dashboard in your browser.

Alternatively, open Command Prompt inside the project folder and run:

```bash
py -m http.server 8000
```

Then visit:

```text
http://localhost:8000/index.html
```

Keep the server window open while using the dashboard.

To stop the server, press `Ctrl + C`.

### Option 2: GitHub Pages Hosting

1. Open the GitHub repository.
2. Navigate to **Settings**.
3. Select **Pages**.
4. Under Build and deployment, choose **Deploy from a branch**.
5. Select the `main` branch.
6. Select the `/ (root)` folder.
7. Click **Save**.

Your website will be available at:

```text
https://YOUR-USERNAME.github.io/SMART-FARMING-ASSISTANT/
```

Replace `YOUR-USERNAME` with your GitHub username.

---

## 🔬 Simulation and Implementation Status

This project currently demonstrates smart farming functionality using simulated data.

| Component | Current Status |
|---|---|
| Web Dashboard | Implemented |
| Sensor Monitoring | Simulated |
| Automatic Irrigation | Simulated |
| Manual Irrigation Controls | Simulated |
| NPK Interface | Demonstration |
| Paddy Image Preview | Implemented |
| AI Disease Detection | Future Enhancement |
| Plant Growth Monitoring | Demonstration |
| Environmental Monitoring | Demonstration |
| 3D Virtual Farm | Implemented |
| Sensor Reports | Implemented |
| CSV Export | Implemented |

**Hardware clarification:** The current project does not have physical sensors, an ESP32, or a water pump connected. Sensor readings and pump operations are virtual demonstrations, not real-time hardware measurements or physical irrigation.

---

## 🧪 Testing

The following functions have been tested in the local browser:

- Dashboard loading.
- Navigation between dashboard modules.
- Sensor display.
- Automatic and manual irrigation controls.
- 3D Virtual Farm loading.
- Sensor report display.
- CSV report download.
- Mobile responsive layout.

---

## 🔮 Future Enhancements

- Integration with physical ESP32 hardware.
- Real-time soil moisture monitoring.
- Physical automatic irrigation control.
- Weather-based irrigation recommendations.
- AI-powered paddy disease detection.
- Cloud-based data storage.
- Farmer mobile application.
- Multilingual support.
- Multiple independent farming zones.

---

## 👨‍💻 Project Information

**Project Name:** Smart Farming Assistant

**Event:** HackWithAditya 2026

**Project Category:** Smart Agriculture / IoT Demonstration

**Repository:** SMART-FARMING-ASSISTANT

**Project Team:** Hackathon Project Team

---

## 📜 License

This project is developed for educational and hackathon demonstration purposes.

---

## 🌱 Conclusion

Smart Farming Assistant demonstrates how web technologies, interactive visualization, and intelligent irrigation concepts can contribute to modern agricultural management.

The project aims to make smart farming concepts easier to understand through an interactive dashboard and a 3D virtual agricultural environment.

**SMART FARMING ASSISTANT – Technology for Smarter Agriculture.** 🌱