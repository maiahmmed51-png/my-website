// Sample cars data - أنواع سيارات حقيقية من جميع أنحاء العالم مع أسعار واقعية
const carsData = [
  {
    id: 1,
    brand: 'tesla',
    name: 'Tesla Model S Plaid 2024',
    year: 2024,
    price: 220000,
    mileage: 0,
    fuel: 'كهربائي',
    transmission: 'أوتوماتيك',
    image: 'https://images.unsplash.com/photo-1516987723245-1f420868e838?w=400&h=300&fit=crop'
  },
  {
    id: 2,
    brand: 'bmw',
    name: 'BMW iX M60 2024',
    year: 2024,
    price: 195000,
    mileage: 0,
    fuel: 'كهربائي',
    transmission: 'أوتوماتيك',
    image: 'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=400&h=300&fit=crop'
  },
  {
    id: 3,
    brand: 'mercedes',
    name: 'Mercedes-AMG EQS 2024',
    year: 2024,
    price: 230000,
    mileage: 0,
    fuel: 'كهربائي',
    transmission: 'أوتوماتيك',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400&h=300&fit=crop'
  },
  {
    id: 4,
    brand: 'porsche',
    name: 'Porsche 911 Turbo 2023',
    year: 2023,
    price: 280000,
    mileage: 8000,
    fuel: 'بنزين',
    transmission: 'أوتوماتيك',
    image: 'https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=400&h=300&fit=crop'
  },
  {
    id: 5,
    brand: 'lambo',
    name: 'Lamborghini Urus 2023',
    year: 2023,
    price: 320000,
    mileage: 5000,
    fuel: 'بنزين',
    transmission: 'أوتوماتيك',
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=400&h=300&fit=crop'
  },
  {
    id: 6,
    brand: 'toyota',
    name: 'Toyota GR Supra 2024',
    year: 2024,
    price: 125000,
    mileage: 0,
    fuel: 'بنزين',
    transmission: 'أوتوماتيك',
    image: 'https://images.unsplash.com/photo-1629287388714-37cdc690dac9?w=400&h=300&fit=crop'
  },
  {
    id: 7,
    brand: 'ferrari',
    name: 'Ferrari F8 Tributo 2023',
    year: 2023,
    price: 450000,
    mileage: 3000,
    fuel: 'بنزين',
    transmission: 'أوتوماتيك',
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400&h=300&fit=crop'
  },
  {
    id: 8,
    brand: 'audi',
    name: 'Audi RS e-tron GT 2024',
    year: 2024,
    price: 185000,
    mileage: 0,
    fuel: 'كهربائي',
    transmission: 'أوتوماتيك',
    image: 'https://images.unsplash.com/photo-1606611013016-969c19d4543c?w=400&h=300&fit=crop'
  },
  {
    id: 9,
    brand: 'maserati',
    name: 'Maserati MC20 2023',
    year: 2023,
    price: 380000,
    mileage: 2000,
    fuel: 'بنزين',
    transmission: 'أوتوماتيك',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b83ad38?w=400&h=300&fit=crop'
  },
  {
    id: 10,
    brand: 'jaguar',
    name: 'Jaguar I-PACE 2024',
    year: 2024,
    price: 95000,
    mileage: 0,
    fuel: 'كهربائي',
    transmission: 'أوتوماتيك',
    image: 'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=400&h=300&fit=crop'
  },
  {
    id: 11,
    brand: 'bentley',
    name: 'Bentley Continental GT 2023',
    year: 2023,
    price: 350000,
    mileage: 6000,
    fuel: 'بنزين',
    transmission: 'أوتوماتيك',
    image: 'https://images.unsplash.com/photo-1567818735868-e71b99932e29?w=400&h=300&fit=crop'
  },
  {
    id: 12,
    brand: 'rolls',
    name: 'Rolls-Royce Ghost 2023',
    year: 2023,
    price: 550000,
    mileage: 4000,
    fuel: 'بنزين',
    transmission: 'أوتوماتيك',
    image: 'https://images.unsplash.com/photo-1609708536965-5286bae4eeda?w=400&h=300&fit=crop'
  }
];

let allCars = [...carsData];
let currentFilter = '';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  displayCars(carsData);
  setupEventListeners();
});

