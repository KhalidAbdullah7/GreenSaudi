// Interactive logic for GreenArabia Platform

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initNavbar();
    initScrollAnimations();
    initMapInteractions();
    initPlantExplorer();
    initCalendar();
});

// --- Particles Background ---
function initParticles() {
    const container = document.getElementById('bgParticles');
    const particleCount = window.innerWidth > 768 ? 30 : 15;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';

        // Randomize size, position and animation duration
        const size = Math.random() * 8 + 2;
        const posX = Math.random() * 100;
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 15;

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${posX}%`;
        particle.style.bottom = `-${size}px`;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${delay}s`;

        container.appendChild(particle);
    }
}

// --- Floating Leaves Hero Animation ---
function createLeaves() {
    const container = document.getElementById('floatingLeaves');
    if (!container) return;
    // Implement if desired, skipped for brevity, using particles instead for overall effect
}

// --- Navbar & Scroll ---
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const links = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');

        // Animate hamburger to X
        const spans = hamburger.querySelectorAll('span');
        if (navLinks.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Active link highlight
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section');

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });
}

function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.insight-card, .section-header');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(el);
    });
}

// --- Region Explorer (Map + Cards) ---
function initMapInteractions() {
    const mapRegions = document.querySelectorAll('.map-region');
    const tooltip = document.getElementById('mapTooltip');
    const svgMap = document.getElementById('saudiMap');
    const grid = document.getElementById('regionsGrid');

    // Populate Region Cards
    populateRegionCards(grid);

    // Map Hover Effects
    mapRegions.forEach(region => {
        region.addEventListener('mousemove', (e) => {
            const regionId = region.getAttribute('data-region');
            const data = regionsData.find(r => r.id === regionId);

            if (data) {
                tooltip.innerHTML = `
          <h4>${data.name}</h4>
          <p>${data.climate}</p>
        `;

                // Position tooltip
                const rect = svgMap.getBoundingClientRect();
                tooltip.style.left = `${e.clientX - rect.left}px`;
                tooltip.style.top = `${e.clientY - rect.top}px`;
                tooltip.style.opacity = '1';
            }
        });

        region.addEventListener('mouseleave', () => {
            tooltip.style.opacity = '0';
        });

        // Click linkage Map -> Card
        region.addEventListener('click', () => {
            const regionId = region.getAttribute('data-region');
            activateRegion(regionId);
        });
    });
}

function populateRegionCards(container) {
    container.innerHTML = '';

    regionsData.forEach(region => {
        const card = document.createElement('div');
        card.className = 'region-card';
        card.id = `card-${region.id}`;

        let sigPlantsHtml = region.signaturePlants.map(p =>
            `<span class="plant-tag signature">⭐ ${p}</span>`
        ).join('');

        let otherPlantsHtml = region.otherPlants.slice(0, 3).map(p =>
            `<span class="plant-tag">${p}</span>`
        ).join('');

        card.innerHTML = `
      <div class="region-card-header">
        <h3 class="region-card-title">${region.name}</h3>
        <span class="region-climate">${region.climate}</span>
      </div>
      <p class="region-card-desc">${region.description}</p>
      <div class="region-card-plants">
        ${sigPlantsHtml}
        ${otherPlantsHtml}
      </div>
    `;

        card.addEventListener('click', () => {
            activateRegion(region.id);
        });

        container.appendChild(card);
    });
}

function activateRegion(regionId) {
    // Reset all
    document.querySelectorAll('.map-region, .region-card').forEach(el => {
        el.classList.remove('active');
    });

    // Activate selected
    const mapRegion = document.getElementById(`map${regionId.charAt(0).toUpperCase() + regionId.slice(1)}`);
    const card = document.getElementById(`card-${regionId}`);

    if (mapRegion) mapRegion.classList.add('active');

    if (card) {
        card.classList.add('active');

        // Scroll card into view smoothly within container
        const grid = document.getElementById('regionsGrid');
        const scrollPos = card.offsetTop - grid.offsetTop;
        grid.scrollTo({
            top: scrollPos,
            behavior: 'smooth'
        });
    }
}

// --- Plant Explorer ---
function initPlantExplorer() {
    const grid = document.getElementById('plantsGrid');
    const filters = document.querySelectorAll('.filter-btn');
    const modal = document.getElementById('modalOverlay');
    const closeBtn = document.getElementById('modalClose');

    // Initial render
    renderPlants(plantsData);

    // Filters
    filters.forEach(btn => {
        btn.addEventListener('click', () => {
            filters.forEach(f => f.classList.remove('active'));
            btn.classList.add('active');

            const type = btn.getAttribute('data-filter');
            if (type === 'all') {
                renderPlants(plantsData);
            } else {
                const filtered = plantsData.filter(p => p.type === type);
                renderPlants(filtered);
            }
        });
    });

    // Modal close
    closeBtn.addEventListener('click', () => closeModal());
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });
}

