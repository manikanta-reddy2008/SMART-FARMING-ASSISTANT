
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";
import { OrbitControls } from "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js";

// =====================================================
// SMART FARMING NEXUS - 3D VIRTUAL LAB
// Concept simulation only. No physical hardware connected.
// =====================================================

const container = document.getElementById("scene-container");
const loading = document.getElementById("sceneLoading");

if (!container) {
  throw new Error("The #scene-container element was not found.");
}

let scene, camera, renderer, controls;
let animationFrame;
let simulationRunning = false;
let autoRotate = true;
let pumpOn = false;

let moisture = 35;
let threshold = 40;
let temperature = 29.5;
let humidity = 56;

const waterParticles = [];
const selectableObjects = [];
const componentObjects = {};
const clock = new THREE.Clock();

const componentInfo = {
  esp32: {
    title: "ESP32 Controller",
    tag: "Main Controller",
    description: "A virtual ESP32 development board representing the main controller. In a real system, a microcontroller can read sensors and manage irrigation decisions."
  },
  moisture: {
    title: "Soil Moisture Sensor",
    tag: "Soil Sensor",
    description: "A conceptual soil moisture sensor placed in the farm bed. Its simulated reading helps determine whether irrigation should start."
  },
  dht11: {
    title: "DHT11 Sensor",
    tag: "Climate Sensor",
    description: "A virtual temperature and humidity sensor. The displayed values are simulated and are not measured by physical hardware."
  },
  driver: {
    title: "Pump Driver Module",
    tag: "Control Module",
    description: "A conceptual driver module representing the control interface between the controller and the mini water pump."
  },
  pump: {
    title: "Mini DC Water Pump",
    tag: "Water System",
    description: "A virtual pump model. It changes state according to the simulated moisture threshold and displays animated water flow."
  },
  wires: {
    title: "Connecting Wires",
    tag: "Connections",
    description: "Colored 3D lines illustrate conceptual signal and power connections. They are not a real wiring diagram or pinout."
  },
  power: {
    title: "Power Supply",
    tag: "Power Unit",
    description: "A conceptual power unit representing the supply needed by the controller and irrigation equipment."
  }
};

// ---------------- SCENE SETUP ----------------

function init() {
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x101d19);
  scene.fog = new THREE.Fog(0x101d19, 18, 38);

  camera = new THREE.PerspectiveCamera(
    42,
    container.clientWidth / container.clientHeight,
    0.1,
    100
  );

  camera.position.set(11, 10, 12);

  renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: false
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  container.appendChild(renderer.domElement);

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.target.set(0, 0.5, 0);
  controls.maxPolarAngle = Math.PI * 0.48;
  controls.minDistance = 7;
  controls.maxDistance = 23;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.65;

  addLights();
  createFarmPlatform();
  createCropRows();
  createComponents();
  createPipes();
  createConnectingWires();
  createWaterParticles();
  setupInteractions();
  setupControls();

  if (loading) loading.style.display = "none";

  updateSimulationDisplay();
  animate();
}

function addLights() {
  const ambient = new THREE.HemisphereLight(0xd9f4df, 0x30452d, 2.0);
  scene.add(ambient);

  const sunlight = new THREE.DirectionalLight(0xffffff, 3);
  sunlight.position.set(8, 14, 9);
  sunlight.castShadow = true;
  sunlight.shadow.mapSize.set(2048, 2048);
  sunlight.shadow.camera.left = -12;
  sunlight.shadow.camera.right = 12;
  sunlight.shadow.camera.top = 12;
  sunlight.shadow.camera.bottom = -12;
  scene.add(sunlight);

  const greenLight = new THREE.PointLight(0x39df85, 18, 15);
  greenLight.position.set(-5, 4, -3);
  scene.add(greenLight);
}

// ---------------- MATERIAL HELPERS ----------------

function material(color, roughness = 0.65, metalness = 0.05) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness
  });
}

