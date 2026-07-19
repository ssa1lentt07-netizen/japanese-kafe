document.addEventListener('DOMContentLoaded', () => {
  
  /* 1. SAKURA PETAL ACCUMULATION AND FALLING */
  const initSakura = () => {
    const container = document.getElementById('sakura-container');
    if (!container) return;
    
    const maxPetals = 25;
    
    for (let i = 0; i < maxPetals; i++) {
      createPetal(container, true);
    }
    
    setInterval(() => {
      const activePetals = container.querySelectorAll('.petal').length;
      if (activePetals < maxPetals) {
        createPetal(container, false);
      }
    }, 1200);
  };
  
  const createPetal = (container, initial = false) => {
    const petal = document.createElement('div');
    petal.classList.add('petal');
    
    const size = Math.random() * 14 + 8; // 8px to 22px
    const left = Math.random() * 105 - 5; // -5% to 100%
    const duration = Math.random() * 12 + 10; // 10s to 22s
    const delay = initial ? -(Math.random() * duration) : Math.random() * 5;
    const rotateAngle = Math.random() * 720 + 360; // 360deg to 1080deg
    const swayX = Math.random() * 200 - 100; // -100px to 100px sway
    
    petal.style.width = `${size}px`;
    petal.style.height = `${size}px`;
    petal.style.left = `${left}%`;
    petal.style.animationDuration = `${duration}s`;
    petal.style.animationDelay = `${delay}s`;
    petal.style.setProperty('--sway-x', `${swayX}px`);
    petal.style.setProperty('--rotate-angle', `${rotateAngle}deg`);
    
    // Random skew/aspect ratios to look like natural curled petals
    const shape = Math.random();
    if (shape > 0.6) {
      petal.style.borderRadius = "50% 0 50% 50%";
    } else if (shape > 0.3) {
      petal.style.borderRadius = "0 50% 50% 50%";
    } else {
      petal.style.borderRadius = "50% 50% 0 50%";
    }
    
    container.appendChild(petal);
    
    // Remove after animation completes
    petal.addEventListener('animationend', () => {
      petal.remove();
    });
  };
  
  initSakura();

  /* 2. DYNAMIC MENU CATEGORIES AND MODALS */
  const menuItems = [
    {
      id: 1,
      cat: 'sushi',
      tag: 'Chef Choice · Sushi',
      name: 'Imperial Salmon Omakase',
      desc: 'Six hand-pressed nigiri slices of premium fatty Atlantic salmon, seasoned lightly with citrus shoyu, house-cured ikura, fresh kizami wasabi, and pickled young ginger.',
      price: '18',
      img: 'menu_sushi.jpg',
      ingredients: 'Atlantic Fatty Salmon, Seasoned Koshihikari Rice, Kizami Wasabi, Citrus Shoyu, Salmon Roe.',
      allergens: 'Fish, Soy, Gluten'
    },
    {
      id: 2,
      cat: 'hot',
      tag: 'Kyoto Soul · Ramen',
      name: 'Black Garlic Tonkotsu',
      desc: 'Rich 16-hour pork bone broth layered with squid ink black garlic oil, house-made noodles, tender pork belly chashu, soft-boiled ajitama egg, menma, and toasted nori.',
      price: '15',
      img: 'menu_ramen.jpg',
      ingredients: 'Pork Bone Broth, Squid Ink Garlic Paste, Wheat Noodles, Pork Chashu, Ajitama Egg, Bamboo Shoots.',
      allergens: 'Gluten, Egg, Soy, Sesame'
    },
    {
      id: 3,
      cat: 'dessert',
      tag: 'Uji Matcha · Sweet',
      name: 'Matcha Soufflé Tart',
      desc: 'A decadent combination of warm, melting Uji ceremonial matcha cream inside a crisp sweet crust, topped with dry cherry blossom petals and edible gold leaf.',
      price: '9',
      img: 'menu_dessert.jpg',
      ingredients: 'Ceremonial Grade Matcha Powder, Sweet Pastry Crust, Whipped Cream, White Chocolate, Gold Foil.',
      allergens: 'Dairy, Egg, Gluten'
    },
    {
      id: 4,
      cat: 'sushi',
      tag: 'Special Roll · Sushi',
      name: 'Flame-Seared Dragon Roll',
      desc: 'Fresh barbecued unagi (eel) and crisp cucumber rolled inside, blanketed with thin avocado sheets, topped with flame-seared spicy crab meat, unagi reduction, and orange tobiko.',
      price: '16',
      img: 'menu_sushi.jpg',
      ingredients: 'Barbecued Eel, Avocado, Cucumber, Snow Crab, Spicy Mayo, Tobiko, Unagi Sauce.',
      allergens: 'Shellfish, Fish, Soy, Gluten, Egg'
    },
    {
      id: 5,
      cat: 'hot',
      tag: 'Shared Plates · Hot',
      name: 'Golden Rock Shrimp Tempura',
      desc: 'Light, lace-crisp tempura-battered rock shrimp tossed in a velvety, sweet-and-spicy yuzu aioli, garnished with toasted black sesame seeds and fresh micro-greens.',
      price: '13',
      img: 'menu_ramen.jpg',
      ingredients: 'Rock Shrimp, Crispy Tempura Batter, Yuzu Juice, Spicy Aioli, Micro Coriander.',
      allergens: 'Shellfish, Gluten, Egg, Sesame'
    },
    {
      id: 6,
      cat: 'drinks',
      tag: 'Botanical · Cocktail',
      name: 'Shiso Yuzu Blossom',
      desc: 'A delicate and refreshing cocktail combining premium Japanese craft gin, squeezed organic yuzu juice, house-steeped shiso leaf syrup, and sparkling soda water.',
      price: '11',
      img: 'menu_dessert.jpg',
      ingredients: 'Japanese Gin, Fresh Yuzu, Shiso Syrup, Club Soda, Sakura Garnish (Non-alcoholic version available).',
      allergens: 'None'
    }
  ];

  const menuGrid = document.getElementById('menu-grid');
  const menuTabs = document.querySelectorAll('.menu-tab');
  
  // MODAL ELEMENTS
  const modal = document.getElementById('menu-modal');
  const modalClose = document.getElementById('modal-close');
  const modalImg = document.getElementById('modal-img');
  const modalTag = document.getElementById('modal-tag');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalIng = document.getElementById('modal-ing');
  const modalAlg = document.getElementById('modal-alg');
  const modalPrice = document.getElementById('modal-price');

  const openMenuModal = (item) => {
    if (!modal) return;
    modalImg.src = item.img;
    modalImg.alt = item.name;
    modalTag.textContent = item.tag;
    modalTitle.textContent = item.name;
    modalDesc.textContent = item.desc;
    modalIng.textContent = item.ingredients;
    modalAlg.textContent = item.allergens;
    modalPrice.innerHTML = `<span>$</span>${item.price}`;
    
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeMenuModal = () => {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (modalClose) {
    modalClose.addEventListener('click', closeMenuModal);
    document.getElementById('modal-backdrop').addEventListener('click', closeMenuModal);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenuModal();
    });
  }

  const renderMenu = (filterCat) => {
    if (!menuGrid) return;
    menuGrid.innerHTML = '';
    
    const filteredItems = filterCat === 'all' 
      ? menuItems 
      : menuItems.filter(item => item.cat === filterCat);
      
    filteredItems.forEach((item, index) => {
      const card = document.createElement('div');
      card.className = 'menu-card';
      card.innerHTML = `
        <div class="menu-img-wrap">
          <img class="menu-img" src="${item.img}" alt="${item.name}" loading="lazy" />
        </div>
        <div class="menu-body">
          <div class="menu-tag">${item.tag}</div>
          <h3 class="menu-name">${item.name}</h3>
          <p class="menu-desc">${item.desc.substring(0, 85)}...</p>
          <div class="menu-footer">
            <div class="menu-price"><span>$</span>${item.price}</div>
            <button class="menu-add-btn" aria-label="Quick View">+</button>
          </div>
        </div>
      `;
      
      // Open modal on card click (except if clicking the add button)
      card.addEventListener('click', (e) => {
        if (e.target.closest('.menu-add-btn')) {
          e.stopPropagation();
          openMenuModal(item);
        } else {
          openMenuModal(item);
        }
      });
      
      menuGrid.appendChild(card);
      
      // Delay fade-in animation
      setTimeout(() => {
        card.classList.add('show');
      }, index * 60);
    });
  };

  // Set up tab events
  menuTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      menuTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderMenu(tab.dataset.cat);
    });
  });

  // Initial menu load
  renderMenu('all');

  /* 3. REVIEWS MARQUEE CAROUSEL LOOP */
  const initReviews = () => {
    const track = document.getElementById('reviews-track');
    const dotsContainer = document.getElementById('reviews-dots');
    if (!track) return;
    
    const reviewsData = [
      { n: 'Ethan Vance', r: 'Culinary Journalist', t: 'The Black Garlic Tonkotsu is hands down the best broth I’ve had outside Tokyo. The depth of flavor is sensational. Absolute must-visit.', i: 'E' },
      { n: 'Sora Takahashi', r: 'Local Foodie', t: 'Authentic Kyoto vibes in the heart of the city. The soufﬂe is incredibly soft. Friendly servers who know their menu perfectly.', i: 'S' },
      { n: 'Maya Sterling', r: 'Architect / Designer', t: 'Stunning visual details. The mix of warm wood tones with modern glassmorphism creates a premium, intimate atmosphere.', i: 'M' },
      { n: 'Kenji Sato', r: 'Regular Guest', t: 'The Imperial Salmon Omakase nigiri melt in your mouth. Perfectly seasoned rice. Order the Yuzu Blossom to drink!', i: 'K' },
      { n: 'Yuka Morinaga', r: 'Pastry Chef', t: 'A beautiful culinary oasis. The balance of matcha sweetness and bitterness in their desserts is masterful. I keep coming back.', i: 'Y' }
    ];
    
    // Duplicate reviews to create infinite scroll track
    const allReviews = [...reviewsData, ...reviewsData, ...reviewsData];
    allReviews.forEach(rev => {
      const card = document.createElement('div');
      card.className = 'review-card';
      card.innerHTML = `
        <div class="review-quote-mark">&ldquo;</div>
        <div class="review-stars">★ ★ ★ ★ ★</div>
        <p class="review-text">"${rev.t}"</p>
        <div class="review-author">
          <div class="review-avatar">${rev.i}</div>
          <div class="review-info">
            <h4>${rev.n}</h4>
            <span>${rev.r}</span>
          </div>
        </div>
      `;
      track.appendChild(card);
    });
    
    // Create navigation dots
    for (let i = 0; i < reviewsData.length; i++) {
      const dot = document.createElement('div');
      dot.className = `reviews-dot ${i === 0 ? 'active' : ''}`;
      dotsContainer.appendChild(dot);
    }
    
    // Switch dots periodically to align with the automated scrolling speed
    let activeDotIdx = 0;
    setInterval(() => {
      const dots = dotsContainer.querySelectorAll('.reviews-dot');
      dots.forEach(d => d.classList.remove('active'));
      activeDotIdx = (activeDotIdx + 1) % reviewsData.length;
      if (dots[activeDotIdx]) {
        dots[activeDotIdx].classList.add('active');
      }
    }, 4000);
    
    // Drag/Scroll functionality on track
    let isDown = false;
    let startX;
    let scrollLeft;
    
    track.addEventListener('mousedown', (e) => {
      isDown = true;
      track.classList.remove('animating');
      startX = e.pageX - track.offsetLeft;
      scrollLeft = track.style.transform ? parseFloat(track.style.transform.replace('translateX(', '').replace('px)', '')) : 0;
    });
    
    track.addEventListener('mouseleave', () => {
      if (isDown) {
        isDown = false;
        track.classList.add('animating');
      }
    });
    
    track.addEventListener('mouseup', () => {
      isDown = false;
      track.classList.add('animating');
    });
    
    track.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - track.offsetLeft;
      const walk = (x - startX) * 1.5;
      track.style.transform = `translateX(${scrollLeft + walk}px)`;
    });
  };
  
  initReviews();

  /* 4. SCROLL REVEALS */
  const revealElements = document.querySelectorAll('.reveal');
  const galleryItems = document.querySelectorAll('.gallery-item');
  
  const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  
  revealElements.forEach(el => revealOnScroll.observe(el));
  
  // Staggered gallery reveal
  const galleryObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const items = Array.from(galleryItems);
        const idx = items.indexOf(entry.target);
        setTimeout(() => {
          entry.target.classList.add('show');
        }, idx * 100);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  
  galleryItems.forEach(el => galleryObserver.observe(el));

  /* 5. INTERACTIVE BOOKING ZONE SELECTOR */
  const zoneOptions = document.querySelectorAll('.zone-option');
  let selectedZone = "Zen Garden"; // default
  
  zoneOptions.forEach(opt => {
    opt.addEventListener('click', () => {
      zoneOptions.forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
      selectedZone = opt.dataset.zone;
    });
  });

  /* 6. BOOKING FORM SUBMISSION & DIGITAL TICKET */
  const bookingForm = document.getElementById('booking-form');
  const bookingInfoBlock = document.getElementById('booking-info-block');
  const bookingSuccessBlock = document.getElementById('booking-success-block');
  const phoneInput = document.getElementById('form-phone');
  const dateInput = document.getElementById('form-date');
  const submitBtn = document.getElementById('form-submit');
  
  // Min date selector (today or later)
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }
  
  // Clean phone input formatting (+1 (xxx) xxx-xxxx or +7 depending on length)
  if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
      let num = e.target.value.replace(/\D/g, '');
      if (!num) {
        e.target.value = '';
        return;
      }
      
      // Limit to 10/11 digits
      num = num.substring(0, 11);
      
      if (num.length <= 3) {
        e.target.value = `(${num}`;
      } else if (num.length <= 6) {
        e.target.value = `(${num.substring(0, 3)}) ${num.substring(3)}`;
      } else {
        e.target.value = `(${num.substring(0, 3)}) ${num.substring(3, 6)}-${num.substring(6, 10)}`;
      }
    });
  }

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      if (submitBtn) {
        submitBtn.textContent = 'Confirming Reservation...';
        submitBtn.disabled = true;
      }
      
      const guestName = document.getElementById('form-name').value;
      const guestPhone = phoneInput.value;
      const bookingDate = dateInput.value;
      const bookingTime = document.getElementById('form-time').value;
      const guestsCount = document.getElementById('form-guests').value;
      
      // Generate a clean reservation ticket code
      const ticketId = 'SKR-' + Math.floor(100000 + Math.random() * 900000);
      
      // Simulate API submit delay
      setTimeout(() => {
        if (bookingInfoBlock && bookingSuccessBlock) {
          bookingInfoBlock.style.display = 'none';
          bookingSuccessBlock.classList.add('show');
          
          // Populate the animated visual ticket
          document.getElementById('ticket-code').textContent = ticketId;
          document.getElementById('ticket-name').textContent = guestName;
          document.getElementById('ticket-zone').textContent = selectedZone;
          document.getElementById('ticket-guests').textContent = guestsCount;
          document.getElementById('ticket-date').textContent = bookingDate;
          document.getElementById('ticket-time').textContent = bookingTime;
        }
      }, 1600);
    });
  }

  /* 7. NAV EFFECTS ON SCROLL */
  const nav = document.getElementById('nav-bar');
  const floatBtn = document.getElementById('float-booking-btn');
  
  window.addEventListener('scroll', () => {
    const isScrolled = window.scrollY > 80;
    
    if (nav) {
      nav.classList.toggle('scrolled', isScrolled);
    }
    
    if (floatBtn) {
      floatBtn.style.display = isScrolled ? 'flex' : 'none';
    }
  }, { passive: true });

  /* 8. PARALLAX EFFECT HERO */
  const heroBg = document.querySelector('.hero-bg');
  window.addEventListener('scroll', () => {
    if (window.scrollY < window.innerHeight) {
      const scrollVal = window.scrollY;
      heroBg.style.transform = `scale(1.1) translateY(${scrollVal * 0.15}px)`;
    }
  }, { passive: true });

});
