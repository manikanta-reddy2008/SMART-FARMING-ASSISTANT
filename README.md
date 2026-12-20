
# SMART FARMING NEXUS
### Interactive Smart Agriculture Monitoring and 3D Virtual Farming System

## 1. Project Overview

Smart Farming Nexus is a web-based smart agriculture project designed to demonstrate how modern technology can help farmers monitor agricultural conditions and make informed farming decisions.

The platform combines an interactive monitoring dashboard with a 3D Virtual Farm simulation. It brings together sensor monitoring concepts, smart irrigation logic, soil nutrient monitoring, paddy crop health exploration, plant growth monitoring and environmental information in one interface.

This project is developed as an educational and hackathon prototype, with provisions for future IoT hardware integration.

## 2. Project Objectives

- Demonstrate smart agriculture monitoring through a unified dashboard.
- Monitor soil moisture, temperature and humidity.
- Demonstrate automatic irrigation based on soil moisture thresholds.
- Present soil nutrient monitoring concepts using NPK values.
- Explore paddy crop disease monitoring through image input.
- Demonstrate plant growth monitoring.
- Visualize a smart irrigation setup using a 3D Virtual Farm.
- Explore how IoT and intelligent automation can support agriculture.

## 3. Key Features

### 3.1 Main Smart Farming Dashboard
A centralized interface for accessing the project's monitoring and simulation modules.

### 3.2 Sensor Monitoring
Displays soil moisture, temperature, humidity and pump status using demonstration readings.

### 3.3 Smart Irrigation System
Demonstrates automatic irrigation control based on a configurable soil moisture threshold. Includes automatic and manual monitoring modes.

### 3.4 Soil NPK Monitoring
Provides a demonstration interface for nitrogen (N), phosphorus (P) and potassium (K) values, along with other soil and environmental indicators where available.

### 3.5 Paddy Disease Detection
Provides an image selection and preview interface for exploring paddy crop disease monitoring.

Note: An AI disease classification model is not currently connected. Image preview should not be interpreted as a confirmed disease diagnosis.

### 3.6 Plant Growth Monitoring
Provides a demonstration interface for plant growth indicators, such as plant height and leaf count.

### 3.7 3D Virtual Farm
An interactive 3D visualization built with Three.js. It demonstrates a conceptual smart irrigation arrangement containing:

- ESP32 controller representation
- Soil moisture sensor representation
- Temperature and humidity sensor representation
- Driver module representation
- Water pump representation
- Power supply representation
- Conceptual connecting wires and irrigation water flow

Users can explore the virtual model and interact with its simulation controls.

### 3.8 Reports and Analytics
Displays monitoring information and provides CSV report export functionality where implemented.

### 3.9 Smart Alert Centre
Provides a demonstration interface for displaying important farming and monitoring alerts.

## 4. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Webpage structure |
| CSS3 | Dashboard styling and responsive layout |
| JavaScript | Dashboard functionality and simulation logic |
| Three.js | Interactive 3D Virtual Farm |
| Chart.js | Monitoring charts |
| Python | Optional local static HTTP server |
| Git and GitHub | Source code management |
| GitHub Pages | Static website hosting |

## 5. Project Structure

The project files are organized as follows:

```text
Smart-Farming-Nexus/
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
│
└── README.md
```

All files should remain in the project root unless the file references in the HTML are updated accordingly.

The Windows launcher is optional and is not required for GitHub Pages.

## 6. Installation and Setup

There are two ways to run Smart Farming Nexus.

### Method 1: Run Online Using GitHub Pages

GitHub Pages hosts the project as a static website.

#### Step 1: Create a GitHub Repository

1. Sign in to GitHub.
2. Create a new repository.
3. Name it `Smart-Farming-Nexus`.
4. Upload the project files to the repository root.

#### Step 2: Enable GitHub Pages

1. Open the repository.
2. Navigate to **Settings**.
3. Select **Pages** from the sidebar.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select the `main` branch.
6. Select the `/ (root)` folder.
7. Click **Save**.

#### Step 3: Open the Website