// Display cars in grid
function displayCars(cars) {
  const carsGrid = document.getElementById('carsGrid');
  carsGrid.innerHTML = '';

  if (cars.length === 0) {
    carsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: #666;">لم يتم العثور على سيارات</p>';
    return;
  }

  cars.forEach((car, index) => {
    const carCard = document.createElement('div');
    carCard.className = 'car-card';
    
    // Fallback image colors for each car
    const colors = [
      'linear-gradient(135deg, #FF6B6B 0%, #ee5a6f 100%)',
      'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)',
      'linear-gradient(135deg, #45B7D1 0%, #2E86AB 100%)',
      'linear-gradient(135deg, #F7B32B 0%, #FF8C42 100%)',
      'linear-gradient(135deg, #A8D8EA 0%, #7FDBCA 100%)',
      'linear-gradient(135deg, #FF9A9E 0%, #FAD0C4 100%)'
    ];
    
    const bgColor = colors[index % colors.length];
    
    carCard.innerHTML = `
      <div class="car-image" style="background-image: url('${car.image}'); background-color: ${bgColor}; background-size: cover; background-position: center;">
      </div>
      <div class="car-details">
        <div class="car-name">${car.name}</div>
        <div class="car-info">
          <span>السنة: ${car.year}</span>
          <span>الكيلومتراج: ${car.mileage} كم</span>
        </div>
        <div class="car-info">
          <span>الوقود: ${car.fuel}</span>
          <span>${car.transmission}</span>
        </div>
        <div class="car-price">ريال ${car.price.toLocaleString()}</div>
        <button class="car-btn" onclick="openCarModal(${car.id})">عرض التفاصيل</button>
      </div>
    `;
    carsGrid.appendChild(carCard);
  });
}

// Get emoji based on brand
function getCarEmoji(brand) {
  const emojis = {
    'tesla': '⚡',
    'bmw': '🏎️',
    'mercedes': '👑',
    'porsche': '🔥',
    'lambo': '🦁',
    'toyota': '🚙',
    'ferrari': '❤️',
    'audi': '🎯',
    'maserati': '✨',
    'jaguar': '🐆',
    'bentley': '💎',
    'rolls': '👔'
  };
  return emojis[brand] || '🚗';
}

// Filter cars
function filterCars() {
  const searchInput = document.getElementById('searchInput').value.toLowerCase();
  const brandFilter = document.getElementById('filterBrand').value;

  const filtered = carsData.filter(car => {
    const matchesSearch = car.name.toLowerCase().includes(searchInput) || 
                         car.brand.toLowerCase().includes(searchInput);
    const matchesBrand = !brandFilter || car.brand === brandFilter;
    return matchesSearch && matchesBrand;
  });

  displayCars(filtered);
  currentFilter = searchInput + brandFilter;
}

// Open car details modal
function openCarModal(carId) {
  const car = carsData.find(c => c.id === carId);
  const modal = document.getElementById('carModal');
  const modalBody = document.getElementById('modalBody');

  if (car) {
    modalBody.innerHTML = `
      <div style="text-align: center; margin-bottom: 20px;">
        <img src="${car.image}" loading="lazy" style="width: 100%; height: 300px; object-fit: cover; border-radius: 8px; margin-bottom: 20px;">
        <h2 style="color: var(--primary-color); margin-bottom: 10px;">${car.name}</h2>
        <div style="font-size: 32px; color: var(--secondary-color); margin: 20px 0; font-weight: bold;">ريال ${car.price.toLocaleString()}</div>
      </div>
      
      <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
        <h3 style="color: var(--primary-color); margin-bottom: 15px;">المواصفات</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
          <div>
            <strong>السنة:</strong> ${car.year}
          </div>
          <div>
            <strong>الكيلومتراج:</strong> ${car.mileage} كم
          </div>
          <div>
            <strong>نوع الوقود:</strong> ${car.fuel}
          </div>
          <div>
            <strong>ناقل الحركة:</strong> ${car.transmission}
          </div>
        </div>
      </div>
      
      <div style="background: #e8f4ff; padding: 15px; border-radius: 8px; margin-bottom: 20px; border-right: 4px solid var(--primary-color);">
        <h4 style="color: var(--primary-color); margin-bottom: 10px;">🔍 التفاصيل الإضافية</h4>
        <ul style="list-style: none; padding: 0;">
          <li>✓ فحص شامل 100%</li>
          <li>✓ ضمان 12 شهر</li>
          <li>✓ توصيل مجاني</li>
          <li>✓ تمويل متاح</li>
        </ul>
      </div>
      
      <button class="btn btn-primary" style="width: 100%; padding: 15px;">احجز الآن</button>
    `;
    modal.style.display = 'block';
  }
}

