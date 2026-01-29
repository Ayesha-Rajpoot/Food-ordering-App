document.addEventListener('DOMContentLoaded', () => {
    const menuGrid = document.getElementById('menu-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');

    // Initial Render
    renderMenu(PIZZAS);

    // Filter Logic
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update Active State
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;

            if (filter === 'all') {
                renderMenu(PIZZAS);
            } else {
                const filtered = PIZZAS.filter(p => p.category === filter);
                renderMenu(filtered);
            }
        });
    });

    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    mobileBtn.addEventListener('click', () => {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        // Simple toggle for now, can be improved with CSS class
        if (navLinks.style.display === 'flex') {
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '80px';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = '#1E1E1E';
            navLinks.style.padding = '20px';
        }
    });
});

function renderMenu(items) {
    const menuGrid = document.getElementById('menu-grid');

    if (items.length === 0) {
        menuGrid.innerHTML = '<p class="center" style="grid-column: 1/-1;">No items found in this category.</p>';
        return;
    }

    menuGrid.innerHTML = items.map(item => `
        <div class="pizza-card">
            <div class="card-img">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="card-info">
                <h3>${item.name}</h3>
                <p>${item.desc}</p>
                <div class="rating">
                    ${renderStars(item.rating)}
                </div>
                <div class="card-meta">
                    <span class="price">$${item.price.toFixed(2)}</span>
                    <button class="add-btn" onclick="addToCart(${item.id})">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function renderStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;

    let html = '';
    for (let i = 0; i < fullStars; i++) html += '<i class="fa-solid fa-star" style="color:var(--secondary)"></i>';
    if (hasHalf) html += '<i class="fa-solid fa-star-half-stroke" style="color:var(--secondary)"></i>';

    return html;
}