function makeBox(parent, name, position, size, mat, options = {}) {
  const geometry = new THREE.BoxGeometry(size[0], size[1], size[2]);
  const mesh = new THREE.Mesh(geometry, mat);

  mesh.name = name;
  mesh.position.set(...position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  if (options.rotation) {
    mesh.rotation.set(...options.rotation);
  }

  parent.add(mesh);
  return mesh;
}

function makeCylinder(parent, name, position, radiusTop, radiusBottom, height, mat) {
  const geometry = new THREE.CylinderGeometry(
    radiusTop,
    radiusBottom,
    height,
    24
  );

  const mesh = new THREE.Mesh(geometry, mat);
  mesh.name = name;
  mesh.position.set(...position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function makeGroup(name, position) {
  const group = new THREE.Group();
  group.name = name;
  group.position.set(...position);
  scene.add(group);
  componentObjects[name] = group;
  selectableObjects.push(group);
  return group;
}

// ---------------- FARM PLATFORM ----------------

function createFarmPlatform() {
  const platform = new THREE.Group();
  scene.add(platform);

  makeBox(
    platform,
    "Farm base",
    [0, -0.25, 0],
    [13, 0.5, 9],
    material(0x31483a)
  );

  makeBox(
    platform,
    "Grass surface",
    [0, 0.03, 0],
    [12.7, 0.12, 8.7],
    material(0x507d45)
  );

  // Soil bed
  makeBox(
    platform,
    "Soil bed",
    [0, 0.16, -2.35],
    [10.5, 0.22, 3.3],
    material(0x785038)
  );

  // Farm bed borders
  const borderMat = material(0x9b805b);
  makeBox(platform, "Front border", [0, 0.3, -0.65], [10.7, 0.25, 0.18], borderMat);
  makeBox(platform, "Back border", [0, 0.3, -4.05], [10.7, 0.25, 0.18], borderMat);
  makeBox(platform, "Left border", [-5.25, 0.3, -2.35], [0.18, 0.25, 3.5], borderMat);
  makeBox(platform, "Right border", [5.25, 0.3, -2.35], [0.18, 0.25, 3.5], borderMat);

  // Decorative stepping stones
  for (let i = 0; i < 5; i++) {
    const stone = makeBox(
      platform,
      "Stepping stone",
      [-4 + i * 1.8, 0.14, 2.65],
      [1.2, 0.13, 0.65],
      material(0x929b8b)
    );
    stone.rotation.y = 0.08;
  }

  // Small grass patches
  const grassMat = material(0x70a94f);
  for (let i = 0; i < 35; i++) {
    const x = -5.6 + Math.random() * 11.2;
    const z = -0.1 + Math.random() * 4.2;
    const blade = makeBox(
      platform,
      "Grass detail",
      [x, 0.16, z],
      [0.035, 0.22 + Math.random() * 0.15, 0.035],
      grassMat
    );
    blade.rotation.z = (Math.random() - 0.5) * 0.4;
  }
}

// ---------------- CROPS ----------------

function createCropRows() {
  const leafMat = material(0x3dbb5d);
  const leafLight = material(0x73d86e);
  const stemMat = material(0x397d3b);

  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 8; col++) {
      const x = -4.3 + col * 1.22;
      const z = -3.55 + row * 1.05;

      makeCylinder(
        scene,
        "Crop stem",
        [x, 0.65, z],
        0.055,
        0.075,
        0.85,
        stemMat
      );

      for (let leaf = 0; leaf < 3; leaf++) {
        const leafMesh = new THREE.Mesh(
          new THREE.SphereGeometry(0.22, 12, 10),
          leaf === 1 ? leafLight : leafMat
        );

        leafMesh.scale.set(1.3, 0.45, 0.7);
        leafMesh.position.set(
          x + (leaf - 1) * 0.16,
          0.75 + leaf * 0.1,
          z + (leaf % 2 === 0 ? 0.14 : -0.14)
        );

        leafMesh.rotation.z = (leaf - 1) * 0.45;
        leafMesh.castShadow = true;
        scene.add(leafMesh);
      }
    }
  }
}

// ---------------- ESP32 BOARD ----------------

function createESP32() {
  const group = makeGroup("esp32", [-4.3, 0.7, 1.0]);

  const pcb = material(0x14784b);
  const chip = material(0x171d24, 0.35);
  const metal = material(0xb8c6cb, 0.35, 0.75);

  makeBox(group, "ESP32 PCB", [0, 0, 0], [2.6, 0.16, 1.45], pcb);

  makeBox(group, "Main chip", [0.1, 0.13, 0], [0.85, 0.15, 0.7], chip);
  makeBox(group, "Metal shield", [-0.78, 0.14, 0], [0.65, 0.12, 0.72], metal);
  makeBox(group, "USB connector", [1.38, 0.12, 0], [0.35, 0.22, 0.48], metal);

  for (let i = 0; i < 12; i++) {
    const z = -0.58 + i * 0.105;
    makeBox(group, "Board pin", [-1.05, 0.12, z], [0.18, 0.11, 0.045], metal);
    makeBox(group, "Board pin", [1.05, 0.12, z], [0.18, 0.11, 0.045], metal);
  }

  addLabel(group, "ESP32", [0, 0.24, -0.55]);
  return group;
}

// ---------------- MOISTURE SENSOR ----------------

function createMoistureSensor() {
  const group = makeGroup("moisture", [-2.1, 0.45, -2.25]);

  const boardMat = material(0x1d8b68);
  const metalMat = material(0xb8c4c8, 0.3, 0.7);

  makeBox(group, "Moisture sensor board", [0, 0.2, 0], [0.5, 0.12, 0.75], boardMat);

  for (let i = 0; i < 2; i++) {
    makeBox(
      group,
      "Sensor tine",
      [i === 0 ? -0.13 : 0.13, -0.55, 0],
      [0.09, 1.35, 0.12],
      metalMat
    );
  }

  makeBox(group, "Sensor connector", [0, 0.3, 0.4], [0.22, 0.18, 0.18], material(0x222c33));
  addLabel(group, "SOIL", [0, 0.43, -0.15]);

  return group;
}

// ---------------- DHT11 ----------------

function createDHT11() {
  const group = makeGroup("dht11", [2.1, 0.75, 1.25]);

  const blue = material(0x287bc0);
  const dark = material(0x1b3144);
  const metal = material(0xc3cbd0, 0.3, 0.75);

  makeBox(group, "DHT11 blue case", [0, 0, 0], [0.9, 0.65, 0.55], blue);
  makeBox(group, "DHT11 front", [0, 0, 0.29], [0.65, 0.42, 0.05], dark);

  for (let i = 0; i < 8; i++) {
    const x = -0.26 + (i % 4) * 0.17;
    const y = -0.12 + Math.floor(i / 4) * 0.2;

    const hole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.035, 0.025, 12),
      material(0x101a23)
    );

    hole.rotation.x = Math.PI / 2;
    hole.position.set(x, y, 0.325);
    group.add(hole);
  }

  for (let i = 0; i < 3; i++) {
    makeBox(group, "DHT11 pin", [-0.22 + i * 0.22, -0.42, 0], [0.07, 0.45, 0.07], metal);
  }

  addLabel(group, "DHT11", [0, 0.43, 0]);
  return group;
}