// Close modal
function closeModal() {
  const modal = document.getElementById('carModal');
  modal.style.display = 'none';
}

// Setup event listeners
function setupEventListeners() {
  // Search input
  const searchInput = document.getElementById('searchInput');
  searchInput.addEventListener('keyup', filterCars);
  
  // Brand filter
  const brandFilter = document.getElementById('filterBrand');
  brandFilter.addEventListener('change', filterCars);
  
  // Modal close button
  const closeBtn = document.querySelector('.close');
  closeBtn.addEventListener('click', closeModal);
  
  // Close modal when clicking outside
  const modal = document.getElementById('carModal');
  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  });

  // Search button
  const searchBtn = document.querySelector('.btn-search');
  searchBtn.addEventListener('click', filterCars);

  // Primary button in hero
  const heroBtn = document.querySelector('.hero .btn-primary');
  heroBtn.addEventListener('click', () => {
    document.getElementById('cars').scrollIntoView({ behavior: 'smooth' });
  });

  // Contact form
  const contactForm = document.querySelector('.contact-form');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('شكراً لتواصلك معنا! سيتم الرد عليك قريباً.');
    contactForm.reset();
  });

  // Smooth scroll for nav links
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href) return;

      // Create a temporary anchor to parse the full URL
      const parser = document.createElement('a');
      parser.href = link.href;

      // Determine if link points to the same page (so we can smooth-scroll), or to another page (allow navigation)
      const currentPath = window.location.pathname.replace(/\/$/, '');
      const targetPath = parser.pathname.replace(/\/$/, '');
      const isSamePage = targetPath === currentPath || targetPath === '' || targetPath === window.location.pathname.split('/').pop();

      if (parser.hash && isSamePage) {
        // in-page anchor on this page -> smooth scroll
        e.preventDefault();
        const section = document.querySelector(parser.hash);
        if (section) section.scrollIntoView({ behavior: 'smooth' });
      }
      // otherwise allow default navigation to other pages
    });
  });

  // Mobile menu toggle
  const menuToggle = document.querySelector('.menu-toggle');
  menuToggle.addEventListener('click', () => {
    const navLinks = document.querySelector('.nav-links');
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
  });
}

// Scroll-reveal animations for many elements
const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -60px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Add `reveal` class to elements we want animated and observe them
document.addEventListener('DOMContentLoaded', () => {
  const revealSelectors = ['.reveal', '.feature-card', '.car-card', '.team-member', '.testimonial-card', '.blog-card', '.value-card', '.stat', '.modal-content'];
  revealSelectors.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      if (!el.classList.contains('reveal')) el.classList.add('reveal');
      observer.observe(el);
    });
  });
});