After GitHub Pages finishes deployment, open the published website.

The website URL generally follows this format:

```text
https://YOUR-USERNAME.github.io/Smart-Farming-Nexus/
```

Replace `YOUR-USERNAME` with your GitHub username.

The `index.html` file serves as the main dashboard entry page.

#### Step 4: Explore the Virtual Farm

Open the 3D Virtual Farm section from the main dashboard.

The virtual model uses Three.js modules loaded from a CDN. An internet connection is required for these external modules to load.

### Method 2: Run Locally on Windows

The project can also be run locally using Python's built-in HTTP server.

#### Requirements

- Windows 10 or Windows 11
- Python installed
- A modern web browser
- Internet connection for externally hosted libraries such as Three.js and Chart.js

#### Step 1: Open the Project Folder

Open the folder containing `index.html` and the other project files.

#### Step 2: Start the Local Server

Open PowerShell in the project folder and execute:

```powershell
py -m http.server 8000
```

Keep the PowerShell window open while using the project.

#### Step 3: Open the Dashboard

Open the following address in your browser:

```text
http://localhost:8000/index.html
```

#### Step 4: Open the 3D Virtual Farm

Navigate to the 3D Virtual Farm section from the main dashboard.

The 3D model is served locally, while its Three.js library is loaded from the configured CDN.

#### Optional: Use the Windows Launcher

If `Start_Smart_Farming.bat` is included, double-click it to start the local server and open the dashboard automatically.

If the server is already running on port 8000, stop the existing server before launching another one.

To stop the server, return to the PowerShell window and press:

```text
Ctrl + C
```

## 7. Proposed Hardware Integration

The following hardware components are proposed for future physical implementation:

| Component | Intended Purpose |
|---|---|
| ESP32 | Main IoT controller |
| Soil Moisture Sensor | Measure soil moisture |
| DHT11 Sensor | Measure temperature and humidity |
| NPK Sensor | Measure soil nutrient levels |
| Leaf Wetness Sensor | Monitor leaf surface wetness |
| Light Sensor | Measure light intensity |
| Driver Module | Control a suitable pump circuit |
| Mini DC Water Pump | Demonstrate water delivery |
| Camera Module | Capture crop images |
| Power Supply and Wires | Support the hardware setup |

**Hardware status:** The current submission is a software-based prototype. Physical sensors, the ESP32 and the water pump are not connected to the dashboard. Sensor readings and pump behaviour shown in the simulation are virtual demonstration values.

## 8. Implementation Status

| Module | Current Status |
|---|---|
| Main Dashboard | Developed |
| Sensor Monitoring | Demonstration readings |
| Smart Irrigation | Virtual simulation |
| NPK Monitoring | Demonstration interface |
| Paddy Disease Detection | Image preview interface |
| Plant Growth Monitoring | Demonstration interface |
| 3D Virtual Farm | Interactive virtual simulation |
| Reports and Analytics | Demonstration features |
| Physical IoT Integration | Pending |
| AI Disease Classification | Pending |

## 9. Future Enhancements

- Integrate real-time ESP32 sensor readings.
- Connect physical soil moisture and environmental sensors.
- Implement actual pump control with suitable electrical protection.
- Integrate weather forecasting for irrigation decisions.
- Develop an AI-based paddy disease classification model.
- Improve crop growth analysis using image processing.
- Add crop-specific nutrient recommendations.
- Introduce secure farmer and administrator accounts.
- Add multilingual support for farmers.
- Improve mobile accessibility and notifications.
- Introduce cloud-based data storage and historical monitoring.

## 10. Project Purpose

Smart Farming Nexus aims to demonstrate how web technologies, IoT concepts, visualization and intelligent agricultural monitoring can be combined to support modern farming.

The current prototype provides an interactive foundation for future development and physical hardware integration.

## 11. Team

**Hackathon Project Team**

Developed for HackWithAditya 2026.

## 12. License and Usage

This project is developed for educational, demonstration and hackathon purposes.

The project may be used for learning and further development with appropriate acknowledgement of the project team.
