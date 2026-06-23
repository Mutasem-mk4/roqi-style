// Complete Products Database containing all 27 mat designs + 4 phone cases
const products = [
  // Collection 1: Classics (الكلاسيكية)
  { id: "saffron", name: "Saffron", collection: "Classics", collectionAr: "الكلاسيكية", currentPrice: 70, originalPrice: 100, primaryColor: "#a35329", patternColor: "#e6c387", tag: "الأكثر مبيعاً" },
  { id: "al-layl", name: "Al-Layl", collection: "Classics", collectionAr: "الكلاسيكية", currentPrice: 70, originalPrice: 100, primaryColor: "#16202b", patternColor: "#d4b870", tag: "الكلاسيكية" },
  { id: "olive", name: "Olive", collection: "Classics", collectionAr: "الكلاسيكية", currentPrice: 70, originalPrice: 100, primaryColor: "#3e4834", patternColor: "#e6c9a8", tag: "الأكثر مبيعاً" },
  { id: "luna", name: "Luna", collection: "Classics", collectionAr: "الكلاسيكية", currentPrice: 70, originalPrice: 100, primaryColor: "#7d323b", patternColor: "#f3e1c9", tag: "الكلاسيكية" },
  { id: "altai", name: "Altai", collection: "Classics", collectionAr: "الكلاسيكية", currentPrice: 70, originalPrice: 100, primaryColor: "#573d26", patternColor: "#d4b069", tag: "الكلاسيكية" },
  { id: "chai", name: "Chai", collection: "Classics", collectionAr: "الكلاسيكية", currentPrice: 70, originalPrice: 100, primaryColor: "#9c7c5d", patternColor: "#efe0ca", tag: "الكلاسيكية" },
  { id: "henna", name: "Henna", collection: "Classics", collectionAr: "الكلاسيكية", currentPrice: 70, originalPrice: 100, primaryColor: "#8c2d19", patternColor: "#e6cdac", tag: "الكلاسيكية" },
  { id: "kapadokya", name: "Kapadokya", collection: "Classics", collectionAr: "الكلاسيكية", currentPrice: 70, originalPrice: 100, primaryColor: "#2b3e50", patternColor: "#f0dfc5", tag: "الكلاسيكية" },
  { id: "laska", name: "Láska", collection: "Classics", collectionAr: "الكلاسيكية", currentPrice: 70, originalPrice: 100, primaryColor: "#d5c7b3", patternColor: "#7d6f5c", tag: "الكلاسيكية" },
  { id: "oasis", name: "Oasis", collection: "Classics", collectionAr: "الكلاسيكية", currentPrice: 70, originalPrice: 100, primaryColor: "#294a37", patternColor: "#dcd1ba", tag: "الكلاسيكية" },
  { id: "pearl", name: "Pearl", collection: "Classics", collectionAr: "الكلاسيكية", currentPrice: 70, originalPrice: 100, primaryColor: "#ece6db", patternColor: "#5e5449", tag: "الكلاسيكية" },
  { id: "zahra", name: "Zahra", collection: "Classics", collectionAr: "الكلاسيكية", currentPrice: 70, originalPrice: 100, primaryColor: "#6e3d54", patternColor: "#ebdcc3", tag: "الكلاسيكية" },

  // Collection 2: Classics II (الكلاسيكية II)
  { id: "kizil", name: "Kızıl", collection: "ClassicsII", collectionAr: "الكلاسيكية II", currentPrice: 70, originalPrice: 100, primaryColor: "#9b1f23", patternColor: "#eed4a5", tag: "إرث جديد" },
  { id: "zelen", name: "Zelen", collection: "ClassicsII", collectionAr: "الكلاسيكية II", currentPrice: 70, originalPrice: 100, primaryColor: "#1b3c2c", patternColor: "#e5d0ab", tag: "الكلاسيكية II" },
  { id: "purpur", name: "Purpur", collection: "ClassicsII", collectionAr: "الكلاسيكية II", currentPrice: 70, originalPrice: 100, primaryColor: "#512a5c", patternColor: "#f3dfc1", tag: "الكلاسيكية II" },
  { id: "mavis", name: "Maviş", collection: "ClassicsII", collectionAr: "الكلاسيكية II", currentPrice: 70, originalPrice: 100, primaryColor: "#1e3b5c", patternColor: "#ebd3ac", tag: "الكلاسيكية II" },
  { id: "lut", name: "Lut", collection: "ClassicsII", collectionAr: "الكلاسيكية II", currentPrice: 70, originalPrice: 100, primaryColor: "#696661", patternColor: "#edd9be", tag: "الكلاسيكية II" },

  // Collection 3: Floral (الزهرية)
  { id: "buket", name: "Buket", collection: "Floral", collectionAr: "الزهرية", currentPrice: 60, originalPrice: 100, primaryColor: "#7a2b37", patternColor: "#eddac4", tag: "نقوش زهرية" },
  { id: "roshan", name: "Roshan", collection: "Floral", collectionAr: "الزهرية", currentPrice: 60, originalPrice: 100, primaryColor: "#263c4e", patternColor: "#eedbbd", tag: "الزهرية" },
  { id: "sabira", name: "Sabira", collection: "Floral", collectionAr: "الزهرية", currentPrice: 60, originalPrice: 100, primaryColor: "#414f3b", patternColor: "#ebded0", tag: "الزهرية" },
  { id: "gulzar", name: "Gulzar", collection: "Floral", collectionAr: "الزهرية", currentPrice: 60, originalPrice: 100, primaryColor: "#b85b30", patternColor: "#f5ebd6", tag: "الزهرية" },

  // Collection 4: Designer (ديزاينر)
  { id: "city", name: "City", collection: "Designer", collectionAr: "ديزاينر", currentPrice: 60, originalPrice: 100, primaryColor: "#171717", patternColor: "#ebd4a5", tag: "ديزاينر" },
  { id: "guccio", name: "Guccio", collection: "Designer", collectionAr: "ديزاينر", currentPrice: 60, originalPrice: 100, primaryColor: "#3b2c24", patternColor: "#eedcc5", tag: "ديزاينر" },
  { id: "louvre-vittone", name: "Louvre-Vittone", collection: "Designer", collectionAr: "ديزاينر", currentPrice: 60, originalPrice: 100, primaryColor: "#232731", patternColor: "#ebdcb9", tag: "ديزاينر" },
  { id: "medusa", name: "Medusa", collection: "Designer", collectionAr: "ديزاينر", currentPrice: 60, originalPrice: 100, primaryColor: "#111111", patternColor: "#e1cf9b", tag: "حصري" },
  { id: "plaid", name: "Plaid", collection: "Designer", collectionAr: "ديزاينر", currentPrice: 60, originalPrice: 100, primaryColor: "#4a2c2a", patternColor: "#ebded1", tag: "ديزاينر" },
  { id: "tartan", name: "Tartan", collection: "Designer", collectionAr: "ديزاينر", currentPrice: 60, originalPrice: 100, primaryColor: "#1f3427", patternColor: "#eedcb6", tag: "ديزاينر" },

  // Collection 5: Phone Cases (أغطية الهواتف)
  { id: "saffron-case", name: "Saffron Phone Case", collection: "PhoneCases", collectionAr: "أغطية الهواتف", currentPrice: 40, originalPrice: 40, primaryColor: "#a35329", patternColor: "#e6c387", tag: "إكسسوار" },
  { id: "sultan-case", name: "Sultan Phone Case", collection: "PhoneCases", collectionAr: "أغطية الهواتف", currentPrice: 40, originalPrice: 40, primaryColor: "#16202b", patternColor: "#d4b870", tag: "أغطية الهواتف" },
  { id: "fairuz-case", name: "Fairuz Phone Case", collection: "PhoneCases", collectionAr: "أغطية الهواتف", currentPrice: 40, originalPrice: 40, primaryColor: "#3e4834", patternColor: "#e6c9a8", tag: "أغطية الهواتف" },
  { id: "nar-case", name: "Nar Phone Case", collection: "PhoneCases", collectionAr: "أغطية الهواتف", currentPrice: 40, originalPrice: 40, primaryColor: "#8c2d19", patternColor: "#e6cdac", tag: "أغطية الهواتف" }
];

