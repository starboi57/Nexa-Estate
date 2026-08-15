// Property Data
const properties = [
    {
        id: 1,
        title: "Luxury 4 Bedroom Duplex",
        location: "Guzape, Abuja",
        price: "₦85,000,000",
        beds: 4,
        baths: 4,
        size: "450",
        type: "duplex",
        priceValue: 85, // for filtering
        img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800",
        desc: "Stunning luxury duplex in the prestigious Guzape district. Features high ceilings, modern fitted kitchen, spacious compound, and premium finishing. Perfect for family living with excellent security."
    },
    {
        id: 2,
        title: "Modern 5 Bedroom Detached Duplex",
        location: "Maitama, Abuja",
        price: "₦150,000,000",
        beds: 5,
        baths: 6,
        size: "600",
        type: "duplex",
        priceValue: 150,
        img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800",
        desc: "Exquisite 5 bedroom detached duplex located in the heart of Maitama. Comes with a swimming pool, smart home automation, 2-room BQ, and ample parking space. A true masterpiece of modern architecture."
    },
    {
        id: 3,
        title: "3 Bedroom Terrace",
        location: "Wuse 2, Abuja",
        price: "₦65,000,000",
        beds: 3,
        baths: 4,
        size: "300",
        type: "terrace",
        priceValue: 65,
        img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
        desc: "Beautifully finished 3 bedroom terrace in a serene mini-estate in Wuse 2. Offers an open plan living area, en-suite bedrooms, continuous power supply, and top-tier facility management."
    },
    {
        id: 4,
        title: "Residential Plot of Land",
        location: "Gwarinpa, Abuja",
        price: "₦25,000,000",
        beds: 0,
        baths: 0,
        size: "700",
        type: "land",
        priceValue: 25,
        img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800",
        desc: "Prime residential plot measuring 700 sqm in a fast-developing area of Gwarinpa. Excellent topography, tarred access roads, and valid C of O. Ideal for building your dream home or for investment."
    },
    {
        id: 5,
        title: "Luxury Apartment",
        location: "Jabi, Abuja",
        price: "₦55,000,000",
        beds: 3,
        baths: 3,
        size: "220",
        type: "apartment",
        priceValue: 55,
        img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800",
        desc: "Contemporary 3 bedroom apartment overlooking Jabi Lake. Features a fully fitted kitchen, gym access, standby generator, and 24/7 security. Perfect for young professionals or as a rental investment."
    },
    {
        id: 6,
        title: "4 Bedroom Terrace",
        location: "Katampe, Abuja",
        price: "₦95,000,000",
        beds: 4,
        baths: 5,
        size: "350",
        type: "terrace",
        priceValue: 95,
        img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
        desc: "Spacious 4 bedroom terrace duplex located in the tranquil Katampe Extension. Boasts scenic views, massive living areas, imported fittings, and a private backyard space."
    }
];

// DOM Elements
const navbar = document.getElementById('navbar');
const mobileMenu = document.querySelector('.mobile-menu');
const hamburger = document.querySelector('.hamburger');
const closeMenuBtn = document.querySelector('.close-menu');
const navLinksMobile = document.querySelectorAll('.mobile-menu a');
const navLinksDesktop = document.querySelectorAll('.nav-links a');
const propertiesGrid = document.getElementById('properties-grid');
const modal = document.getElementById('propertyModal');
const closeModal = document.querySelector('.close-modal');

// 1. Scroll Effect on Navbar
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    updateActiveNavLink();
});

// 2. Mobile Menu Toggle
hamburger.addEventListener('click', () => mobileMenu.classList.add('active'));
closeMenuBtn.addEventListener('click', () => mobileMenu.classList.remove('active'));
navLinksMobile.forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.remove('active'));
});

// 3. Render Properties
function renderProperties(propsToRender) {
    propertiesGrid.innerHTML = '';
    
    if(propsToRender.length === 0) {
        propertiesGrid.innerHTML = '<p class="text-center w-100" style="grid-column: 1/-1;">No properties match your search criteria.</p>';
        return;
    }

    propsToRender.forEach(prop => {
        const card = document.createElement('div');
        card.className = 'property-card reveal active'; // 'active' immediately if re-rendered
        card.innerHTML = `
            <div class="property-img">
                <span class="badge-type">${prop.type.charAt(0).toUpperCase() + prop.type.slice(1)}</span>
                <img src="${prop.img}" alt="${prop.title}">
            </div>
            <div class="property-content">
                <h2 class="price">${prop.price}</h2>
                <h3>${prop.title}</h3>
                <p class="location"><i class="fas fa-map-marker-alt"></i> ${prop.location}</p>
                <div class="property-amenities">
                    <span><i class="fas fa-bed"></i> ${prop.beds} Beds</span>
                    <span><i class="fas fa-bath"></i> ${prop.baths} Baths</span>
                    <span><i class="fas fa-vector-square"></i> ${prop.size} sqm</span>
                </div>
                <button class="btn btn-outline-light w-100" style="border-color: var(--primary); color: var(--primary);" onclick="openModal(${prop.id})">View Property</button>
            </div>
        `;
        propertiesGrid.appendChild(card);
    });
}