// ---------------- DRIVER MODULE ----------------

function createDriver() {
  const group = makeGroup("driver", [0.25, 0.55, 1.15]);

  const pcb = material(0x14754d);
  const relay = material(0x202b38);
  const terminal = material(0xd2a74d, 0.35, 0.5);

  makeBox(group, "Driver PCB", [0, 0, 0], [1.75, 0.14, 1.1], pcb);
  makeBox(group, "Relay cube", [-0.25, 0.22, 0], [0.8, 0.4, 0.7], relay);
  makeBox(group, "Terminal block", [0.65, 0.2, 0], [0.42, 0.3, 0.85], terminal);

  for (let i = 0; i < 3; i++) {
    makeCylinder(
      group,
      "Terminal screw",
      [0.65, 0.38, -0.25 + i * 0.25],
      0.055,
      0.055,
      0.04,
      material(0x5a4930, 0.3, 0.5)
    );
  }

  addLabel(group, "DRIVER", [0, 0.35, -0.45]);
  return group;
}

// ---------------- WATER PUMP ----------------

function createPump() {
  const group = makeGroup("pump", [3.6, 0.65, -1.1]);

  const bodyMat = material(0x3c86b5, 0.35, 0.35);
  const dark = material(0x253440);
  const metal = material(0xaab7bc, 0.3, 0.65);

  makeCylinder(group, "Pump body", [0, 0, 0], 0.48, 0.48, 1.25, bodyMat).rotation.z = Math.PI / 2;

  makeCylinder(group, "Pump front", [0.64, 0, 0], 0.28, 0.28, 0.16, dark).rotation.z = Math.PI / 2;
  makeCylinder(group, "Pump end", [-0.64, 0, 0], 0.34, 0.34, 0.16, metal).rotation.z = Math.PI / 2;

  makeCylinder(group, "Pump outlet", [0.1, 0.45, 0], 0.13, 0.13, 0.42, metal);
  makeCylinder(group, "Pump inlet", [-0.15, -0.45, 0], 0.13, 0.13, 0.4, metal);

  addLabel(group, "PUMP", [0, 0.75, 0]);
  return group;
}