// Car Models Database
const carData = {
  mercedes: ["C-Class (W205/W206)", "E-Class (W213/W214)", "S-Class (W222/W223)", "GLC SUV (X253/X254)", "GLE Coupe (C167)", "A-Class Hatchback"],
  bmw: ["3 Series (G20/G21)", "5 Series (G30/G60)", "7 Series (G11/G70)", "X5 SUV (G05)", "i4 Gran Coupe", "X3 SUV (G01)"],
  audi: ["A4 Sedan (B9)", "A6 Sedan (C8)", "Q5 SUV (FY)", "e-tron GT", "A8L Luxury Sedan", "Q7 SUV (4M)"],
  tesla: ["Model 3 (Highland 2024)", "Model Y (Standard/Long Range)", "Model S (Plaid)", "Model X SUV"],
  toyota: ["Camry Sedan (XV70/XV80)", "RAV4 Crossover (XA50)", "Land Cruiser 300 Series", "Highlander SUV", "Corolla Sedan"],
  lexus: ["ES Sedan (XZ10)", "RX SUV (ALA10)", "LS Flagship Sedan", "NX Crossover", "LX 600 Luxury SUV"],
  porsche: ["Taycan EV", "Panamera (G3)", "Cayenne Coupe", "Macan Electric", "911 Coupe (992)"]
};

