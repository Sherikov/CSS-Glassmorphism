//  Configuration
const defaultSettings = {
  blur: 15,
  saturation: 180,
  transparency: 0.25,
  glassColor: "#ffffff",
  width: 268,
  height: 156,
  radius: 38,
  outline: 1,
  isLightText: true,
  isSpotlight: false,
  activeBgIndex: -1,
};

const liquid = {
  ...defaultSettings,
  blur: 31,
  saturation: 137,
  transparency: 0.28,
  glassColor: "#9c9c9c",
  width: 268,
  height: 156,
  radius: 38,
  outline: 3,
  activeBgIndex: -1,
};
const frosted = {
  ...defaultSettings,
  blur: 44,
  saturation: 140,
  transparency: 0.36,
  glassColor: "#ffffff",
  width: 268,
  height: 156,
  radius: 28,
  outline: 1,
  activeBgIndex: -1,
};
const crystal = {
  ...defaultSettings,
  blur: 14,
  saturation: 120,
  transparency: 0.14,
  glassColor: "#e0f2fe",
  width: 268,
  height: 156,
  radius: 32,
  outline: 2,
  activeBgIndex: -1,
};
const smoked = {
  ...defaultSettings,
  blur: 26,
  saturation: 110,
  transparency: 0.52,
  glassColor: "#181c23",
  width: 268,
  height: 156,
  radius: 24,
  outline: 1,
  activeBgIndex: -1,
};
let state = { ...defaultSettings };

//  DOM Elements
const controls = {
  blur: document.getElementById("blur"),
  saturation: document.getElementById("saturation"),
  transparency: document.getElementById("transparency"),
  glassColor: document.getElementById("glass-color"),
  width: document.getElementById("width"),
  height: document.getElementById("height"),
  radius: document.getElementById("radius"),
  outline: document.getElementById("outline"),
  textColorToggle: document.getElementById("text-color-toggle"),
  spotlightToggle: document.getElementById("spotlight-toggle"),
};

const presets = { liquid, frosted, crystal, smoked };
const presetContainer = document.querySelector(".quick-presets");

const valDisplays = {
  blur: document.getElementById("blur-val"),
  saturation: document.getElementById("saturation-val"),
  transparency: document.getElementById("transparency-val"),
  width: document.getElementById("width-val"),
  height: document.getElementById("height-val"),
  radius: document.getElementById("radius-val"),
  outline: document.getElementById("outline-val"),
  glassBgColor: document.getElementById("color-value"),
};

const glassCard = document.getElementById("glass-card");
const codeOutput = document.getElementById("css-code");
const previewArea = document.getElementById("preview-area");
const bgButtons = document.querySelectorAll(".bg-btn");
const resetBtn = document.querySelector(".reset-btn");
const toggleCssTailwind = document.querySelector(".css-tailwind-toggle");
let codeFormat = "css";

toggleCssTailwind.addEventListener("click", (e) => {
  const btnToggle = e.target.closest(".btn-toggle");
  if (!btnToggle) return;

  if (btnToggle.id === "cssCode") {
    codeFormat = "css";
  } else if (btnToggle.id === "tailwindCode") {
    codeFormat = "tailwind";
  } else {
    return;
  }

  toggleCssTailwind.querySelectorAll(".btn-toggle").forEach((variatnBtn) => {
    const isActive = variatnBtn === btnToggle;
    variatnBtn.classList.toggle("active", isActive);
    variatnBtn.setAttribute("aria-pressed", String(isActive));
  });
  updateGlass();
});

// reset to default style
resetBtn.addEventListener("click", () => {
  state = { ...defaultSettings };

  controls.blur.value = state.blur;
  controls.saturation.value = state.saturation;
  controls.transparency.value = state.transparency;
  controls.glassColor.value = state.glassColor;
  controls.width.value = state.width;
  controls.height.value = state.height;
  controls.radius.value = state.radius;
  controls.outline.value = state.outline;
  controls.textColorToggle.checked = state.isLightText;
  controls.spotlightToggle.checked = state.isSpotlight;

  updateGlass();
});
// Apply Preset
presetContainer.addEventListener("click", (e) => {
  const button = e.target.closest(".preset");
  if (!button || !presets[button.id]) return;

  presetContainer.querySelectorAll(".preset").forEach((presetButton) => {
    const isActive = presetButton === button;
    presetButton.classList.toggle("active", isActive);
    presetButton.setAttribute("aria-pressed", String(isActive));
  });

  applyPreset(presets[button.id]);
});