// ---------------- POWER SUPPLY ----------------

function createPowerSupply() {
  const group = makeGroup("power", [-4.4, 0.6, -1.1]);

  const body = material(0x404c59, 0.5, 0.3);
  const metal = material(0xb9c5ca, 0.3, 0.7);

  makeBox(group, "Power unit", [0, 0, 0], [1.5, 0.75, 1.0], body);
  makeBox(group, "Power label panel", [0, 0.12, 0.51], [0.8, 0.28, 0.035], material(0x202b35));

  for (let i = 0; i < 4; i++) {
    makeBox(group, "Power vent", [-0.45 + i * 0.3, 0.39, 0.52], [0.12, 0.035, 0.025], metal);
  }

  addLabel(group, "POWER", [0, 0.52, 0]);
  return group;
}

// ---------------- LABELS ----------------

function addLabel(parent, text, position) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;

  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#e9fff0";
  ctx.font = "bold 54px Arial";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 256, 64);

  const texture = new THREE.CanvasTexture(canvas);
  const spriteMaterial = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthWrite: false
  });

  const sprite = new THREE.Sprite(spriteMaterial);
  sprite.position.set(...position);
  sprite.scale.set(1.4, 0.35, 1);
  parent.add(sprite);
}

// ---------------- CREATE ALL COMPONENTS ----------------

function createComponents() {
  createESP32();
  createMoistureSensor();
  createDHT11();
  createDriver();
  createPump();
  createPowerSupply();
}

// ---------------- PIPES ----------------

function createPipes() {
  const pipeMat = new THREE.MeshStandardMaterial({
    color: 0x4ca9d1,
    roughness: 0.3,
    metalness: 0.25
  });

  const pipePoints = [
    new THREE.Vector3(3.6, 1.1, -1.1),
    new THREE.Vector3(4.4, 1.5, -1.1),
    new THREE.Vector3(4.4, 1.5, -2.0),
    new THREE.Vector3(4.4, 1.2, -3.7),
    new THREE.Vector3(0, 1.2, -3.7),
    new THREE.Vector3(-4.5, 1.2, -3.7)
  ];

  const curve = new THREE.CatmullRomCurve3(pipePoints);
  const pipe = new THREE.Mesh(
    new THREE.TubeGeometry(curve, 100, 0.09, 10, false),
    pipeMat
  );

  pipe.castShadow = true;
  scene.add(pipe);

  // Small irrigation outlets
  for (let i = 0; i < 5; i++) {
    const outlet = makeCylinder(
      scene,
      "Irrigation outlet",
      [-4 + i * 2, 0.95, -3.7],
      0.07,
      0.07,
      0.35,
      material(0x6bbbd8)
    );
    outlet.rotation.x = Math.PI / 2;
  }
}

// ---------------- CONCEPTUAL CONNECTION WIRES ----------------

