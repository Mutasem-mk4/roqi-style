// Complete Products Database containing all 27 mat designs + 4 phone cases
const products = [
  { id: "royal-red", name: "سجاد رُقي الأحمر الملكي (Royal Red)", collection: "Mats", collectionAr: "الأحمر الملكي", currentPrice: 70, originalPrice: 100, image: "/royal-red.jpg", tag: "الأكثر مبيعاً" },
  { id: "royal-blue", name: "سجاد رُقي الأزرق الملكي (Royal Blue)", collection: "Mats", collectionAr: "الأزرق الملكي", currentPrice: 70, originalPrice: 100, image: "/royal-blue.jpg", tag: "جديد" },
  { id: "luxury-black", name: "سجاد رُقي الأسود الفاخر (Luxury Black)", collection: "Mats", collectionAr: "الأسود الفاخر", currentPrice: 70, originalPrice: 100, image: "/luxury-black.jpg", tag: "الأكثر مبيعاً" },
  { id: "classic-brown", name: "سجاد رُقي البني الكلاسيكي (Classic Brown)", collection: "Mats", collectionAr: "البني الكلاسيكي", currentPrice: 70, originalPrice: 100, image: "/classic-brown.jpg", tag: "كلاسيك" },
  { id: "rose-pink", name: "سجاد رُقي الوردي المخملي (Rose Pink)", collection: "Mats", collectionAr: "الوردي المخملي", currentPrice: 70, originalPrice: 100, image: "/rose-pink.jpg", tag: "جديد" }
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
  setupFitExplainerTabs();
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
      renderAllProducts();
    });
  }

  renderAllProducts();
}

// Render Products
function renderAllProducts() {
  if (!productsListContainer) return;
  productsListContainer.innerHTML = "";

  products.forEach(p => {
    const card = document.createElement("a");
    card.className = "product-card";
    card.href = "#";
    
    // Clicking product opens the contact drawer/modal directly
    card.addEventListener("click", (e) => {
      e.preventDefault();
      openOrderModal(p.id);
    });

    const carText = selectedCar 
      ? `تفصيل مخصص لسيارة ${selectedCar.make}` 
      : `تفصيل ليزري دقيق (${currentFitType === "v1" ? "مقاس V1" : (currentFitType === "v2" ? "مقاس V2" : "مخصص")})`;

    const graphicHtml = `
      <img src="${p.image}" alt="${p.name}" class="product-card-img" style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s var(--ease-editorial);" />
    `;

    card.innerHTML = `
      <div class="product-image-container">
        ${graphicHtml}
        <div class="card-overlay-gradient"></div>
        <div class="card-info-box">
          <div class="label label-muted product-tag">${p.tag}</div>
          <div class="product-title-row">
            <h3 class="serif product-title" style="font-size: 20px; line-height: 1.2;">${p.name}</h3>
            <div class="product-prices">
              <span class="price-original">${p.originalPrice > p.currentPrice ? `${p.originalPrice} د.أ` : ''}</span>
              <span class="price-current" style="font-size: 20px;">${p.currentPrice} د.أ</span>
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

  const carText = selectedCar 
    ? `${selectedCar.make} - ${selectedCar.model} (${selectedCar.fit === "v1" ? "دواسة معلقة V1" : (selectedCar.fit === "v2" ? "دواسة أرضية V2" : "مخصص")})` 
    : "يرجى تحديد تفاصيل السيارة لاحقاً";

  // Populate title
  contactProductTitle.textContent = prod.name;
  
  // Populate graphic thumbnail
  contactMatPreviewBox.innerHTML = `
    <img src="${prod.image}" alt="${prod.name}" style="width: 100%; height: 100%; object-fit: cover;" />
  `;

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