function clearActivePreset() {
  presetContainer.querySelectorAll(".preset").forEach((button) => {
    button.classList.remove("active");
    button.setAttribute("aria-pressed", "false");
  });
}

function applyPreset(preset) {
  state = { ...defaultSettings, ...preset };

  controls.blur.value = state.blur;
  controls.saturation.value = state.saturation;
  controls.transparency.value = state.transparency;
  controls.glassColor.value = state.glassColor;
  controls.width.value = state.width;
  controls.height.value = state.height;
  controls.radius.value = state.radius;
  controls.outline.value = state.outline;
  controls.textColorToggle.checked = state.isLightText;
  controls.spotlightToggle.checked = state.isSpotlight;

  updateGlass();
}

//  Mouse Tracking (for Spotlight Effect)
glassCard.addEventListener("mousemove", (e) => {
  if (!state.isSpotlight) return;

  // Calculate mouse position relative to card
  const rect = glassCard.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  // Update CSS variables
  glassCard.style.setProperty("--mouse-x", `${x}px`);
  glassCard.style.setProperty("--mouse-y", `${y}px`);
});

//  Helper Functions -

// Convert Hex to RGB
function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r}, ${g}, ${b}`;
}

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function highlightCss(code) {
  return code
    .split("\n")
    .map((line) => {
      const trimmed = line.trim();

      if (
        trimmed.startsWith("/*") ||
        trimmed.startsWith("*") ||
        trimmed.endsWith("*/")
      ) {
        return `<span class="code-comment">${escapeHtml(line)}</span>`;
      }

      const property = line.match(/^\s*([a-z-]+)(\s*:\s*)([^;]+)(;?)$/i);
      if (property) {
        const indent = line.slice(0, line.length - line.trimStart().length);
        return `${indent}<span class="code-property">${property[1]}</span>${property[2]}<span class="code-value">${escapeHtml(property[3])}</span>${property[4]}`;
      }

      return escapeHtml(line);
    })
    .join("\n");
}

// LocalStorage Management
function saveState() {
  localStorage.setItem("glassSettingsV3", JSON.stringify(state));
}
function loadState() {
  const saved = localStorage.getItem("glassSettingsV3");
  if (saved) state = { ...defaultSettings, ...JSON.parse(saved) };
}

// --- Core Update Logic ---
function updateGlass() {
  // Read values from inputs before deriving styles and display values.
  state.blur = controls.blur.value;
  state.saturation = controls.saturation.value;
  state.transparency = controls.transparency.value;
  state.glassColor = controls.glassColor.value;
  state.width = controls.width.value;
  state.height = controls.height.value;
  state.radius = controls.radius.value;
  state.outline = controls.outline.value;
  state.isLightText = controls.textColorToggle.checked;
  state.isSpotlight = controls.spotlightToggle.checked;

  // Generate CSS
  const rgbBg = hexToRgb(state.glassColor);
  const backgroundStyle = `rgba(${rgbBg}, ${state.transparency})`;
  const backdropFilterStyle = `blur(${state.blur}px) saturate(${state.saturation}%)`;
  const borderStyle = `${state.outline}px solid rgba(255, 255, 255, 0.3)`;
  const textColor = state.isLightText ? "#ffffff" : "#000000";

  // Update Text Displays
  valDisplays.blur.innerText = `${state.blur}px`;
  valDisplays.saturation.innerText = `${state.saturation}%`;
  valDisplays.transparency.innerText = state.transparency;
  valDisplays.width.innerText = `${state.width}px`;
  valDisplays.height.innerText = `${state.height}px`;
  valDisplays.radius.innerText = `${state.radius}px`;
  valDisplays.outline.innerText = `${state.outline}px`;
  valDisplays.glassBgColor.innerText = `rgb(${rgbBg})`;

  // Apply Styles to Card
  glassCard.style.background = backgroundStyle;
  glassCard.style.backdropFilter = backdropFilterStyle;
  glassCard.style.webkitBackdropFilter = backdropFilterStyle;
  glassCard.style.border = borderStyle;
  glassCard.style.width = `${state.width}px`;
  glassCard.style.height = `${state.height}px`;
  glassCard.style.borderRadius = `${state.radius}px`;
  glassCard.style.color = textColor;

  // Toggle Spotlight Class
  if (state.isSpotlight) {
    glassCard.classList.add("interactive");
  } else {
    glassCard.classList.remove("interactive");
  }

  // Generate Code for User
  let codeText = `.glass-card {
    width: ${state.width}px;
    height: ${state.height}px;
    color: ${textColor};
    background: ${backgroundStyle};
    backdrop-filter: ${backdropFilterStyle};
    -webkit-backdrop-filter: ${backdropFilterStyle};
    border: ${borderStyle};
    border-radius: ${state.radius}px;
    box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3);
    position: relative;
    overflow: hidden;
}`;

  if (state.isSpotlight) {
    codeText += `