function renderPlants(plants) {
    const grid = document.getElementById('plantsGrid');
    grid.innerHTML = '';

    plants.forEach((plant, index) => {
        const card = document.createElement('div');
        card.className = 'plant-card';
        card.style.animation = `fadeInUp 0.5s ease ${index * 0.1}s forwards`;
        card.style.opacity = '0';

        card.innerHTML = `
      <div class="plant-card-img-wrap">
        <span class="plant-card-emoji">${plant.emoji}</span>
      </div>
      <div class="plant-card-content">
        <span class="plant-card-type">${plant.type}</span>
        <h3 class="plant-card-title">${plant.name}</h3>
        <span class="plant-card-scientific">${plant.scientific}</span>
        <p class="plant-card-desc">${plant.description.substring(0, 100)}...</p>
        <div class="plant-regions">
          ${plant.primaryRegions.slice(0, 3).map(r => `<span class="plant-region-tag">${r}</span>`).join('')}
        </div>
      </div>
    `;

        card.addEventListener('click', () => openPlantModal(plant));
        grid.appendChild(card);
    });
}

function openPlantModal(plant) {
    const modal = document.getElementById('modalOverlay');
    const content = document.getElementById('modalContent');

    document.body.style.overflow = 'hidden'; // Prevent background scroll

    content.innerHTML = `
    <div class="modal-content-inner">
      <div class="modal-sidebar">
        <div class="modal-emoji">${plant.emoji}</div>
        <h2 class="modal-title">${plant.name}</h2>
        <div class="modal-scientific">${plant.scientific}</div>
        
        <div class="modal-quick-stats">
          <div class="quick-stat">
            <span class="quick-stat-label">Classification</span>
            <span class="quick-stat-val" style="text-transform: capitalize;">${plant.type}</span>
          </div>
          <div class="quick-stat">
            <span class="quick-stat-label">Primary Growing Regions</span>
            <div style="display: flex; flex-wrap: wrap; gap: 5px; margin-top: 5px;">
              ${plant.primaryRegions.map(r => `<span class="plant-region-tag" style="background: var(--color-primary); color: #000; font-weight: 500">${r}</span>`).join('')}
            </div>
          </div>
        </div>
      </div>
      
      <div class="modal-body">
        <div class="modal-section">
          <h4>Cultivation Overview</h4>
          <p>${plant.description}</p>
        </div>
        
        <div class="modal-section">
          <h4>Expert Field Notes</h4>
          <p style="color: var(--color-text); font-style: italic; border-left: 3px solid var(--color-primary); padding-left: 15px;">
            "${plant.expertTips}"
          </p>
        </div>
        
        <div class="modal-section">
          <h4>Agricultural Requirements</h4>
          <div class="modal-req-grid">
            <div class="req-item">
              <span class="req-icon">💧</span>
              <div class="req-title">Water Demand</div>
              <div class="req-desc">${plant.waterNeed}</div>
            </div>
            <div class="req-item">
              <span class="req-icon">☀️</span>
              <div class="req-title">Sun Exposure</div>
              <div class="req-desc">${plant.sunNeed}</div>
            </div>
            <div class="req-item">
              <span class="req-icon">🪨</span>
              <div class="req-title">Soil Preferance</div>
              <div class="req-desc">${plant.soilType}</div>
            </div>
            <div class="req-item">
              <span class="req-icon">📏</span>
              <div class="req-title">Planting Spacing</div>
              <div class="req-desc">${plant.spacing}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

    modal.classList.add('active');
}

function closeModal() {
    document.getElementById('modalOverlay').classList.remove('active');
    document.body.style.overflow = 'auto'; // Restore scroll
}

// --- Planting Calendar ---
function initCalendar() {
    const table = document.getElementById('calendarTable');

    // Create Header
    let headerHtml = '<thead><tr><th style="width: 250px;">Crop Name</th>';
    months.forEach(m => {
        headerHtml += `<th style="text-align: center;">${m}</th>`;
    });
    headerHtml += '</tr></thead>';

    // Create Body
    let bodyHtml = '<tbody>';
    calendarData.forEach(row => {
        bodyHtml += `<tr>
      <td>
        <div class="cal-plant-name">
          <span>${row.name}</span>
        </div>
      </td>`;

        // Calculate grouped spans for continuous phases to draw continuous bars
        // A bit complex for simple setup, so we do individual block colors per cell
        row.schedule.forEach((phase) => {
            let phaseClass = '';
            if (phase === 'plant') phaseClass = 'bg-plant';
            else if (phase === 'grow') phaseClass = 'bg-grow';
            else if (phase === 'harvest') phaseClass = 'bg-harvest';

            bodyHtml += `<td class="cal-cell" title="${row.name}: ${phase}">
        ${phaseClass ? `<div class="cal-bar ${phaseClass}" style="width: 100%; left: 0;"></div>` : ''}
      </td>`;
        });

        bodyHtml += `</tr>`;
    });
    bodyHtml += '</tbody>';

    table.innerHTML = headerHtml + bodyHtml;
}