// Target WhatsApp / Instagram configurations
const whatsappBaseUrl = "https://wa.me/962795804906"; // Roqi Style Jordan WhatsApp number
const instagramBaseUrl = "https://instagram.com/roqi_style"; // Instagram page direct link

// State Variables
let selectedCar = JSON.parse(localStorage.getItem("roqi_style_selected_car")) || null;
let currentFitType = "v1";

// DOM Elements
const carMakeSelect = document.getElementById("car-make-select");
const carModelSelect = document.getElementById("car-model-select");
const customizerSubmitBtn = document.getElementById("customizer-submit-btn");
const carNotListedBtn = document.getElementById("car-not-listed-btn");

const productsListContainer = document.getElementById("products-list-container");

const contactBackdrop = document.getElementById("contact-backdrop");
const contactDrawerPanel = document.getElementById("contact-drawer-panel");
const contactCloseBtn = document.getElementById("contact-close-btn");
const contactProductTitle = document.getElementById("contact-product-title");
const contactMatPreviewBox = document.getElementById("contact-mat-preview-box");

const whatsappOrderBtn = document.getElementById("whatsapp-order-btn");
const instagramOrderBtn = document.getElementById("instagram-order-btn");

// SVG contours
const svgMatPaths = {
  driver: "M 20,40 C 20,35 25,30 30,30 L 60,30 C 65,30 70,35 70,40 L 75,100 C 76,105 78,110 82,112 L 140,130 C 145,132 148,138 145,143 L 130,225 C 128,230 122,234 116,234 L 20,234 C 14,234 10,230 10,224 L 10,95 C 10,80 15,45 20,40 Z",
  passenger: "M 10,130 L 70,112 C 74,110 76,105 77,100 L 82,40 C 82,35 87,30 92,30 L 122,30 C 127,30 132,35 132,40 L 142,95 C 147,120 142,215 142,224 C 142,230 138,234 132,234 L 36,234 C 30,234 24,230 22,225 Z",
  rear: "M 5,20 C 5,10 12,5 22,5 L 142,5 C 152,5 159,10 159,20 L 159,85 C 159,97 151,104 140,104 L 24,104 C 13,104 5,97 5,85 Z"
};

// Render Mat SVG content
function renderMatSvg(type, primaryColor, patternColor) {
  const path = svgMatPaths[type];
  const viewBox = type === "rear" ? "0 0 164 109" : (type === "driver" ? "0 0 163 236" : "0 0 150 236");
  const strokeWidth = type === "rear" ? "2" : "3";
  const idPrefix = `${type}-${primaryColor.replace('#','')}-${patternColor.replace('#','')}`;
  
  return `
    <svg width="100%" height="100%" viewBox="${viewBox}" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet" class="mat-svg-clip">
      <defs>
        <clipPath id="clip-${idPrefix}">
          <path d="${path}"></path>
        </clipPath>
        <pattern id="pattern-${idPrefix}" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="30" height="30" fill="${primaryColor}"></rect>
          <rect x="2" y="2" width="26" height="26" fill="none" stroke="${patternColor}" stroke-width="1" stroke-opacity="0.3"></rect>
          <path d="M 15,0 L 30,15 L 15,30 L 0,15 Z" fill="none" stroke="${patternColor}" stroke-width="0.8" stroke-opacity="0.5"></path>
          <circle cx="15" cy="15" r="3" fill="${patternColor}" fill-opacity="0.7"></circle>
        </pattern>
      </defs>
      <path d="${path}" fill="url(#pattern-${idPrefix})" clip-path="url(#clip-${idPrefix})"></path>
      <path d="${path}" stroke="${patternColor}" stroke-width="${strokeWidth}" fill="none" stroke-linejoin="round" stroke-linecap="round"></path>
    </svg>
  `;
}