/* Add this for Spotlight Effect */
.glass-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; width: 100%; height: 100%;
    background: radial-gradient(
        600px circle at var(--mouse-x) var(--mouse-y),
        rgba(255, 255, 255, 0.2), 
        transparent 40%
    );
    opacity: 0;
    transition: opacity 0.3s;
    pointer-events: none;
    z-index: 2;
}

.glass-card:hover::before {
    opacity: 1;
}

/* Note: JS is required to update --mouse-x and --mouse-y */`;
  }

  const tailwindClasses = `relative overflow-hidden w-[${state.width}px] h-[${state.height}px] text-[${textColor}] bg-[${backgroundStyle}] backdrop-blur-[${state.blur}px] backdrop-saturate-[${state.saturation}%] border-[${state.outline}px] border-white/30 rounded-[${state.radius}px] shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]`;
  const tailwindText = state.isSpotlight
    ? `<div class="group ${tailwindClasses}">
  <div class="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(600px_circle_at_var(--mouse-x)_var(--mouse-y),rgba(255,255,255,0.15),transparent_40%)]"></div>
  <!-- Glass Card Content -->
</div>`
    : `<div class="${tailwindClasses}">
  <!-- Glass Card Content -->
</div>`;

  codeOutput.innerHTML = highlightCss(
    codeFormat === "tailwind" ? tailwindText : codeText,
  );
  saveState();
}

//  Initialization & Event Listeners
Object.values(controls).forEach((c) =>
  c.addEventListener("input", () => {
    clearActivePreset();
    updateGlass();
  }),
);

// File Upload Logic
document
  .getElementById("bg-file-input")
  .addEventListener("change", function (e) {
    const file = e.target.files[0];
    if (file) {
      clearActivePreset();
      const reader = new FileReader();
      reader.onload = function (ev) {
        previewArea.style.background = `url(${ev.target.result}) no-repeat center/cover`;
        document
          .querySelectorAll(".shape")
          .forEach((s) => (s.style.display = "none"));
      };
      reader.readAsDataURL(file);
    }
  });

// Background Preset Logic
bgButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    clearActivePreset();
    previewArea.style.background = getComputedStyle(btn).background;
    document
      .querySelectorAll(".shape")
      .forEach((s) => (s.style.display = "block"));
  });
});

// Copy Button Logic
document.getElementById("copy-btn").addEventListener("click", () => {
  navigator.clipboard.writeText(codeOutput.innerText);
  alert("Code copied to clipboard!");
});

// Run on load
loadState();

// Sync UI inputs with state
controls.blur.value = state.blur;
controls.saturation.value = state.saturation;
controls.transparency.value = state.transparency;
controls.glassColor.value = state.glassColor;
controls.width.value = state.width;
controls.height.value = state.height;
controls.radius.value = state.radius;
controls.outline.value = state.outline;
controls.textColorToggle.checked = state.isLightText;
controls.spotlightToggle.checked = state.isSpotlight;

updateGlass();
