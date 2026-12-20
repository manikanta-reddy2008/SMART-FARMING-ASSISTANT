/* ==========================================
   SMART FARMING NEXUS
   Dashboard JavaScript
   ========================================== */

/* ---------- INITIAL VALUES ---------- */

let moisture = 48;
let temperature = 29.5;
let humidity = 56;

let threshold = 30;
let pumpOn = false;
let mode = "AUTO";

const groundwaterLevel = 75;
let records = [];

let chart = null;
let simulationTimer = null;
let reportTimer = null;

/* ---------- GET HTML ELEMENTS ---------- */

const elements = {
    moisture: document.getElementById("moisture"),
    moistureBar: document.getElementById("moistureBar"),
    moistureDescription: document.getElementById("moistureDescription"),

    temperature: document.getElementById("temperature"),
    temperatureBar: document.getElementById("temperatureBar"),

    humidity: document.getElementById("humidity"),
    humidityBar: document.getElementById("humidityBar"),

    pumpStatus: document.getElementById("pumpStatus"),
    pumpDot: document.getElementById("pumpDot"),
    pumpDescription: document.getElementById("pumpDescription"),

    moistureControl: document.getElementById("moistureControl"),
    moistureControlValue: document.getElementById("moistureControlValue"),

    temperatureControl: document.getElementById("temperatureControl"),
    temperatureControlValue: document.getElementById("temperatureControlValue"),

    humidityControl: document.getElementById("humidityControl"),
    humidityControlValue: document.getElementById("humidityControlValue"),

    autoMode: document.getElementById("autoMode"),
    manualMode: document.getElementById("manualMode"),
    modeInformation: document.getElementById("modeInformation"),

    threshold: document.getElementById("threshold"),
    thresholdValue: document.getElementById("thresholdValue"),

    irrigationMessage: document.getElementById("irrigationMessage"),

    controlPumpStatus: document.getElementById("controlPumpStatus"),
    pumpButton: document.getElementById("pumpButton"),

    waterLevel: document.getElementById("waterLevel"),
    currentMode: document.getElementById("currentMode"),
    waterPumpStatus: document.getElementById("waterPumpStatus"),

    chartCurrentMoisture: document.getElementById("chartCurrentMoisture"),
    lastUpdate: document.getElementById("lastUpdate"),

    reportTableBody: document.getElementById("reportTableBody"),
    recordCount: document.getElementById("recordCount"),
    reportLastUpdate: document.getElementById("reportLastUpdate"),
    downloadReport: document.getElementById("downloadReport"),

    sidebar: document.getElementById("sidebar"),
    menuToggle: document.getElementById("menuToggle")
};

/* ---------- INITIALIZE CHART ---------- */

function initializeChart() {
    const canvas = document.getElementById("moistureChart");

    if (!canvas || typeof Chart === "undefined") {
        console.warn("Chart.js or chart canvas is unavailable.");
        return;
    }

    chart = new Chart(canvas, {
        type: "line",
        data: {
            labels: [],
            datasets: [
                {
                    label: "Soil Moisture",
                    data: [],
                    borderColor: "#35c77a",
                    backgroundColor: "rgba(53, 199, 122, 0.12)",
                    fill: true,
                    tension: 0.4,
                    borderWidth: 3,
                    pointRadius: 3
                },
                {
                    label: "Moisture Threshold",
                    data: [],
                    borderColor: "#e5a83b",
                    borderDash: [7, 5],
                    pointRadius: 0,
                    fill: false,
                    tension: 0
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true
                }
            },
            scales: {
                y: {
                    min: 0,
                    max: 100,
                    title: {
                        display: true,
                        text: "Moisture (%)"
                    }
                }
            }
        }
    });

    addChartReading();
}

/* ---------- UPDATE CHART ---------- */

function addChartReading() {
    if (!chart) return;

    const time = new Date().toLocaleTimeString();

    chart.data.labels.push(time);
    chart.data.datasets[0].data.push(moisture);
    chart.data.datasets[1].data.push(threshold);

    if (chart.data.labels.length > 15) {
        chart.data.labels.shift();
        chart.data.datasets[0].data.shift();
        chart.data.datasets[1].data.shift();
    }

    chart.update("none");

    if (elements.chartCurrentMoisture) {
        elements.chartCurrentMoisture.textContent = moisture + "%";
    }
}

/* ---------- SENSOR DISPLAY ---------- */