// Initialise Application
document.addEventListener("DOMContentLoaded", () => {
  setupCarSelector();
  setupContactDrawer();
  setupFaqAccordion();
  
  // Custom design filters & collection loaders
  setupCollectionFilters();
  setupFitExplainerTabs();
  setupAiPreviewSimulator();
  setupScrollHeader();
  
  // Refresh UI
  applyCarAnnotation();
});

// Scroll Shrink Header logic
function setupScrollHeader() {
  const header = document.querySelector("header");
  if (!header) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
}


// Setup Car Selector Logic
function setupCarSelector() {
  if (!carMakeSelect || !carModelSelect) return;

  carMakeSelect.addEventListener("change", (e) => {
    const make = e.target.value;
    const models = carData[make] || [];

    carModelSelect.innerHTML = `<option value="" disabled selected>اختر الموديل...</option>`;
    models.forEach(model => {
      const option = document.createElement("option");
      option.value = model;
      option.textContent = model;
      carModelSelect.appendChild(option);
    });

    carModelSelect.disabled = false;
    customizerSubmitBtn.disabled = true;
    
    if (["bmw", "mercedes", "porsche", "tesla", "lexus"].includes(make)) {
      currentFitType = "v2";
    } else {
      currentFitType = "v1";
    }
    syncFitTypeUI();
  });

  carModelSelect.addEventListener("change", () => {
    customizerSubmitBtn.disabled = false;
  });

  customizerSubmitBtn.addEventListener("click", () => {
    const makeText = carMakeSelect.options[carMakeSelect.selectedIndex].text;
    const modelText = carModelSelect.options[carModelSelect.selectedIndex].text;
    
    selectedCar = { make: makeText, model: modelText, fit: currentFitType };
    localStorage.setItem("roqi_style_selected_car", JSON.stringify(selectedCar));
    applyCarAnnotation();
    
    const target = document.getElementById("bestsellers");
    if (target) target.scrollIntoView({ behavior: "smooth" });
  });

  carNotListedBtn.addEventListener("click", () => {
    selectedCar = { make: "تفصيل خاص", model: "طراز مخصص", fit: "custom" };
    currentFitType = "custom";
    localStorage.setItem("roqi_style_selected_car", JSON.stringify(selectedCar));
    applyCarAnnotation();
    syncFitTypeUI();
    
    const target = document.getElementById("bestsellers");
    if (target) target.scrollIntoView({ behavior: "smooth" });
  });
}

function syncFitTypeUI() {
  const tabs = document.querySelectorAll(".fit-tab");
  tabs.forEach(tab => {
    if (tab.getAttribute("data-fit") === currentFitType) {
      tab.click();
    }
  });
}

// Apply selected car information
function applyCarAnnotation() {
  const customizerBox = document.querySelector(".customizer-box");
  let annotationBanner = document.getElementById("car-selected-banner");

  if (selectedCar) {
    if (!annotationBanner) {
      annotationBanner = document.createElement("div");
      annotationBanner.id = "car-selected-banner";
      annotationBanner.style.backgroundColor = "var(--color-brass-alpha10)";
      annotationBanner.style.border = "1px solid var(--color-brass)";
      annotationBanner.style.padding = "16px";
      annotationBanner.style.borderRadius = "4px";
      annotationBanner.style.marginBottom = "24px";
      annotationBanner.style.textAlign = "center";
      
      customizerBox.parentNode.insertBefore(annotationBanner, customizerBox);
    }

    const fitLabel = selectedCar.fit === "v1" ? "مقاس V1 (دواسة علوية)" : (selectedCar.fit === "v2" ? "مقاس V2 (دواسة أرضية)" : "تفصيل مخصص بالكامل");
    annotationBanner.innerHTML = `
      <p style="font-size: 14px; font-weight: 500; color: var(--color-charcoal);">
        ✨ تم اختيار: <strong style="color: var(--color-garnet);">${selectedCar.make} - ${selectedCar.model}</strong> (${fitLabel})
      </p>
      <button id="reset-car-btn" style="background:none; border:none; color: var(--color-charcoal); font-size:11px; text-decoration:underline; margin-top:8px; cursor:pointer;">
        تغيير السيارة 🔄
      </button>
    `;

    document.getElementById("reset-car-btn").addEventListener("click", () => {
      selectedCar = null;
      localStorage.removeItem("roqi_style_selected_car");
      if (annotationBanner) annotationBanner.remove();
      carMakeSelect.value = "";
      carModelSelect.value = "";
      carModelSelect.disabled = true;
      customizerSubmitBtn.disabled = true;
      renderProductsByCollection("Classics");
    });
  }

  const activeTab = document.querySelector(".collection-filter-btn.active");
  const activeFilter = activeTab ? activeTab.getAttribute("data-collection") : "Classics";
  renderProductsByCollection(activeFilter);
}