// ======= TRANSLATION SYSTEM =======
const translations = {
  ar: {
    'hero-title': 'اكتشف سيارتك المثالية',
    'hero-subtitle': 'أكبر منصة لبيع وشراء السيارات الفاخرة والحديثة في العالم',
    'search-title': 'ابحث عن سيارتك',
    'search-placeholder': 'البحث بالعلامة التجارية أو النموذج...',
    'all-brands': 'جميع العلامات',
    'search-btn': 'بحث',
    'available-cars': 'السيارات المتاحة',
    'why-autodrive': 'لماذا اختيار AutoDrive؟',
    'low-prices': 'أسعار منخفضة',
    'low-prices-desc': 'أفضل الأسعار المضمونة في السوق',
    'safe-trusted': 'آمن وموثوق',
    'safe-trusted-desc': 'فحص كامل للسيارة قبل البيع',
    'easy-use': 'سهل الاستخدام',
    'easy-use-desc': 'تطبيق بسيط وسريع للبحث',
    'free-delivery': 'توصيل مجاني',
    'free-delivery-desc': 'نوصل سيارتك أينما تكون',
    'customer-opinions': 'آراء العملاء',
    'contact-us': 'تواصل معنا',
    'home': 'الرئيسية',
    'cars': 'السيارات',
    'services': 'الخدمات',
    'about': 'عننا',
    'blog': 'المدونة',
    'login': 'دخول'
  },
  en: {
    'hero-title': 'Discover Your Perfect Car',
    'hero-subtitle': 'The largest platform for buying and selling luxury and modern cars in the world',
    'search-title': 'Search for your car',
    'search-placeholder': 'Search by brand or model...',
    'all-brands': 'All Brands',
    'search-btn': 'Search',
    'available-cars': 'Available Cars',
    'why-autodrive': 'Why Choose AutoDrive?',
    'low-prices': 'Low Prices',
    'low-prices-desc': 'Best guaranteed prices in the market',
    'safe-trusted': 'Safe & Trusted',
    'safe-trusted-desc': 'Complete car inspection before sale',
    'easy-use': 'Easy to Use',
    'easy-use-desc': 'Simple and fast search application',
    'free-delivery': 'Free Delivery',
    'free-delivery-desc': 'We deliver your car anywhere',
    'customer-opinions': 'Customer Reviews',
    'contact-us': 'Contact Us',
    'home': 'Home',
    'cars': 'Cars',
    'services': 'Services',
    'about': 'About',
    'blog': 'Blog',
    'login': 'Login'
  },
  fr: {
    'hero-title': 'Découvrez Votre Voiture Idéale',
    'hero-subtitle': 'La plus grande plateforme d\'achat et vente de voitures de luxe et modernes au monde',
    'search-title': 'Recherchez votre voiture',
    'search-placeholder': 'Rechercher par marque ou modèle...',
    'all-brands': 'Toutes les Marques',
    'search-btn': 'Rechercher',
    'available-cars': 'Voitures Disponibles',
    'why-autodrive': 'Pourquoi Choisir AutoDrive?',
    'low-prices': 'Bas Prix',
    'low-prices-desc': 'Meilleurs prix garantis du marché',
    'safe-trusted': 'Sûr et Fiable',
    'safe-trusted-desc': 'Inspection complète avant la vente',
    'easy-use': 'Facile à Utiliser',
    'easy-use-desc': 'Application simple et rapide',
    'free-delivery': 'Livraison Gratuite',
    'free-delivery-desc': 'Nous livrons votre voiture n\'importe où',
    'customer-opinions': 'Avis des Clients',
    'contact-us': 'Nous Contacter',
    'home': 'Accueil',
    'cars': 'Voitures',
    'services': 'Services',
    'about': 'À Propos',
    'blog': 'Blog',
    'login': 'Connexion'
  },
  es: {
    'hero-title': 'Descubre Tu Auto Perfecto',
    'hero-subtitle': 'La mayor plataforma de compra y venta de autos de lujo y modernos del mundo',
    'search-title': 'Busca tu auto',
    'search-placeholder': 'Buscar por marca o modelo...',
    'all-brands': 'Todas las Marcas',
    'search-btn': 'Buscar',
    'available-cars': 'Autos Disponibles',
    'why-autodrive': '¿Por Qué Elegir AutoDrive?',
    'low-prices': 'Precios Bajos',
    'low-prices-desc': 'Mejores precios garantizados del mercado',
    'safe-trusted': 'Seguro y Confiable',
    'safe-trusted-desc': 'Inspección completa antes de la venta',
    'easy-use': 'Fácil de Usar',
    'easy-use-desc': 'Aplicación simple y rápida',
    'free-delivery': 'Entrega Gratuita',
    'free-delivery-desc': 'Entregamos tu auto en cualquier lugar',
    'customer-opinions': 'Opiniones de Clientes',
    'contact-us': 'Contáctenos',
    'home': 'Inicio',
    'cars': 'Autos',
    'services': 'Servicios',
    'about': 'Acerca de',
    'blog': 'Blog',
    'login': 'Iniciar Sesión'
  },
  de: {
    'hero-title': 'Entdecke dein perfektes Auto',
    'hero-subtitle': 'Die größte Plattform zum Kauf und Verkauf von Luxus- und modernen Autos der Welt',
    'search-title': 'Suche dein Auto',
    'search-placeholder': 'Nach Marke oder Modell suchen...',
    'all-brands': 'Alle Marken',
    'search-btn': 'Suchen',
    'available-cars': 'Verfügbare Autos',
    'why-autodrive': 'Warum AutoDrive wählen?',
    'low-prices': 'Niedrige Preise',
    'low-prices-desc': 'Beste garantierte Marktpreise',
    'safe-trusted': 'Sicher und Zuverlässig',
    'safe-trusted-desc': 'Vollständige Autokontrolle vor dem Verkauf',
    'easy-use': 'Einfach zu bedienen',
    'easy-use-desc': 'Einfache und schnelle Suche',
    'free-delivery': 'Kostenlose Lieferung',
    'free-delivery-desc': 'Wir liefern dein Auto überall hin',
    'customer-opinions': 'Kundenmeinungen',
    'contact-us': 'Kontaktieren Sie uns',
    'home': 'Startseite',
    'cars': 'Autos',
    'services': 'Services',
    'about': 'Über uns',
    'blog': 'Blog',
    'login': 'Anmelden'
  },
  zh: {
    'hero-title': '发现你的完美车',
    'hero-subtitle': '世界上最大的豪华和现代汽车买卖平台',
    'search-title': '搜索你的汽车',
    'search-placeholder': '按品牌或型号搜索...',
    'all-brands': '所有品牌',
    'search-btn': '搜索',
    'available-cars': '可用汽车',
    'why-autodrive': '为什么选择AutoDrive?',
    'low-prices': '低价格',
    'low-prices-desc': '市场最佳保证价格',
    'safe-trusted': '安全可靠',
    'safe-trusted-desc': '销售前完整的汽车检查',
    'easy-use': '易于使用',
    'easy-use-desc': '简单快速的搜索应用',
    'free-delivery': '免费配送',
    'free-delivery-desc': '我们将您的汽车送到任何地方',
    'customer-opinions': '客户评论',
    'contact-us': '联系我们',
    'home': '首页',
    'cars': '汽车',
    'services': '服务',
    'about': '关于',
    'blog': '博客',
    'login': '登录'
  }
};