function updateSensorDisplay() {
    if (elements.moisture) {
        elements.moisture.textContent = moisture + "%";
    }

    if (elements.moistureBar) {
        elements.moistureBar.style.width = moisture + "%";
    }

    if (elements.moistureDescription) {
        if (moisture <= threshold) {
            elements.moistureDescription.textContent =
                "Soil moisture is below the selected threshold";
        } else if (moisture < 60) {
            elements.moistureDescription.textContent =
                "Soil moisture is moderate";
        } else {
            elements.moistureDescription.textContent =
                "Soil moisture is high";
        }
    }

    if (elements.temperature) {
        elements.temperature.textContent = temperature.toFixed(1) + "°C";
    }

    if (elements.temperatureBar) {
        const temperaturePercentage =
            ((temperature - 10) / 40) * 100;

        elements.temperatureBar.style.width =
            Math.max(0, Math.min(100, temperaturePercentage)) + "%";
    }

    if (elements.humidity) {
        elements.humidity.textContent = humidity + "%";
    }

    if (elements.humidityBar) {
        elements.humidityBar.style.width = humidity + "%";
    }

    if (elements.moistureControl) {
        elements.moistureControl.value = moisture;
    }

    if (elements.moistureControlValue) {
        elements.moistureControlValue.textContent = moisture + "%";
    }

    if (elements.temperatureControl) {
        elements.temperatureControl.value = temperature;
    }

    if (elements.temperatureControlValue) {
        elements.temperatureControlValue.textContent =
            temperature.toFixed(1) + "°C";
    }

    if (elements.humidityControl) {
        elements.humidityControl.value = humidity;
    }

    if (elements.humidityControlValue) {
        elements.humidityControlValue.textContent = humidity + "%";
    }

    if (elements.waterLevel) {
        elements.waterLevel.textContent = groundwaterLevel + "%";
    }

    if (elements.currentMode) {
        elements.currentMode.textContent = mode;
    }

    if (elements.lastUpdate) {
        elements.lastUpdate.textContent =
            new Date().toLocaleTimeString();
    }

    if (elements.thresholdValue) {
        elements.thresholdValue.textContent = threshold + "%";
    }

    if (elements.threshold) {
        elements.threshold.value = threshold;
    }

    if (elements.pumpStatus) {
        elements.pumpStatus.textContent = pumpOn ? "ON" : "OFF";
    }

    if (elements.controlPumpStatus) {
        elements.controlPumpStatus.textContent = pumpOn ? "ON" : "OFF";
    }

    if (elements.waterPumpStatus) {
        elements.waterPumpStatus.textContent = pumpOn ? "ON" : "OFF";
    }

    if (elements.pumpDot) {
        elements.pumpDot.style.backgroundColor =
            pumpOn ? "#35c77a" : "#999999";
    }

    if (elements.pumpDescription) {
        elements.pumpDescription.textContent =
            pumpOn ? "Virtual pump is running" : "Virtual pump is stopped";
    }

    if (elements.pumpButton) {
        elements.pumpButton.disabled = true;
        elements.pumpButton.innerHTML =
            '<i class="fa-solid fa-power-off"></i> Automatic Pump Control';
    }
}
/* ---------- IRRIGATION AUTOMATION ---------- */

function checkIrrigation() {
    const previousPumpState = pumpOn;

    // Virtual automatic irrigation control
    pumpOn = moisture <= threshold;

    if (previousPumpState !== pumpOn) {
        addReportRecord(
            "Pump " + (pumpOn ? "Started" : "Stopped")
        );
    }

    if (elements.irrigationMessage) {
        elements.irrigationMessage.textContent = pumpOn
            ? "Soil moisture is low. Virtual irrigation is ON."
            : "Soil moisture is sufficient. Virtual irrigation is OFF.";
    }

    updateSensorDisplay();
}

/* ---------- REPORT RECORDS ---------- */

function addReportRecord(eventName = "Sensor Reading") {
    const record = {
        time: new Date().toLocaleString(),
        moisture: moisture,
        temperature: temperature.toFixed(1),
        humidity: humidity,
        pump: pumpOn ? "ON" : "OFF",
        event: eventName
    };

    records.push(record);

    if (records.length > 200) {
        records.shift();
    }

    updateReportTable();
}

