
document.addEventListener('DOMContentLoaded', () => {
    // Arrival Experience Logic
    const veil = document.getElementById('arrival-veil');
    const logo = document.getElementById('arrival-logo');
    const heroBg = document.getElementById('hero-bg');
    const heroContents = document.querySelectorAll('.hero-content');

    // Phase 1: Logo Reveal in Veil
    setTimeout(() => {
        if (logo) {
            logo.style.opacity = '1';
            logo.style.transform = 'scale(1)';
        }
    }, 500);

    // Phase 2: Fade Veil & Reveal Hero
    setTimeout(() => {
        if (veil) {
            veil.style.opacity = '0';
            setTimeout(() => veil.style.display = 'none', 2000);
        }
        
        // Trigger Background Reveal
        if (heroBg) {
            heroBg.style.opacity = '0.35';
            heroBg.style.transform = 'scale(1.05)'; // Slight initial zoom
        }

        // Trigger Hero Title & Content Reveal
        heroContents.forEach((el, index) => {
            setTimeout(() => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0) scale(1)';
            }, index * 300);
        });
    }, 3500);

    // Parallax Effect
    window.addEventListener('scroll', () => {
        const scroll = window.pageYOffset;
        const heroBg = document.getElementById('hero-bg');
        if (heroBg && scroll < window.innerHeight) {
            const yPos = scroll * 0.4;
            heroBg.style.transform = `scale(1.05) translateY(${yPos}px)`;
        }
    });

    // Cart Overlay Logic
    const closeCartOverlay = document.getElementById('close-cart-overlay');
    if (closeCartOverlay) {
        closeCartOverlay.addEventListener('click', () => {
            document.getElementById('cart-drawer').classList.add('translate-x-full');
        });
    }

    // Menu Data
    const menuData = {
        morning: [
            { id: 'm1', name: 'French Temptation', description: 'Crunchy French Toast Served with Honey Syrup.', price: 3, category: 'morning' },
            { id: 'm2', name: 'Waking & Bacon', description: 'Bacon, Egg, Grilled Tomato on Toast.', price: 4, category: 'morning' },
            { id: 'm3', name: 'Rise & Sin', description: '2 Eggs, Bacon, Toast, Button Mushrooms & Grilled Tomato.', price: 5, category: 'morning' },
            { id: 'm4', name: 'The Morning After', description: '2 Eggs, Bacon, Smashed Beef, Fries, Toast, Mushroom & Grilled Tomato.', price: 7, category: 'morning' },
            { id: 'm5', name: 'Breakfast Wrap', description: 'Scrambled Eggs, Caramelised Onions & Bacon.', price: 5, category: 'morning' }
        ],
        grills: [
            { id: 'g1', name: 'Quarter to Saint', description: 'Grilled to Perfection, BBQ, Lemon & Herb or Peri Peri Served with Fries.', price: 6, category: 'grills' },
            { id: 'g2', name: 'The Hush Steak', description: 'T-bone steak (250g) Served with rice & a side salad.', price: 8, category: 'grills' },
            { id: 'g3', name: 'The Forbidden Sinner', description: 'Grilled Pork Chop Glazed with BBQ Basting Served with Fries.', price: 9, category: 'grills' },
            { id: 'g4', name: 'Half Way to Hell (or Heaven)', description: 'Half Chicken Grilled to Perfection, BBQ, Lemon & Herb or Peri Peri Served with Fries.', price: 10, category: 'grills' },
            { id: 'g5', name: 'The Sinners Cut', description: 'Grilled Sirloin Steak Glazed with BBQ Basting Served with Fries or a Side Salad.', price: 10, category: 'grills' },
            { id: 'g6', name: 'The Holy Roast (Rotisserie Chicken)', description: 'Slow-roasted full chicken with your choice of BBQ, Lemon & Herb or Peri Peri, Served with a side of choice.', price: 20, category: 'grills' }
        ],
        extras: [
            { id: 'e1', name: 'Bacon', description: 'Extra S&S side portion.', price: 1, category: 'extras' },
            { id: 'e2', name: 'Egg', description: 'Fresh farm egg selection.', price: 1, category: 'extras' },
            { id: 'e3', name: 'Cheese', description: 'Extra cheese refinement.', price: 1, category: 'extras' },
            { id: 'e4', name: 'Grilled Chicken Bites', description: 'Tender flame-grilled bites.', price: 2, category: 'extras' },
            { id: 'e5', name: 'Beef Balls', description: 'Savory seasoned beef balls.', price: 2, category: 'extras' },
            { id: 'e6', name: 'Mushroom', description: 'Button mushrooms sautéed.', price: 2, category: 'extras' },
            { id: 'e7', name: 'Mushroom sauce', description: 'Creamy signature sauce.', price: 2, category: 'extras' },
            { id: 'e8', name: 'Fresh Fries', description: 'Crispy golden fries side.', price: 2, category: 'extras' }
        ],
        burgers: [
            { id: 'b1', name: 'Saintly Slider', description: 'Classic Beef Burger with Fries.', price: 6, category: 'burgers' },
            { id: 'b2', name: 'The Virgin Saint', description: 'Classic Crumbed Chicken Burger with Fries.', price: 7, category: 'burgers' },
            { id: 'b3', name: 'Cheesy Sin', description: 'Classic Cheese Burger with Fries.', price: 7, category: 'burgers' },
            { id: 'b4', name: 'Cheese & Mushroom', description: 'Cheese & Mushroom Burger with Fries.', price: 7, category: 'burgers' },
            { id: 'b5', name: 'The Saints Signature Burger', description: 'Classic Beef Burger Topped with Crispy Bacon, Cheese Sauce and Caramelised Onions.', price: 10, category: 'burgers' },
            { id: 'b6', name: 'Holly Smokey Big Daddy', description: 'Pork Belly, Beef Patty, Cheese Sauce served with Fries.', price: 12, category: 'burgers' }
        ],
        platters: [
            { id: 'p1', name: 'Saintly Paired', description: 'Sirloin Steak, 4 Winglets, Battered Hake Served with Fries Platter for 2.', price: 17, category: 'platters' },
            { id: 'p2', name: 'The Fallen', description: 'Crispy & Juicy Full Chicken Braised & Grilled to Perfection Served with Fries.', price: 20, category: 'platters' },
            { id: 'p3', name: 'The Wingman', description: '12 Full Wings Sauces Up with all 3 House Flavours.', price: 17, category: 'platters' },
            { id: 'p4', name: 'Holy Rib Feast', description: 'Smoked BBQ Beef/Pork Ribs Served with Fries.', price: 29, category: 'platters' },
            { id: 'p5', name: 'Damned Good Feast For 4', description: 'Sirloin Steak, 4 Wings, 2 Battered Hake, 2 Pork Chops Served with Fries.', price: 35, category: 'platters' },
            { id: 'p6', name: 'The Fallen Saints For 8', description: '2 Sirloin Steak, 4 Wings, 2 Battered Hake, 4 Pork Chops Served with Fries & a Side Salad.', price: 60, category: 'platters' }
        ],
        snacks: [
            { id: 'sn1', name: 'Salad of the day', description: 'Fresh Mixed Salad.', price: 3, category: 'snacks' },
            { id: 'sn2', name: 'Saintly Strip', description: 'Crispy Juicy Chicken Fingers.', price: 5, category: 'snacks' },
            { id: 'sn3', name: 'Hearty grilled chicken salad', description: 'Fresh Mixed Greens, Lime Mango Mayo & Crispy Chicken Bites.', price: 6, category: 'snacks' },
            { id: 'sn4', name: 'Sinners Wings', description: 'Four Wings with any of our Signature Sauces.', price: 6, category: 'snacks' },
            { id: 'sn5', name: 'Super fryer tuck', description: 'Crispy Fries Topped with Crispy Bacon, Cheese, Drizzled with Garlic Mayo & BBQ Sauce.', price: 6, category: 'snacks' },
            { id: 'sn6', name: 'Holy Wrap!!', description: 'Spicy Crumbed Chicken Wrap Layered on a Bed of Lettuce Served with Fries.', price: 7, category: 'snacks' },
            { id: 'sn7', name: 'Issa Wrap', description: 'BBQ Chicken Wrap with Caramelised Onions, Chedder Cheese Served with Fries.', price: 7, category: 'snacks' },
            { id: 'sn8', name: 'Hot Wings', description: 'Crumbed Chicken Wings Sautéed in our Signature Peri Peri Sauce.', price: 7, category: 'snacks' }
        ],
        beverages: [
            { id: 'bv1', name: 'Americano', description: 'Classic boutique coffee.', price: 2, category: 'beverages' },
            { id: 'bv2', name: 'Cappuccino', description: 'Espresso with steamed frothed milk.', price: 2.50, category: 'beverages' },
            { id: 'bv3', name: 'Cafe Latte', description: 'Smooth espresso with steamed milk.', price: 2.50, category: 'beverages' },
            { id: 'bv4', name: 'Chai Latte.', description: 'Spiced aromatic tea with milk.', price: 2, category: 'beverages' },
            { id: 'bv5', name: 'Hot Chocolate', description: 'Rich velvet chocolate indulgence.', price: 2, category: 'beverages' },
            { id: 'bv6', name: 'Cafe Mocha', description: 'Perfect blend of coffee and chocolate.', price: 3, category: 'beverages' }
        ]
    };

    let cart = [];
    let activeCategory = 'morning';

    // Elements
    const menuContainer = document.getElementById('menu-items');
    const categoryTabs = document.querySelectorAll('.category-tab');
    const cartItemsContainer = document.getElementById('cart-items-list');
    const cartTotalElement = document.getElementById('cart-total');
    const finalTotalElement = document.getElementById('final-total');
    const cartCountElement = document.getElementById('cart-count');
    const cartDrawer = document.getElementById('cart-drawer');
    const openCartBtn = document.getElementById('open-cart');
    const closeCartBtn = document.getElementById('close-cart');
    const placeOrderBtn = document.getElementById('place-order');
    const tableNumberInput = document.getElementById('table-number');
    const cartTableNumberInput = document.getElementById('cart-table-number');
    const beginOrderingBtn = document.getElementById('begin-ordering');
    const menuContent = document.getElementById('menu-content');
    const tableCheckin = document.getElementById('table-checkin');

    let isTableAssigned = false;

    // Initialize
    const savedTableNum = localStorage.getItem('saints_sinners_table');
    if (savedTableNum) {
        if (tableNumberInput) tableNumberInput.value = savedTableNum;
        if (cartTableNumberInput) cartTableNumberInput.value = savedTableNum;
        isTableAssigned = true;
        unlockMenu();
    }

    // Sync inputs
    if (tableNumberInput && cartTableNumberInput) {
        tableNumberInput.addEventListener('input', () => {
            cartTableNumberInput.value = tableNumberInput.value;
            localStorage.setItem('saints_sinners_table', tableNumberInput.value);
        });
        cartTableNumberInput.addEventListener('input', () => {
            tableNumberInput.value = cartTableNumberInput.value;
            localStorage.setItem('saints_sinners_table', cartTableNumberInput.value);
        });
    }
    const savedCart = localStorage.getItem('saints_sinners_cart');
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
        } catch (e) {
            cart = [];
        }
    }
    
    renderMenu(activeCategory);
    updateCart();

    // Event Listeners
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            activeCategory = tab.dataset.category;
            categoryTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderMenu(activeCategory);
        });
    });

    if (openCartBtn) {
        openCartBtn.addEventListener('click', () => {
            cartDrawer.classList.remove('translate-x-full');
        });
    }

    if (closeCartBtn) {
        closeCartBtn.addEventListener('click', () => {
            cartDrawer.classList.add('translate-x-full');
        });
    }

    if (beginOrderingBtn) {
        beginOrderingBtn.addEventListener('click', () => {
            const tableNum = tableNumberInput.value.trim();
            if (!tableNum) {
                alert('Please specify your table assignment.');
                tableNumberInput.focus();
                return;
            }
            localStorage.setItem('saints_sinners_table', tableNum);
            isTableAssigned = true;
            unlockMenu();
        });
    }

    function unlockMenu() {
        if (menuContent) {
            menuContent.style.opacity = '1';
            menuContent.style.transform = 'translateY(0)';
            menuContent.style.pointerEvents = 'auto';
        }
        if (tableCheckin) {
            tableCheckin.style.opacity = '0.8';
            tableCheckin.style.transform = 'scale(0.95)';
            beginOrderingBtn.innerHTML = `<span class="opacity-80">Table ${localStorage.getItem('saints_sinners_table')} Confirmed</span>`;
        }
    }

    if (placeOrderBtn) {
        placeOrderBtn.addEventListener('click', () => {
            const tableNum = tableNumberInput.value.trim();
            if (!tableNum) {
                alert('Please enter your table number before ordering.');
                tableNumberInput.focus();
                return;
            }

            if (cart.length === 0) {
                alert('Your cart is empty.');
                return;
            }

            sendWhatsAppOrder(tableNum);
        });
    }

    // Functions
    function renderMenu(category) {
        const items = menuData[category];
        const categoryMoods = {
            morning: "Morning Glory",
            grills: "The Saints",
            extras: "Divine Extras",
            burgers: "Gourmet Craft",
            platters: "Grand Platters",
            snacks: "Social Bites",
            beverages: "Chilled & Refined"
        };
        
        const categoryImages = {
            morning: "https://pub-e10a28ca38cf452da437555e0f90e288.r2.dev/saints%26sinners/morningGlory.jpg",
            grills: "https://pub-e10a28ca38cf452da437555e0f90e288.r2.dev/saints%26sinners/theSaints.jpg",
            extras: "https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&q=60&w=800",
            burgers: "https://pub-e10a28ca38cf452da437555e0f90e288.r2.dev/saints%26sinners/burger.jpg",
            platters: "https://pub-e10a28ca38cf452da437555e0f90e288.r2.dev/saints%26sinners/platter.jpg",
            snacks: "https://pub-e10a28ca38cf452da437555e0f90e288.r2.dev/saints%26sinners/snacks.jpg",
            beverages: "https://pub-e10a28ca38cf452da437555e0f90e288.r2.dev/saints%26sinners/beverages.jpg"
        };

        if (menuContainer) {
            menuContainer.innerHTML = `
                <div class="relative h-[90vh] -mx-6 mb-32 overflow-hidden opacity-0 translate-y-4 transition-all duration-1200 shadow-[0_50px_100px_rgba(0,0,0,0.95)]" id="cat-header-bg">
                    <img src="${categoryImages[category]}" class="w-full h-full object-cover brightness-[0.55] transition-transform duration-[6000ms] ease-out scale-115" id="cat-hero-img" style="object-position: center 35%;">
                    <div class="absolute inset-0 bg-gradient-to-b from-charcoal/40 via-transparent to-charcoal"></div>
                    <div class="absolute inset-0 bg-black/10"></div>
                    <div class="absolute inset-0 flex flex-col items-center justify-center text-center px-12">
                        <span class="text-gold tracking-[1em] font-black uppercase text-[7px] mb-8 opacity-40">The Collection</span>
                        <h2 class="text-7xl md:text-[10rem] font-serif italic text-ivory leading-none tracking-tight drop-shadow-[0_20px_60px_rgba(0,0,0,0.9)] transition-all duration-1000">${categoryMoods[category] || category}</h2>
                        <div class="mt-16 h-[1.5px] w-24 bg-gold/30"></div>
                    </div>
                </div>
                <div class="grid grid-cols-1 gap-12 px-4">
                ${items.map((item, index) => `
                    <div class="group luxury-card p-10 rounded-sm transition-all duration-[1200ms] opacity-0 translate-y-8" id="item-${item.id}" style="transition-delay: ${index * 150}ms">
                        <div class="absolute top-6 right-6 opacity-60 group-hover:opacity-100 transition-all duration-700">
                            <button class="share-item-btn p-2.5 rounded-full border border-gold/20 hover:border-gold/60 bg-black/40 text-zinc-400 hover:text-gold transition-all duration-500 transform hover:scale-110" data-id="${item.id}" data-category="${category}">
                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
                            </button>
                        </div>
                        <div class="flex flex-col items-center text-center">
                            <h3 class="text-4xl md:text-5xl font-serif text-ivory italic leading-tight mb-6 tracking-tight group-hover:text-gold transition-colors duration-1000 drop-shadow-md">${item.name}</h3>
                            <p class="text-white text-[10px] leading-relaxed tracking-[0.35em] font-medium uppercase mb-10 px-6 max-w-sm opacity-80 italic">${item.description}</p>
                            
                            <div class="flex items-center gap-6 mb-12">
                                <div class="h-[1px] w-8 bg-gold/20"></div>
                                <span class="text-gold font-serif italic text-5xl tracking-tighter drop-shadow-[0_8px_20px_rgba(184,134,11,0.25)]">$${Math.floor(item.price)}</span>
                                <div class="h-[1px] w-8 bg-gold/20"></div>
                            </div>

                            <button 
                                class="gold-btn w-full py-6 rounded-sm font-black uppercase tracking-[0.6em] text-[8px] flex items-center justify-center gap-4 active:scale-[0.98]"
                                data-id="${item.id}"
                                data-category="${category}"
                                style="touch-action: manipulation;"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="opacity-40 transition-opacity group-hover:opacity-100"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                                Add To Selection
                            </button>
                        </div>
                    </div>
                `).join('')}
                </div>
                <div class="h-48"></div> <!-- Spacer for dock -->
            `;
        }

        // Trigger animations
        setTimeout(() => {
            const header = document.getElementById('cat-header-bg');
            const heroImg = document.getElementById('cat-hero-img');
            if (header) {
                header.style.opacity = '1';
                header.style.transform = 'translateY(0)';
            }
            if (heroImg) {
                heroImg.style.transform = 'scale(1)';
            }
            items.forEach(item => {
                const el = document.getElementById(`item-${item.id}`);
                if (el) {
                    el.style.opacity = '1';
                    el.style.transform = 'translateY(0)';
                }
            });
        }, 50);

        // Attach listeners to newly created buttons
        document.querySelectorAll('.gold-btn[data-id]').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.dataset.id;
                const cat = btn.dataset.category;
                const item = menuData[cat].find(i => i.id === id);
                addToCart(item);
                
                // Visual feedback
                const originalContent = btn.innerHTML;
                btn.innerHTML = '<span class="tracking-[0.4em] text-[8px]">Added to Order</span>';
                btn.classList.add('bg-gold', 'text-black');
                btn.classList.remove('text-gold');
                setTimeout(() => {
                    btn.innerHTML = originalContent;
                    btn.classList.remove('bg-gold', 'text-black');
                    btn.classList.add('text-gold');
                }, 1000);
            });
        });

        document.querySelectorAll('.share-item-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = btn.dataset.id;
                const cat = btn.dataset.category;
                const item = menuData[cat].find(i => i.id === id);
                shareItem(item);
            });
        });
    }

    function shareItem(item) {
        const shareData = {
            title: `Saints 'n Sinners | ${item.name}`,
            text: `Try "${item.name}" at Saints 'n Sinners Harare. \n\nLuxury lounge, pub & restaurant.\n`,
            url: window.location.href
        };

        if (navigator.share) {
            navigator.share(shareData).catch(() => copyToClipboard(shareData.url));
        } else {
            copyToClipboard(shareData.url);
        }
    }

    function shareExperience() {
        const shareData = {
            title: `Saints 'n Sinners Harare`,
            text: `Experience Saints 'n Sinners Harare — \nLuxury lounge, pub & restaurant.\n`,
            url: window.location.href
        };

        if (navigator.share) {
            navigator.share(shareData).catch(() => copyToClipboard(shareData.url));
        } else {
            copyToClipboard(shareData.url);
        }
    }

    function copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
            alert('Link copied to clipboard.');
        }).catch(err => {
            console.error('Could not copy text: ', err);
        });
    }

    // Guest Services Listeners
    const callWaiterBtn = document.getElementById('call-waiter');
    const requestBillBtn = document.getElementById('request-bill');
    const shareExpBtn = document.getElementById('share-experience');

    if (callWaiterBtn) {
        callWaiterBtn.addEventListener('click', () => {
            const tableNum = tableNumberInput.value.trim() || localStorage.getItem('saints_sinners_table');
            if (!tableNum) {
                alert('Please specify your table number.');
                tableNumberInput.focus();
                return;
            }
            const message = `Hello Saints ’n Sinners,\nAssistance is requested at Table ${tableNum}.\n\nThank you.`;
            const phoneNumber = '263788235062';
            window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
        });
    }

    if (requestBillBtn) {
        requestBillBtn.addEventListener('click', () => {
            const tableNum = tableNumberInput.value.trim() || localStorage.getItem('saints_sinners_table');
            if (!tableNum) {
                alert('Please specify your table number.');
                tableNumberInput.focus();
                return;
            }
            const message = `Hello Saints ’n Sinners,\nPlease prepare the bill for Table ${tableNum}.\n\nThank you.`;
            const phoneNumber = '263788235062';
            window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
        });
    }

    if (shareExpBtn) {
        shareExpBtn.addEventListener('click', shareExperience);
    }

    function addToCart(item) {
        const existingItem = cart.find(i => i.id === item.id);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...item, quantity: 1 });
        }
        updateCart();
    }

    function removeFromCart(id) {
        cart = cart.filter(i => i.id !== id);
        updateCart();
    }

    function updateQuantity(id, delta) {
        const item = cart.find(i => i.id === id);
        if (item) {
            item.quantity += delta;
            if (item.quantity <= 0) {
                removeFromCart(id);
            } else {
                updateCart();
            }
        }
    }

    function updateCart() {
        // Update storage
        localStorage.setItem('saints_sinners_cart', JSON.stringify(cart));

        // Update count
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        if (cartCountElement) {
            cartCountElement.textContent = totalItems;
            if (totalItems > 0) {
                cartCountElement.classList.remove('hidden');
            } else {
                cartCountElement.classList.add('hidden');
            }
        }

        // Render Cart Items
        if (cartItemsContainer) {
            if (cart.length === 0) {
                cartItemsContainer.innerHTML = `
                    <div class="flex flex-col items-center justify-center py-20 text-center">
                        <div class="w-16 h-16 bg-zinc-900/30 rounded-full flex items-center justify-center mb-8 border border-white/5 opacity-20">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="text-zinc-500"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                        </div>
                        <p class="text-zinc-600 italic tracking-[0.4em] text-[9px] uppercase font-black">Selection Empty</p>
                    </div>
                `;
            } else {
                cartItemsContainer.innerHTML = cart.map(item => `
                    <div class="flex items-center justify-between py-8 border-b border-white/5">
                        <div class="flex-1 pr-10">
                            <h4 class="text-ivory font-serif italic text-2xl mb-1 tracking-tight">${item.name}</h4>
                            <p class="text-gold text-[9px] font-black tracking-[0.3em] uppercase">$${Math.floor(item.price * item.quantity)}</p>
                        </div>
                        <div class="flex items-center bg-black/40 px-3 py-1.5 rounded-sm border border-white/5">
                            <button class="qty-btn p-1.5 text-zinc-600 hover:text-gold transition-colors" data-id="${item.id}" data-action="minus" style="touch-action: manipulation;">
                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                            </button>
                            <span class="text-ivory font-bold text-xs w-8 text-center font-serif italic">${item.quantity}</span>
                            <button class="qty-btn p-1.5 text-zinc-600 hover:text-gold transition-colors" data-id="${item.id}" data-action="plus" style="touch-action: manipulation;">
                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                            </button>
                        </div>
                    </div>
                `).join('');

                // Attach listeners
                document.querySelectorAll('.qty-btn').forEach(btn => {
                    btn.addEventListener('click', () => {
                        const id = btn.dataset.id;
                        const action = btn.dataset.action;
                        updateQuantity(id, action === 'plus' ? 1 : -1);
                    });
                });
            }
        }

        // Update Total
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const displayTotal = `$${Math.floor(total)}`;
        if (cartTotalElement) cartTotalElement.textContent = displayTotal;
        if (finalTotalElement) finalTotalElement.textContent = displayTotal;
    }

    function sendWhatsAppOrder(tableNum) {
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const displayTotal = total % 1 === 0 ? `$${Math.floor(total)}` : `$${total.toFixed(2)}`;
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        let message = `Saints ’n Sinners Order\n\n`;
        message += `Table: ${tableNum}\n`;
        message += `Time: ${time}\n\n`;
        message += `Items:\n`;
        
        cart.forEach(item => {
            const itemTotal = (item.price * item.quantity) % 1 === 0 ? `$${Math.floor(item.price * item.quantity)}` : `$${(item.price * item.quantity).toFixed(2)}`;
            message += `• ${item.name} x${item.quantity} — ${itemTotal}\n`;
        });
        
        message += `\nTotal: ${displayTotal}\n\n`;
        message += `Please confirm this order.\nThank you.`;
        
        const encodedMessage = encodeURIComponent(message);
        const phoneNumber = '263788235062';
        window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
    }

    // Order Dock Scroll Behavior
    let lastScrollY = window.scrollY;
    const dock = document.getElementById('open-cart');
    
    window.addEventListener('scroll', () => {
        if (!dock) return;
        const currentScrollY = window.scrollY;
        const dockEl = dock.querySelector('.order-dock');
        
        if (currentScrollY > lastScrollY && currentScrollY > 400) {
            // Scrolling down
            if (dockEl) dockEl.classList.add('dock-hidden');
        } else {
            // Scrolling up
            if (dockEl) dockEl.classList.remove('dock-hidden');
        }
        lastScrollY = currentScrollY;
    }, { passive: true });
});
