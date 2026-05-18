'use strict';

// Initialisation AOS
if (window.AOS) {
  AOS.init({ once: true, duration: 600, offset: 60 });
}

// Header scroll effect
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header?.classList.add('scrolled');
  } else {
    header?.classList.remove('scrolled');
  }
});

// Mobile menu
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const hamburgerSpans = menuBtn?.querySelectorAll('span');

function setMobileMenu(open) {
  if (!mobileMenu || !menuBtn) return;
  mobileMenu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  if (hamburgerSpans) {
    if (open) {
      hamburgerSpans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      hamburgerSpans[1].style.opacity = '0';
      hamburgerSpans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      hamburgerSpans[0].style.transform = 'none';
      hamburgerSpans[1].style.opacity = '1';
      hamburgerSpans[2].style.transform = 'none';
    }
  }
}

function closeMobileMenu() {
  setMobileMenu(false);
}

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => setMobileMenu(!mobileMenu.classList.contains('open')));
  mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMobileMenu));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMobileMenu(); });
  document.addEventListener('click', (e) => {
    if (!mobileMenu.contains(e.target) && !menuBtn.contains(e.target) && mobileMenu.classList.contains('open')) {
      closeMobileMenu();
    }
  });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ============================================
// PRODUITS POUR HOMMES - CHAÎNES & BRACELETS DIAMANT
// Prix entre 5 000 et 7 000 FCFA
// ============================================

const produits = [
  // CHAÎNES AVEC DIAMANTS (images 1 à 14) - Prix entre 5 000 et 7 000 FCFA
  { id: 1, nom: "Chaîne Miami Cuban", categorie: "chaine", prix: "7 000 FCFA", image: "image/1.jpg", description: "Chaîne Miami Cuban en or avec diamant" },
  { id: 2, nom: "Chaîne Figaro", categorie: "chaine", prix: "6 500 FCFA", image: "image/2.jpg", description: "Chaîne Figaro italienne diamantée" },
  { id: 3, nom: "Chaîne Rolo", categorie: "chaine", prix: "5 500 FCFA", image: "image/3.jpg", description: "Chaîne Rolo avec diamant" },
  { id: 4, nom: "Chaîne Curb", categorie: "chaine", prix: "6 000 FCFA", image: "image/4.jpg", description: "Chaîne Curb maille large diamant" },
  { id: 5, nom: "Chaîne Singapore", categorie: "chaine", prix: "5 800 FCFA", image: "image/5.jpg", description: "Chaîne Singapore torsadée diamant" },
  { id: 6, nom: "Chaîne Franco", categorie: "chaine", prix: "6 800 FCFA", image: "image/6.jpg", description: "Chaîne Franco cubaine diamant" },
  { id: 7, nom: "Chaîne Wheat", categorie: "chaine", prix: "5 200 FCFA", image: "image/7.jpg", description: "Chaîne Wheat tresse diamant" },
  { id: 8, nom: "Chaîne Omega", categorie: "chaine", prix: "7 000 FCFA", image: "image/8.jpg", description: "Chaîne Omega plate diamantée" },
  { id: 9, nom: "Chaîne Snake", categorie: "chaine", prix: "5 500 FCFA", image: "image/9.jpg", description: "Chaîne Snake souple diamant" },
  { id: 10, nom: "Chaîne Ball", categorie: "chaine", prix: "6 200 FCFA", image: "image/10.jpg", description: "Chaîne Ball avec perles diamant" },
  { id: 11, nom: "Chaîne Rope", categorie: "chaine", prix: "6 500 FCFA", image: "image/11.jpg", description: "Chaîne Rope torsadée diamant" },
  { id: 12, nom: "Chaîne Anchor", categorie: "chaine", prix: "5 800 FCFA", image: "image/12.jpg", description: "Chaîne Anchor maille ancre diamant" },
  { id: 13, nom: "Chaîne Byzantine", categorie: "chaine", prix: "7 000 FCFA", image: "image/13.jpg", description: "Chaîne Byzantine entrelacée diamant" },
  { id: 14, nom: "Chaîne Herringbone", categorie: "chaine", prix: "6 300 FCFA", image: "image/14.jpg", description: "Chaîne Herringbone poisson diamant" },
  
  // BRACELETS DIAMANT (images 15, 16, 17)
  { id: 15, nom: "Bracelet Miami Cuban", categorie: "bracelet", prix: "7 000 FCFA", image: "image/15.jpg", description: "Bracelet Miami Cuban diamanté pour homme" },
  { id: 16, nom: "Bracelet Figaro", categorie: "bracelet", prix: "6 500 FCFA", image: "image/16.jpg", description: "Bracelet Figaro avec diamants" },
  { id: 17, nom: "Bracelet Curb", categorie: "bracelet", prix: "6 000 FCFA", image: "image/17.jpg", description: "Bracelet Curb maille large diamant" }
];

// Génération des produits dans la grille
const collectionGrid = document.getElementById('collection-grid');
let currentFilter = 'all';

function renderProducts(filter = 'all') {
  if (!collectionGrid) return;
  
  let filtered = produits;
  if (filter === 'chaine') {
    filtered = produits.filter(p => p.categorie === 'chaine');
  } else if (filter === 'bracelet') {
    filtered = produits.filter(p => p.categorie === 'bracelet');
  } else {
    filtered = produits;
  }
  
  collectionGrid.innerHTML = filtered.map(produit => `
    <div class="product-card" data-category="${produit.categorie}">
      <div class="product-img">
        <img src="${produit.image}" alt="${produit.nom}" loading="lazy" onerror="this.src='https://placehold.co/400x400/fef3c7/92400e?text=${encodeURIComponent(produit.nom)}'">
        <div class="product-overlay">
          <a href="https://wa.me/24177474264?text=Bonjour%20Lano%20Shop%2C%20je%20souhaite%20commander%20le%20${encodeURIComponent(produit.nom)}%20au%20prix%20de%20${produit.prix}" target="_blank">
            Commander <i class="fab fa-whatsapp"></i>
          </a>
        </div>
      </div>
      <div class="product-info">
        <h3 class="product-title">${produit.nom}</h3>
        <div class="product-price">${produit.prix}</div>
        <div class="product-category">${produit.categorie === 'chaine' ? 'Chaîne' : 'Bracelet'} Diamant</div>
      </div>
    </div>
  `).join('');
}

// Filtres
const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderProducts(currentFilter);
  });
});

// Rendu initial
renderProducts();

// Rotation des images du hero
const heroImages = Array.from({ length: 17 }, (_, i) => `image/${i + 1}.jpg`);
let heroImageIndex = 0;
const heroImg = document.getElementById('hero-img');

if (heroImg) {
  setInterval(() => {
    heroImageIndex = (heroImageIndex + 1) % heroImages.length;
    heroImg.style.opacity = '0.5';
    setTimeout(() => {
      heroImg.src = heroImages[heroImageIndex];
      heroImg.style.opacity = '1';
    }, 200);
  }, 5000);
}

// Form validation
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    const name = this.querySelector('input[name="nom"]')?.value.trim();
    const email = this.querySelector('input[name="email"]')?.value.trim();
    const message = this.querySelector('textarea[name="message"]')?.value.trim();
    
    if (!name) {
      e.preventDefault();
      alert('Veuillez entrer votre nom');
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      e.preventDefault();
      alert('Veuillez entrer un email valide');
      return;
    }
    if (!message) {
      e.preventDefault();
      alert('Veuillez entrer votre message');
      return;
    }
  });
}

console.log('Lino Shop - Bijoux pour Hommes chargé avec succès ✨');