// Render Products
function renderProductsByCollection(collection) {
  if (!productsListContainer) return;
  productsListContainer.innerHTML = "";

  const filteredList = products.filter(p => p.collection === collection);

  filteredList.forEach(p => {
    const card = document.createElement("a");
    card.className = "product-card";
    card.href = "#";
    
    // Clicking product opens the contact drawer/modal directly
    card.addEventListener("click", (e) => {
      e.preventDefault();
      openOrderModal(p.id);
    });

    const isCase = p.collection === "PhoneCases";
    const carText = isCase 
      ? "غطاء هاتف فاخر متطابق"
      : (selectedCar ? `تفصيل مخصص لسيارة ${selectedCar.make}` : `تفصيل دقيق (${currentFitType === "v1" ? "مقاس V1" : (currentFitType === "v2" ? "مقاس V2" : "مخصص")})`);

    let graphicHtml = "";
    if (isCase) {
      graphicHtml = `
        <div style="width: 120px; height: 190px; border-radius: 12px; background-color: ${p.primaryColor}; border: 3px solid ${p.patternColor}; display: flex; flex-direction: column; justify-content: space-between; padding: 12px; box-shadow: 0 8px 24px rgba(0,0,0,0.15); overflow: hidden; position: relative;">
          <div style="width: 35px; height: 35px; border-radius: 6px; border: 1.5px stroke ${p.patternColor}; background-color: rgba(0,0,0,0.2); align-self: flex-start;"></div>
          <div style="position: absolute; inset: 0; opacity: 0.15; background-image: radial-gradient(${p.patternColor} 1px, transparent 0); background-size: 10px 10px;"></div>
          <span style="font-family: var(--font-italiana); font-size: 8px; color: ${p.patternColor}; text-align: center; letter-spacing: 1px;">O</span>
        </div>
      `;
    } else {
      graphicHtml = `
        <div class="product-mats-layout">
          <div class="product-mats-top">
            <div class="product-mat-driver">
              ${renderMatSvg("driver", p.primaryColor, p.patternColor)}
            </div>
            <div class="product-mat-passenger">
              ${renderMatSvg("passenger", p.primaryColor, p.patternColor)}
            </div>
          </div>
          <div class="product-mats-bottom">
            <div class="product-mat-rear">
              ${renderMatSvg("rear", p.primaryColor, p.patternColor)}
            </div>
            <div class="product-mat-rear">
              ${renderMatSvg("rear", p.primaryColor, p.patternColor)}
            </div>
          </div>
        </div>
      `;
    }

    card.innerHTML = `
      <div class="product-image-container">
        ${graphicHtml}
        <div class="card-overlay-gradient"></div>
        <div class="card-info-box">
          <div class="label label-muted product-tag">${p.tag}</div>
          <div class="product-title-row">
            <h3 class="serif product-title">${p.name}</h3>
            <div class="product-prices">
              <span class="price-original">${p.originalPrice > p.currentPrice ? `€${p.originalPrice}` : ''}</span>
              <span class="price-current">€${p.currentPrice}</span>
            </div>
          </div>
          <div style="font-size: 10px; color: var(--color-brass); margin-top: 4px; font-weight: 500;">
            ${carText}
          </div>
        </div>
      </div>
    `;

    productsListContainer.appendChild(card);
  });
}