// Initial render
renderProperties(properties);

// 4. Filtering Logic
window.filterProperties = () => {
    const locFilter = document.getElementById('filter-location').value.toLowerCase();
    const typeFilter = document.getElementById('filter-type').value.toLowerCase();
    const priceFilter = document.getElementById('filter-price').value;

    const filtered = properties.filter(prop => {
        // Location Match
        const matchLoc = locFilter === 'all' || prop.location.toLowerCase().includes(locFilter);
        
        // Type Match
        const matchType = typeFilter === 'all' || prop.type === typeFilter;
        
        // Price Match
        let matchPrice = true;
        if (priceFilter === '0-50') matchPrice = prop.priceValue <= 50;
        else if (priceFilter === '50-100') matchPrice = prop.priceValue > 50 && prop.priceValue <= 100;
        else if (priceFilter === '100+') matchPrice = prop.priceValue > 100;

        return matchLoc && matchType && matchPrice;
    });

    renderProperties(filtered);
    document.getElementById('properties').scrollIntoView({behavior: 'smooth'});
};

// 5. Modal Logic
window.openModal = (id) => {
    const prop = properties.find(p => p.id === id);
    if(!prop) return;

    document.getElementById('modalImg').src = prop.img;
    document.getElementById('modalType').textContent = prop.type.charAt(0).toUpperCase() + prop.type.slice(1);
    document.getElementById('modalTitle').textContent = prop.title;
    document.getElementById('modalLocation').textContent = prop.location;
    document.getElementById('modalPrice').textContent = prop.price;
    document.getElementById('modalBeds').textContent = prop.beds;
    document.getElementById('modalBaths').textContent = prop.baths;
    document.getElementById('modalSize').textContent = prop.size;
    document.getElementById('modalDesc').textContent = prop.desc;

    // Set dynamic WhatsApp message
    const msg = `Hi Nexa Estates, I am interested in the ${prop.title} located at ${prop.location} listed for ${prop.price}. Can I get more details?`;
    const waBtn = document.getElementById('modalWhatsapp');
    waBtn.onclick = () => openWhatsApp(msg);

    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // prevent background scrolling
};

closeModal.addEventListener('click', () => {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Close modal on outside click
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// 6. WhatsApp Link Generator
window.openWhatsApp = (message) => {
    const phone = "2348000000000";
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phone}?text=${encodedMessage}`, '_blank');
};

// 7. Scroll Reveal Animations
const revealElements = document.querySelectorAll('.reveal');

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Reveal only once
        }
    });
};

const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);
revealElements.forEach(el => revealObserver.observe(el));

// 8. Active Nav Link on Scroll
const sections = document.querySelectorAll('section[id]');

function updateActiveNavLink() {
    let scrollY = window.scrollY;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 100; // Offset for sticky nav
        const sectionId = current.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinksDesktop.forEach(link => {
                link.classList.remove('active');
                if(link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// 9. Contact Form Validation
const form = document.getElementById('inquiryForm');
const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Basic validation
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    const interest = document.getElementById('interest').value;
    const message = document.getElementById('message').value.trim();

    if(name && phone && email && interest && message) {
        // Simulate API call
        const btn = form.querySelector('button');
        const originalText = btn.textContent;
        btn.textContent = 'Sending...';
        btn.disabled = true;

        setTimeout(() => {
            formMessage.textContent = "Thank you! Your inquiry has been sent successfully. We will contact you shortly.";
            formMessage.className = 'form-message success';
            form.reset();
            btn.textContent = originalText;
            btn.disabled = false;
            
            // Hide message after 5 seconds
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        }, 1500);
    } else {
        formMessage.textContent = "Please fill in all fields.";
        formMessage.className = 'form-message error';
    }
    
    formMessage.style.display = 'block';
});