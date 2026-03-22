/* ================================================
   Hardcore Engineers — script.js
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Navbar scroll effect ── */
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    if (window.scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
    updateActiveNav();
  });

  /* ── Back to top ── */
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ── Mobile Menu ── */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  document.querySelectorAll('#mobileMenu a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });

  /* ── Smooth scroll for nav links ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ── Active nav highlight ── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  function updateActiveNav() {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) current = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  /* ── Scroll Reveal ── */
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(el => revealObserver.observe(el));

  /* ── Stats Counter ── */
  let counted = false;
  const statsSection = document.getElementById('stats');

  const statsObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !counted) {
      counted = true;
      animateCounters();
    }
  }, { threshold: 0.5 });

  if (statsSection) statsObserver.observe(statsSection);

  function animateCounters() {
    document.querySelectorAll('.stat-number[data-target]').forEach(el => {
      const target = parseInt(el.getAttribute('data-target'), 10);
      const suffix = el.getAttribute('data-suffix') || '';
      const prefix = el.getAttribute('data-prefix') || '';
      const duration = 1800;
      const step = 16;
      const increment = target / (duration / step);
      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.textContent = prefix + Math.floor(current) + suffix;
      }, step);
    });
  }

  /* ── Hero BG parallax ── */
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    heroBg.addEventListener('load', () => heroBg.classList.add('loaded'));
    heroBg.classList.add('loaded');

    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        heroBg.style.transform = `translateY(${scrolled * 0.3}px)`;
      }
    });
  }

  /* ── Contact Form Validation ── */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      contactForm.querySelectorAll('.form-group').forEach(g => g.classList.remove('error'));
      const successMsg = document.getElementById('formSuccess');
      successMsg.style.display = 'none';

      const required = contactForm.querySelectorAll('[required]');
      required.forEach(field => {
        const group = field.closest('.form-group');
        if (!field.value.trim()) {
          group.classList.add('error');
          valid = false;
        }
      });

      const emailField = contactForm.querySelector('#email');
      if (emailField && emailField.value.trim()) {
        const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRe.test(emailField.value)) {
          emailField.closest('.form-group').classList.add('error');
          const err = emailField.closest('.form-group').querySelector('.form-error');
          if (err) err.textContent = 'Please enter a valid email address.';
          valid = false;
        }
      }

      const phoneField = contactForm.querySelector('#phone');
      if (phoneField && phoneField.value.trim()) {
        const phoneRe = /^[+\d\s\-()]{7,15}$/;
        if (!phoneRe.test(phoneField.value)) {
          phoneField.closest('.form-group').classList.add('error');
          const err = phoneField.closest('.form-group').querySelector('.form-error');
          if (err) err.textContent = 'Please enter a valid phone number.';
          valid = false;
        }
      }

      if (valid) {
        const submitBtn = contactForm.querySelector('[type="submit"]');
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        setTimeout(() => {
          successMsg.style.display = 'block';
          contactForm.reset();
          submitBtn.textContent = 'Send Enquiry';
          submitBtn.disabled = false;
          successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 1200);
      }
    });

    contactForm.querySelectorAll('input, textarea, select').forEach(field => {
      field.addEventListener('input', () => {
        field.closest('.form-group')?.classList.remove('error');
      });
    });
  }

  /* ══════════════════════════════════════════════
     PRODUCT MODAL
  ══════════════════════════════════════════════ */

  const PRODUCTS = {
    autoclave: {
      icon: '🔩',
      title: 'Industrial Autoclave',
      tag: 'Custom Sizes Available',
      image: 'images/product_autoclave.png',
      desc: 'Hardcore Engineers manufactures heavy-duty industrial autoclaves designed for rubber vulcanization, sterilization, wood treatment, and composite curing. Built to IS/ASME standards, our autoclaves deliver uniform heat and pressure distribution for consistent output quality.',
      specs: [
        { label: 'Diameter Range', value: 'Up to 2000 mm' },
        { label: 'Working Pressure', value: 'Up to 25 kg/cm²' },
        { label: 'Material', value: 'MS / SS 304 / SS 316' },
        { label: 'Standard', value: 'IS 2825 / ASME' },
        { label: 'Temperature', value: 'Up to 200°C' },
        { label: 'Insulation', value: 'Rock wool / Glass wool' },
      ],
      features: [
        'Quick-locking door mechanism for fast cycle times',
        'Safety interlock system prevents opening under pressure',
        'Uniform steam distribution manifold',
        'Digital temperature & pressure control panel',
        'Optional trolley / rail loading systems',
        'Custom nozzle schedules as per process requirement',
      ],
      applications: [
        'Rubber vulcanization & reclaiming',
        'Composite material curing (aerospace, automotive)',
        'Wood preservation and treatment',
        'Pharmaceutical & medical sterilization',
        'Tire retreading industry',
      ],
    },
    heat_exchanger: {
      icon: '🌡️',
      title: 'Heat Exchangers',
      tag: 'SS / MS / Alloy',
      image: 'images/product_heat_exchanger.png',
      desc: 'Our shell and tube heat exchangers are precision-engineered for efficient thermal management in chemical plants, refineries, and process industries. Designed for high reliability and long service life even in aggressive process environments.',
      specs: [
        { label: 'Type', value: 'Shell & Tube / Plate' },
        { label: 'Shell Diameter', value: '100 mm – 1500 mm' },
        { label: 'Material', value: 'SS 304, SS 316, MS, Alloy' },
        { label: 'Max Pressure', value: '40 kg/cm²' },
        { label: 'Standard', value: 'TEMA / ASME' },
        { label: 'Surface Area', value: '1 m² – 500 m²' },
      ],
      features: [
        'High heat transfer efficiency with finned tubes',
        'Fixed, floating head, and U-tube configurations',
        'Multi-pass shell and tube design',
        'Full radiographic weld inspection available',
        'Hydrostatic pressure testing before dispatch',
        'Custom nozzle orientation and flange ratings',
      ],
      applications: [
        'Chemical and petrochemical plants',
        'Refineries and power plants',
        'HVAC and refrigeration systems',
        'Pharmaceutical processing',
        'Food and beverage industry',
      ],
    },
    chemical: {
      icon: '⚗️',
      title: 'Chemical Processing Equipment',
      tag: 'Chemical Grade',
      image: 'images/product_autoclave.png',
      desc: 'We design and fabricate a wide range of chemical process equipment including reactors, agitators, columns, kettles, and flash mixers. All equipment is built for chemical compatibility, safety, and operational efficiency.',
      specs: [
        { label: 'Capacity', value: '50 L – 50,000 L' },
        { label: 'Material', value: 'SS 304, SS 316, Mild Steel' },
        { label: 'Lining Options', value: 'HDPE, FRP, Rubber, PTFE' },
        { label: 'Pressure', value: 'Atmospheric to 15 kg/cm²' },
        { label: 'Agitator Type', value: 'Anchor, Turbine, Paddle' },
        { label: 'Drive', value: 'Geared motor / VFD controlled' },
      ],
      features: [
        'Jacketed vessel design for heating/cooling',
        'Variable speed agitator with mechanical seal',
        'Manhole and clean-in-place (CIP) provision',
        'Pressure/vacuum rated construction',
        'Internal polishing up to 180 grit for pharmaceutical use',
        'Insulation and cladding options available',
      ],
      applications: [
        'Chemical synthesis and mixing',
        'Pharmaceutical batch reactors',
        'Specialty chemical production',
        'Dye and pigment manufacturing',
        'R&D and pilot plant applications',
      ],
    },
    storage_tank: {
      icon: '🛢️',
      title: 'Storage Tanks',
      tag: 'Various Capacities',
      image: 'images/product_storage_tank.png',
      desc: 'Hardcore Engineers manufactures industrial storage tanks for diesel, chemicals, water, and food-grade fluids. Available in horizontal and vertical configurations with a wide range of materials and coatings to suit your storage requirements.',
      specs: [
        { label: 'Capacity', value: '500 L – 5,00,000 L' },
        { label: 'Material', value: 'MS, SS 304, SS 316' },
        { label: 'Configuration', value: 'Horizontal / Vertical' },
        { label: 'Pressure', value: 'Atmospheric / Low Pressure' },
        { label: 'Coating', value: 'Epoxy, FRP, Rubber lined' },
        { label: 'Standard', value: 'IS 803 / API 650' },
      ],
      features: [
        'Full-penetration butt welded construction',
        'Anti-corrosion internal/external coating',
        'Level gauge, breather valve, and access nozzles',
        'Saddle / leg / skirt support structures',
        'Leak testing and ultra-sonic thickness checks',
        'Underground tanks with FRP anti-corrosion wrap',
      ],
      applications: [
        'Diesel and fuel oil bulk storage',
        'Chemical and acid storage',
        'Water and effluent treatment plants',
        'Edible oil and food processing',
        'Industrial blending and mixing operations',
      ],
    },
    grab_bucket: {
      icon: '🏗️',
      title: 'Grab Buckets',
      tag: '1 – 5 Cum Capacity',
      image: 'images/product_grab_bucket.png',
      desc: 'Our heavy-duty clamshell grab buckets are manufactured for use with overhead cranes, port cranes, and excavators. Designed for rugged bulk material handling in demanding environments, built from high-tensile steel for maximum durability.',
      specs: [
        { label: 'Type', value: 'Four-Rope / Mechanical' },
        { label: 'Capacity', value: '1 cum – 5 cum' },
        { label: 'Material', value: 'High-tensile MS / Hardox' },
        { label: 'SWL', value: '2 T – 20 T' },
        { label: 'Teeth', value: 'Bolt-on replaceable' },
        { label: 'Finish', value: 'Shot blasted + Epoxy painted' },
      ],
      features: [
        'Hardox wear-resistant steel on teeth and cutting edges',
        'Rope sheave blocks with sealed bearings',
        'Replaceable bolt-on teeth for easy maintenance',
        'Balanced design for efficient scooping',
        'Custom jaw geometry for specific material types',
        'Hot-dip galvanizing option for marine environments',
      ],
      applications: [
        'Port and jetty bulk material handling',
        'Steel plant scrap yard operations',
        'Sand, gravel, and aggregate quarrying',
        'Coal and fly ash handling',
        'Construction and demolition waste',
      ],
    },
    pressure_vessel: {
      icon: '💠',
      title: 'Pressure Vessels',
      tag: 'IS / ASME Standard',
      image: 'images/product_heat_exchanger.png',
      desc: 'We manufacture mild steel and stainless steel pressure vessels, air receiver tanks, and tube settler clarifiers to IS and ASME standards. Every vessel is hydrostatically tested and certified before dispatch.',
      specs: [
        { label: 'Diameter', value: '300 mm – 3000 mm' },
        { label: 'Working Pressure', value: '0.5 – 100 kg/cm²' },
        { label: 'Material', value: 'MS, SS 304, SS 316' },
        { label: 'Standard', value: 'IS 2825 / ASME Sec VIII' },
        { label: 'Test Pressure', value: '1.5× Working Pressure' },
        { label: 'NDE', value: 'RT, UT, MPT available' },
      ],
      features: [
        'Full radiographic examination of welds',
        'Hydrostatic pressure testing before delivery',
        "Third-party inspection by IBR/BIS/Lloyd's",
        'Dished ends (torispherical/hemispherical) as per design',
        'Nozzle schedules, manhole, and drain connections',
        'Insulation and weather-proof cladding available',
      ],
      applications: [
        'Air receiver tanks for compressor systems',
        'Process gas separators and scrubbers',
        'Water treatment and clarification',
        'Chemical storage and reaction vessels',
        'Oil & gas industry separators',
      ],
    },
    heavy_fab: {
      icon: '🔧',
      title: 'Heavy Fabrication Products',
      tag: 'Custom Built',
      image: 'images/about_factory.png',
      desc: 'Hardcore Engineers undertakes heavy structural and custom fabrication projects including base frames, skids, pipe spools, flanged assemblies, scrap bins, and bespoke steel structures for industrial applications.',
      specs: [
        { label: 'Plate Thickness', value: '3 mm – 100 mm' },
        { label: 'Material', value: 'IS 2062, IS 8500 Grade' },
        { label: 'Process', value: 'MIG, TIG, SAW, SMAW' },
        { label: 'Max Weight', value: 'Up to 50 MT per unit' },
        { label: 'NDE', value: 'PT, RT, UT, MPT' },
        { label: 'Finish', value: 'Primer + Epoxy paint' },
      ],
      features: [
        'CNC flame and plasma cutting for precision profiles',
        'Multi-axis welding jigs for complex assemblies',
        'AWS / ASME qualified welders',
        'In-house NDT facility for weld inspection',
        'Surface preparation as per Swedish Standard SA 2.5',
        'Modular skid design for easy site installation',
      ],
      applications: [
        'Equipment base frames and skid packages',
        'Pipe spool fabrication for process plants',
        'Industrial scrap bins and material hoppers',
        'Structural steel for plant buildings',
        'Gantry and overhead crane structures',
      ],
    },
    rubber_reclaim: {
      icon: '♻️',
      title: 'Rubber Reclaim Machinery',
      tag: 'Rubber Industry',
      image: 'images/product_autoclave.png',
      desc: 'Our rubber reclaim autoclave systems and quick locking vulcanizers are designed specifically for the rubber recycling and reclaiming industry. Engineered for maximum uptime, safety, and uniform processing quality.',
      specs: [
        { label: 'Diameter', value: '800 mm – 1800 mm' },
        { label: 'Length', value: '4 m – 18 m' },
        { label: 'Pressure', value: 'Up to 12 kg/cm²' },
        { label: 'Temperature', value: 'Up to 180°C' },
        { label: 'Loading', value: 'Trolley / Rail loading' },
        { label: 'Control', value: 'PLC / Digital panel' },
      ],
      features: [
        'Quick locking bayonet door mechanism',
        'Steam jacketed cylinder for uniform heat',
        'Safety pressure relief valve and interlock',
        'Internal agitation system for even mixing',
        'Insulated shell for energy efficiency',
        'Automatic condensate trap and steam trap',
      ],
      applications: [
        'Devulcanized rubber reclaiming from scrap tyres',
        'Reclaimed rubber for footwear soles and mats',
        'Industrial rubber goods manufacturing',
        'Tyre retreading and repair',
        'Recycled rubber for construction applications',
      ],
    },
  };

  /* ── Tag product cards with data-product key ── */
  const productKeyMap = [
    'autoclave', 'heat_exchanger', 'chemical', 'storage_tank',
    'grab_bucket', 'pressure_vessel', 'heavy_fab', 'rubber_reclaim'
  ];
  document.querySelectorAll('.product-card').forEach((card, i) => {
    if (productKeyMap[i]) card.setAttribute('data-product', productKeyMap[i]);
  });

  /* ── Modal DOM refs ── */
  const modal         = document.getElementById('productModal');
  const modalOverlay  = document.getElementById('modalOverlay');
  const modalClose    = document.getElementById('modalClose');
  const modalImage    = document.getElementById('modalImage');
  const modalTag      = document.getElementById('modalTag');
  const modalIcon     = document.getElementById('modalIcon');
  const modalTitle    = document.getElementById('modalTitle');
  const modalDesc     = document.getElementById('modalDesc');
  const modalSpecs    = document.getElementById('modalSpecs');
  const modalFeatures = document.getElementById('modalFeatures');
  const modalApps     = document.getElementById('modalApps');
  const modalCta      = document.getElementById('modalCta');

  function openModal(key) {
    const p = PRODUCTS[key];
    if (!p) return;

    modalImage.src     = p.image;
    modalImage.alt     = p.title;
    modalTag.textContent  = p.tag;
    modalIcon.textContent = p.icon;
    modalTitle.textContent = p.title;
    modalDesc.textContent  = p.desc;

    modalSpecs.innerHTML = p.specs.map(s =>
      `<div class="modal-spec-item">
        <div class="modal-spec-label">${s.label}</div>
        <div class="modal-spec-value">${s.value}</div>
      </div>`
    ).join('');

    modalFeatures.innerHTML = p.features.map(f => `<li>${f}</li>`).join('');
    modalApps.innerHTML     = p.applications.map(a => `<li>${a}</li>`).join('');

    modalCta.setAttribute('data-product-key', key);
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  /* ── Wire up card clicks ── */
  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.product-enquire')) return; // let Enquire Now link through
      const key = card.getAttribute('data-product');
      if (key) openModal(key);
    });
  });

  /* ── Close triggers ── */
  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });

  /* ── CTA: close modal → scroll to contact → pre-select product ── */
  modalCta.addEventListener('click', (e) => {
    e.preventDefault();
    const key = modalCta.getAttribute('data-product-key');
    closeModal();
    const productSelect = document.getElementById('product');
    if (productSelect && key) productSelect.value = key;
    setTimeout(() => {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        const top = contactSection.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }, 350);
  });

});