// Bind tabs for selecting collections
function setupCollectionFilters() {
  const tabs = document.querySelectorAll(".collection-filter-btn");
  tabs.forEach(tab => {
    tab.addEventListener("click", (e) => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      
      const filter = tab.getAttribute("data-collection");
      renderProductsByCollection(filter);
    });
  });
}

// Setup Fit Explainer Tabs
function setupFitExplainerTabs() {
  const tabs = document.querySelectorAll(".fit-tab");
  const contents = document.querySelectorAll(".fit-tab-content");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      contents.forEach(c => c.classList.remove("active"));

      tab.classList.add("active");
      const fit = tab.getAttribute("data-fit");
      document.getElementById(`fit-content-${fit}`).classList.add("active");
      
      currentFitType = fit;
      if (selectedCar) {
        selectedCar.fit = fit;
        localStorage.setItem("roqi_style_selected_car", JSON.stringify(selectedCar));
        applyCarAnnotation();
      }
    });
  });
}

// Setup AI Preview Simulator
function setupAiPreviewSimulator() {
  const selectDesign = document.getElementById("ai-mat-select");
  const renderBtn = document.getElementById("ai-render-btn");
  const previewBox = document.getElementById("ai-preview-window-canvas");

  if (!selectDesign || !renderBtn || !previewBox) return;

  selectDesign.innerHTML = "";
  products.filter(p => p.collection !== "PhoneCases").forEach(p => {
    const opt = document.createElement("option");
    opt.value = p.id;
    opt.textContent = `${p.name} (${p.collectionAr})`;
    selectDesign.appendChild(opt);
  });

  renderBtn.addEventListener("click", () => {
    const prodId = selectDesign.value;
    const prod = products.find(p => p.id === prodId);
    if (!prod) return;

    renderBtn.textContent = "جاري رسم المعاينة بالذكاء الاصطناعي...";
    renderBtn.disabled = true;

    setTimeout(() => {
      previewBox.innerHTML = `
        <div style="position: absolute; inset:0; background: linear-gradient(rgba(20,15,10,0.85), rgba(27,22,17,0.95)); border-radius: 4px; overflow:hidden;">
          <div style="position: absolute; top: 15%; right: 25%; width: 25px; height: 75px; background: #333; border: 2px solid #555; transform: skewY(-10deg); border-radius:3px; box-shadow: 2px 2px 10px rgba(0,0,0,0.5);"></div>
          <div style="position: absolute; top: 25%; right: 45%; width: 35px; height: 50px; background: #333; border: 2px solid #555; transform: skewY(-10deg); border-radius:3px; box-shadow: 2px 2px 10px rgba(0,0,0,0.5);"></div>
          
          <div style="position: absolute; bottom: 0; left: 10%; right: 10%; height: 60%; transform: perspective(200px) rotateX(40deg); transform-origin: bottom; background-color: ${prod.primaryColor}; border: 6px solid ${prod.patternColor}; border-bottom-width:12px; border-radius: 8px; box-shadow: 0 -15px 40px rgba(0,0,0,0.6); overflow:hidden;">
            <div style="position: absolute; inset:0; opacity:0.25; background-image: radial-gradient(${prod.patternColor} 2px, transparent 0); background-size: 15px 15px;"></div>
            <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%) rotate(45deg); width: 60px; height: 60px; border: 2px solid ${prod.patternColor}; display:flex; align-items:center; justify-content:center;">
              <div style="width: 25px; height: 25px; background-color: ${prod.patternColor}; border-radius:50%;"></div>
            </div>
            <div style="position: absolute; top:0; left:0; right:0; height:8px; background: repeating-linear-gradient(90deg, ${prod.patternColor}, ${prod.patternColor} 3px, transparent 3px, transparent 6px);"></div>
            <div style="position: absolute; bottom:0; left:0; right:0; height:8px; background: repeating-linear-gradient(90deg, ${prod.patternColor}, ${prod.patternColor} 3px, transparent 3px, transparent 6px);"></div>
          </div>
          
          <div style="position: absolute; top:0; left:0; width: 15%; height: 100%; background: linear-gradient(to right, #0a0806, transparent);"></div>
          <div style="position: absolute; inset:0; background: linear-gradient(to bottom, #000, transparent 40%); pointer-events:none;"></div>
          <div style="position: absolute; bottom: 5px; right: 5px; background: var(--color-brass-alpha20); color: var(--color-brass-light); padding: 4px 10px; font-size: 10px; font-weight: 500; border-radius:3px; letter-spacing:1px; z-index:30;">PREVIEW REAL-TIME</div>
        </div>
      `;
      renderBtn.textContent = "تحديث المعاينة 🔄";
      renderBtn.disabled = false;
    }, 800);
  });
}