function createConnectingWires() {
  const wires = [
    { from: [-4.3, 0.85, 1], to: [-2.1, 0.65, -2.25], color: 0x41d9a0 },
    { from: [-4.3, 0.85, 1], to: [2.1, 0.75, 1.25], color: 0xf1c75b },
    { from: [-4.3, 0.85, 1], to: [0.25, 0.65, 1.15], color: 0x6fa9ff },
    { from: [-4.3, 0.85, 1], to: [-4.4, 0.6, -1.1], color: 0xd9e5ec },
    { from: [0.25, 0.65, 1.15], to: [3.6, 0.65, -1.1], color: 0xff875f }
  ];

  wires.forEach((wire) => {
    const start = new THREE.Vector3(...wire.from);
    const end = new THREE.Vector3(...wire.to);

    const middle = start.clone().lerp(end, 0.5);
    middle.y += 0.7;

    const curve = new THREE.CatmullRomCurve3([start, middle, end]);

    const tube = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 35, 0.035, 8, false),
      new THREE.MeshStandardMaterial({
        color: wire.color,
        emissive: wire.color,
        emissiveIntensity: 0.12
      })
    );

    tube.userData.componentKey = "wires";
    scene.add(tube);
    selectableObjects.push(tube);
  });
}

// ---------------- WATER PARTICLES ----------------

function createWaterParticles() {
  const particleMaterial = new THREE.MeshBasicMaterial({
    color: 0x58d8ff
  });

  const route = [
    new THREE.Vector3(3.6, 1.1, -1.1),
    new THREE.Vector3(4.4, 1.5, -1.1),
    new THREE.Vector3(4.4, 1.5, -2.0),
    new THREE.Vector3(4.4, 1.2, -3.7),
    new THREE.Vector3(0, 1.2, -3.7),
    new THREE.Vector3(-4.5, 1.2, -3.7)
  ];

  const curve = new THREE.CatmullRomCurve3(route);

  for (let i = 0; i < 22; i++) {
    const particle = new THREE.Mesh(
      new THREE.SphereGeometry(0.075, 10, 10),
      particleMaterial
    );

    particle.userData.progress = i / 22;
    particle.userData.curve = curve;
    particle.visible = false;

    scene.add(particle);
    waterParticles.push(particle);
  }
}

function updateWaterParticles(delta) {
  waterParticles.forEach((particle) => {
    particle.visible = pumpOn;

    if (!pumpOn) return;

    particle.userData.progress += delta * 0.16;

    if (particle.userData.progress > 1) {
      particle.userData.progress = 0;
    }

    const point = particle.userData.curve.getPoint(
      particle.userData.progress
    );

    particle.position.copy(point);
  });
}

// ---------------- SELECTION ----------------

function setupInteractions() {
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  renderer.domElement.addEventListener("click", (event) => {
    const rect = renderer.domElement.getBoundingClientRect();

    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);

    const hits = raycaster.intersectObjects(scene.children, true);

    if (!hits.length) return;

    let object = hits[0].object;
    let key = null;

    while (object && !key) {
      if (componentObjects[object.name]) {
        key = object.name;
      } else if (object.userData.componentKey) {
        key = object.userData.componentKey;
      }
      object = object.parent;
    }

    if (key) selectComponent(key);
  });

  document.querySelectorAll("[data-component]").forEach((item) => {
    item.addEventListener("click", () => {
      selectComponent(item.dataset.component);
    });
  });
}

function selectComponent(key) {
  const info = componentInfo[key];
  if (!info) return;

  const title = document.getElementById("selectedTitle");
  const description = document.getElementById("selectedDescription");
  const tag = document.getElementById("selectedTag");

  if (title) title.textContent = info.title;
  if (description) description.textContent = info.description;
  if (tag) tag.textContent = info.tag;

  document.querySelectorAll("[data-component]").forEach((item) => {
    item.classList.toggle("active", item.dataset.component === key);
  });

  Object.entries(componentObjects).forEach(([name, group]) => {
    group.scale.setScalar(name === key ? 1.08 : 1);
  });
}

// ---------------- SIMULATION CONTROLS ----------------