function updateReportTable() {
    if (!elements.reportTableBody) return;

    elements.reportTableBody.innerHTML = "";

    records.slice().reverse().forEach(record => {
        const row = document.createElement("tr");

        [
            record.time,
            record.moisture + "%",
            record.temperature + "°C",
            record.humidity + "%",
            record.pump,
            record.event
        ].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        elements.reportTableBody.appendChild(row);
    });

    if (elements.recordCount) {
        elements.recordCount.textContent = records.length;
    }

    if (elements.reportLastUpdate) {
        elements.reportLastUpdate.textContent =
            new Date().toLocaleTimeString();
    }
}

/* ---------- CSV DOWNLOAD ---------- */

function downloadCSV() {
    if (records.length === 0) {
        alert("No report records available yet.");
        return;
    }

    const headings = [
        "Time",
        "Soil Moisture",
        "Temperature",
        "Humidity",
        "Pump Status",
        "Event"
    ];

    const rows = records.map(record => [
        record.time,
        record.moisture + "%",
        record.temperature + "°C",
        record.humidity + "%",
        record.pump,
        record.event
    ]);

    const csvContent = [
        headings,
        ...rows
    ].map(row =>
        row.map(value =>
            '"' + String(value).replace(/"/g, '""') + '"'
        ).join(",")
    ).join("\n");

    const blob = new Blob([csvContent], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "Smart_Farming_Nexus_Report.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
}

/* ---------- SIMULATION ---------- */

function simulateSensorReadings() {
    if (mode === "AUTO") {
        moisture += Math.round(Math.random() * 8 - 4);
        temperature += Math.random() * 1.2 - 0.6;
        humidity += Math.round(Math.random() * 6 - 3);

        moisture = Math.max(10, Math.min(95, moisture));
        temperature = Math.max(15, Math.min(45, temperature));
        humidity = Math.max(20, Math.min(95, humidity));
    }

    checkIrrigation();
    addChartReading();
}

function startSensorSimulation() {
    if (simulationTimer) {
        clearInterval(simulationTimer);
    }

    simulationTimer = setInterval(
        simulateSensorReadings,
        5000
    );

    if (reportTimer) {
        clearInterval(reportTimer);
    }

    reportTimer = setInterval(() => {
        addReportRecord();
    }, 10000);
}

/* ---------- AUTO / MANUAL MODE ---------- */

function setMode(newMode) {
    mode = newMode;

    if (elements.autoMode) {
        elements.autoMode.classList.toggle(
            "active",
            mode === "AUTO"
        );
    }

    if (elements.manualMode) {
        elements.manualMode.classList.toggle(
            "active",
            mode === "MANUAL"
        );
    }

    if (elements.modeInformation) {
        elements.modeInformation.textContent =
            mode === "AUTO"
                ? "Automatic sensor simulation is active."
                : "You can adjust the virtual sensor readings manually.";
    }

    updateSensorDisplay();
}

/* ---------- SLIDER CONTROLS ---------- */

function setupSliderControls() {
    if (elements.moistureControl) {
        elements.moistureControl.addEventListener("input", event => {
            if (mode !== "MANUAL") return;

            moisture = Number(event.target.value);

            checkIrrigation();
            addChartReading();
        });
    }

    if (elements.temperatureControl) {
        elements.temperatureControl.addEventListener("input", event => {
            if (mode !== "MANUAL") return;

            temperature = Number(event.target.value);
            updateSensorDisplay();
        });
    }

    if (elements.humidityControl) {
        elements.humidityControl.addEventListener("input", event => {
            if (mode !== "MANUAL") return;

            humidity = Number(event.target.value);
            updateSensorDisplay();
        });
    }

    if (elements.threshold) {
        elements.threshold.addEventListener("input", event => {
            threshold = Number(event.target.value);

            updateSensorDisplay();
            checkIrrigation();
        });
    }
}

/* ---------- NAVIGATION ---------- */

function setupNavigation() {
    const navigationLinks = document.querySelectorAll(
        ".nav-link[data-section], .sidebar-link[data-section]"
    );

    navigationLinks.forEach(link => {
        link.addEventListener("click", () => {
            const sectionId = link.dataset.section;

            if (!sectionId) return;

            document.querySelectorAll(".dashboard-section").forEach(
                section => {
                    section.classList.remove("active");
                }
            );

            const target = document.getElementById(sectionId);

            if (target) {
                target.classList.add("active");
            }

            navigationLinks.forEach(item => {
                item.classList.remove("active");
            });

            link.classList.add("active");

            if (elements.sidebar) {
                elements.sidebar.classList.remove("open");
            }
        });
    });

    if (elements.menuToggle && elements.sidebar) {
        elements.menuToggle.addEventListener("click", () => {
            elements.sidebar.classList.toggle("open");
        });
    }
}

/* ---------- NEW DASHBOARD MODULES ---------- */

// These values are sample values for the demonstration.
// They are not readings from connected physical sensors.

function initializeExtraModules() {
    const sampleValues = {
        nitrogen: "120 mg/kg",
        phosphorus: "45 mg/kg",
        potassium: "160 mg/kg",
        soilPH: "6.5",
        light: "12500 lux",
        leafWetness: "Moderate",
        plantHeight: "32 cm",
        leafCount: "8"
    };

    Object.entries(sampleValues).forEach(([id, value]) => {
        const element = document.getElementById(id);

        if (element) {
            element.textContent = value;
        }
    });

    updateSampleAlerts();
}

/* ---------- SMART ALERTS ---------- */

function updateSampleAlerts() {
    const alertContainer =
        document.getElementById("smartAlertList");

    if (!alertContainer) return;

    alertContainer.innerHTML = "";

    const alerts = [];

    if (moisture <= threshold) {
        alerts.push({
            title: "Low Soil Moisture",
            message: "Virtual irrigation has been activated.",
            type: "warning"
        });
    }

    if (temperature >= 38) {
        alerts.push({
            title: "High Temperature",
            message: "Sample temperature is unusually high.",
            type: "warning"
        });
    }

    if (alerts.length === 0) {
        alerts.push({
            title: "System Normal",
            message: "No simulated critical alerts at this time.",
            type: "success"
        });
    }

    alerts.forEach(alert => {
        const item = document.createElement("div");

        item.className = "alert-item " + alert.type;

        const heading = document.createElement("strong");
        heading.textContent = alert.title;

        const message = document.createElement("p");
        message.textContent = alert.message;

        item.appendChild(heading);
        item.appendChild(message);

        alertContainer.appendChild(item);
    });
}

/* ---------- LEAF IMAGE PREVIEW ---------- */

function setupDiseaseImagePreview() {
    const uploadInput =
        document.getElementById("diseaseImageInput");

    const preview =
        document.getElementById("diseaseImagePreview");

    const result =
        document.getElementById("diseaseResult");

    if (!uploadInput || !preview) return;

    uploadInput.addEventListener("change", event => {
        const file = event.target.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            alert("Please select an image file.");
            uploadInput.value = "";
            return;
        }

        const imageURL = URL.createObjectURL(file);

        preview.src = imageURL;
        preview.style.display = "block";

        if (result) {
            result.textContent =
                "Image uploaded successfully. AI disease diagnosis is not connected yet.";
        }
    });
}
/* ---------- INITIALIZE DASHBOARD ---------- */

function initializeDashboard() {
    console.log("Smart Farming Nexus initializing...");

    initializeChart();

    setupSliderControls();

    setupNavigation();

    initializeExtraModules();

    setupDiseaseImagePreview();

    // Initial sensor and irrigation display
    updateSensorDisplay();

    checkIrrigation();

    // Initial report
    addReportRecord("System Started");

    // Start virtual sensor simulation
    startSensorSimulation();

    console.log("Smart Farming Nexus initialized successfully.");
}

/* ---------- REFRESH DASHBOARD ---------- */

function refreshDashboard() {
    updateSensorDisplay();
    updateSampleAlerts();
    updateReportTable();
}

/* ---------- MODE BUTTON EVENTS ---------- */

if (elements.autoMode) {
    elements.autoMode.addEventListener("click", () => {
        setMode("AUTO");
    });
}

if (elements.manualMode) {
    elements.manualMode.addEventListener("click", () => {
        setMode("MANUAL");
    });
}

/* ---------- REPORT DOWNLOAD BUTTON ---------- */

if (elements.downloadReport) {
    elements.downloadReport.addEventListener("click", downloadCSV);
}

/* ---------- PAGE START ---------- */

document.addEventListener("DOMContentLoaded", () => {
    initializeDashboard();

    // Refresh sample alerts periodically
    setInterval(updateSampleAlerts, 5000);
});

/* ---------- CLEANUP ---------- */

window.addEventListener("beforeunload", () => {
    if (simulationTimer) {
        clearInterval(simulationTimer);
    }

    if (reportTimer) {
        clearInterval(reportTimer);
    }
});