// Setup Contact Choice Drawer/Modal
function setupContactDrawer() {
  if (!contactCloseBtn || !contactDrawerPanel || !contactBackdrop) return;

  const closeDrawer = () => {
    contactDrawerPanel.classList.remove("active");
    contactBackdrop.classList.remove("active");
    document.body.style.overflow = "";
  };

  contactCloseBtn.addEventListener("click", closeDrawer);
  contactBackdrop.addEventListener("click", closeDrawer);
  
  const handle = document.getElementById("drawer-mobile-handle-trigger");
  if (handle) {
    handle.addEventListener("click", closeDrawer);
  }
}

// Open Contact choice modal with product information
function openOrderModal(productId) {
  const prod = products.find(p => p.id === productId);
  if (!prod) return;

  const isCase = prod.collection === "PhoneCases";
  const carText = isCase ? "أغطية الهواتف" : (selectedCar ? `${selectedCar.make} - ${selectedCar.model} (${selectedCar.fit === "v1" ? "دواسة معلقة V1" : (selectedCar.fit === "v2" ? "دواسة أرضية V2" : "مخصص")})` : "يرجى تحديد تفاصيل السيارة لاحقاً");

  // Populate title
  contactProductTitle.textContent = prod.name;
  
  // Populate graphic thumbnail
  if (isCase) {
    contactMatPreviewBox.innerHTML = `
      <div style="width: 100%; height: 100%; background-color: ${prod.primaryColor}; border: 3px solid ${prod.patternColor}; display: flex; align-items: center; justify-content: center; overflow:hidden;">
        <span style="font-family: var(--font-italiana); font-size: 10px; color: ${prod.patternColor}; font-weight: bold;">O</span>
      </div>
    `;
  } else {
    contactMatPreviewBox.innerHTML = renderMatSvg("driver", prod.primaryColor, prod.patternColor);
  }

  // Pre-filled Arabic text message to send via chat
  const prefilledMessage = `مرحباً رُقي ستايل، أود طلب تفصيل سجاد سيارات مخصص بنقشة: ${prod.name} (${prod.collectionAr}). معلومات سيارتي: ${carText}.`;
  const encodedText = encodeURIComponent(prefilledMessage);

  // Update button links
  whatsappOrderBtn.href = `${whatsappBaseUrl}?text=${encodedText}`;
  instagramOrderBtn.href = `${instagramBaseUrl}?text=${encodedText}`; // Or fallback to base profile if ig.me text isn't supported

  // Toggle active styling
  contactDrawerPanel.classList.add("active");
  contactBackdrop.classList.add("active");
  document.body.style.overflow = "hidden";
}

// Setup FAQ Accordion Toggles
function setupFaqAccordion() {
  document.querySelectorAll(".faq-trigger").forEach(trigger => {
    trigger.addEventListener("click", (e) => {
      const button = e.currentTarget;
      const faqItem = button.parentNode;
      const faqContent = faqItem.querySelector(".faq-content");
      const isExpanded = button.getAttribute("aria-expanded") === "true";

      document.querySelectorAll(".faq-item").forEach(item => {
        if (item !== faqItem) {
          item.classList.remove("active");
          const otherTrigger = item.querySelector(".faq-trigger");
          if (otherTrigger) otherTrigger.setAttribute("aria-expanded", "false");
          const otherContent = item.querySelector(".faq-content");
          if (otherContent) otherContent.style.maxHeight = "0";
        }
      });

      if (isExpanded) {
        button.setAttribute("aria-expanded", "false");
        faqItem.classList.remove("active");
        faqContent.style.maxHeight = "0";
      } else {
        button.setAttribute("aria-expanded", "true");
        faqItem.classList.add("active");
        faqContent.style.maxHeight = `${faqContent.scrollHeight}px`;
      }
    });
  });
}