function setupControls() {
  const moistureSlider = document.getElementById("moistureSlider");
  const thresholdSlider = document.getElementById("thresholdSlider");

  if (moistureSlider) {
    moistureSlider.value = moisture;

    moistureSlider.addEventListener("input", () => {
      moisture = Number(moistureSlider.value);
      updateSimulationDisplay();
    });
  }

  if (thresholdSlider) {
    thresholdSlider.value = threshold;

    thresholdSlider.addEventListener("input", () => {
      threshold = Number(thresholdSlider.value);
      updateSimulationDisplay();
    });
  }

  document.getElementById("startSimulation")?.addEventListener("click", () => {
    simulationRunning = true;
    updateSimulationDisplay();
  });

  document.getElementById("pauseSimulation")?.addEventListener("click", () => {
    simulationRunning = false;
    updateSimulationDisplay();
  });

  document.getElementById("resetSimulation")?.addEventListener("click", resetSimulation);

  document.getElementById("resetCamera")?.addEventListener("click", resetCamera);

  document.getElementById("toggleRotation")?.addEventListener("click", () => {
    autoRotate = !autoRotate;
    controls.autoRotate = autoRotate;

    const button = document.getElementById("toggleRotation");
    if (button) button.textContent = autoRotate ? "Pause Rotation" : "Resume Rotation";
  });
}

function resetSimulation() {
  simulationRunning = false;
  moisture = 35;
  threshold = 40;
  temperature = 29.5;
  humidity = 56;

  updateSimulationDisplay();
}

function resetCamera() {
  camera.position.set(11, 10, 12);
  controls.target.set(0, 0.5, 0);
  controls.update();
}

function updateSimulationDisplay() {
 if (!pumpOn && moisture <= threshold) {
  pumpOn = true;
}

if (pumpOn && moisture >= threshold + 5) {
  pumpOn = false;
}

  setText("moistureValue", `${Math.round(moisture)}%`);
  setText("thresholdValue", `${Math.round(threshold)}%`);
  setText("temperatureValue", `${temperature.toFixed(1)}°C`);
  setText("humidityValue", `${Math.round(humidity)}%`);

  setText("pumpStatus", pumpOn ? "ON" : "OFF");
  setText(
    "pumpMessage",
    pumpOn
      ? "Moisture is at or below the threshold. Virtual irrigation is active."
      : "Soil moisture is above the threshold. Virtual irrigation is inactive."
  );

  setText("waterFlow", pumpOn ? "Water flowing" : "Water stopped");

  const moistureSlider = document.getElementById("moistureSlider");
  const thresholdSlider = document.getElementById("thresholdSlider");

  if (moistureSlider) moistureSlider.value = moisture;
  if (thresholdSlider) thresholdSlider.value = threshold;

  const status = document.getElementById("pumpStatus");
  if (status) {
    status.classList.toggle("on", pumpOn);
    status.classList.toggle("off", !pumpOn);
  }
}

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
}

// ---------------- ANIMATION ----------------

function animate() {
  animationFrame = requestAnimationFrame(animate);

  const delta = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.elapsedTime;

  controls.update();

  // Simulation gently changes the virtual environment.
 if (simulationRunning) {
  temperature = 29.5 + Math.sin(elapsed * 0.15) * 1.2;
  humidity = 56 + Math.sin(elapsed * 0.12) * 3;

  if (pumpOn) {
    moisture = Math.min(100, moisture + delta * 1.2);
  }

  updateSimulationDisplay();
}
  updateWaterParticles(delta);

  // Gentle crop movement
  scene.children.forEach((object) => {
    if (object.name === "Crop stem") {
      object.rotation.z = Math.sin(elapsed * 1.5 + object.position.x) * 0.025;
    }
  });

  renderer.render(scene, camera);
}

// ---------------- RESPONSIVE VIEW ----------------

function handleResize() {
  if (!camera || !renderer) return;

  const width = container.clientWidth;
  const height = container.clientHeight;

  if (width <= 0 || height <= 0) return;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();

  renderer.setSize(width, height);
}

window.addEventListener("resize", handleResize);

if ("ResizeObserver" in window) {
  const resizeObserver = new ResizeObserver(handleResize);
  resizeObserver.observe(container);
}

// ---------------- START ----------------

try {
  init();
} catch (error) {
  console.error("3D Simulator initialization failed:", error);

  if (loading) {
    loading.style.display = "flex";
    loading.textContent =
      "Unable to load the 3D scene. Please check your browser's WebGL support and internet connection.";
  }
}