// Current language
let currentLanguage = localStorage.getItem('language') || 'ar';

// Translation function
function translate(key) {
  if (translations[currentLanguage] && translations[currentLanguage][key]) {
    return translations[currentLanguage][key];
  }
  return translations['ar'][key] || key;
}

// Set language
function setLanguage(lang) {
  currentLanguage = lang;
  localStorage.setItem('language', lang);
  
  // Set document direction
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = lang;
  
// Update all translatable elements
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.getAttribute('data-i18n');
    element.textContent = translate(key);
  });
  
  // Update placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
    const key = element.getAttribute('data-i18n-placeholder');
    element.placeholder = translate(key);
  });
  
  // Reload page to apply changes
  location.reload();
}

// Setup language selector
document.addEventListener('DOMContentLoaded', () => {
  const languageSelector = document.getElementById('languageSelector');
  if (languageSelector) {
    languageSelector.value = currentLanguage;
    languageSelector.addEventListener('change', (e) => {
      setLanguage(e.target.value);
    });
  }
  
  // Set initial direction
  document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = currentLanguage;
});

// If a language selector is missing on the page, inject one into the navbar
function injectLanguageSelector() {
  if (document.getElementById('languageSelector')) return;
  const navContainer = document.querySelector('.navbar .container');
  if (!navContainer) return;

  // Create wrapper
  const select = document.createElement('select');
  select.id = 'languageSelector';
  select.style.marginLeft = '12px';
  select.style.padding = '6px 8px';
  select.style.borderRadius = '6px';
  select.style.border = '1px solid rgba(255,255,255,0.1)';
  select.style.background = 'rgba(255,255,255,0.06)';
  select.style.color = 'white';
  select.style.fontWeight = '600';

  const languages = [
    { code: 'ar', label: 'العربية' },
    { code: 'en', label: 'English' },
    { code: 'fr', label: 'Français' },
    { code: 'es', label: 'Español' },
    { code: 'de', label: 'Deutsch' },
    { code: 'zh', label: '中文' }
  ];

  languages.forEach(lang => {
    const opt = document.createElement('option');
    opt.value = lang.code;
    opt.textContent = lang.label;
    select.appendChild(opt);
  });

  select.value = currentLanguage;
  select.addEventListener('change', (e) => setLanguage(e.target.value));

  // Append to navbar container (right side)
  // Try to append near logo or nav-links
  const navLinks = navContainer.querySelector('.nav-links');
  if (navLinks) {
    navLinks.appendChild(select);
  } else {
    navContainer.appendChild(select);
  }
}

// Inject on load (after DOM ready)
document.addEventListener('DOMContentLoaded', injectLanguageSelector);
