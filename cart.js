document.addEventListener("DOMContentLoaded", () => {
        const searchInput = document.getElementById("searchInput");
        const filterPills = document.querySelectorAll(".pill");
        const brewCards = document.querySelectorAll(".brew-card");
        const loadMoreBtn = document.querySelector(".btn-load-more");
        
        let visibleCount = 6;

        function filterMenu() {
          const searchTerm = searchInput.value.toLowerCase();
          const activePill = document.querySelector(".pill.active").getAttribute("data-filter");
          let displayedCount = 0;
          let matchCount = 0;

          brewCards.forEach(card => {
            const title = card.querySelector(".brew-title").textContent.toLowerCase();
            const category = card.getAttribute("data-category");
            
            const matchesSearch = title.includes(searchTerm);
            const matchesCategory = activePill === "All" || category === activePill;

            if (matchesSearch && matchesCategory) {
              matchCount++;
              if (displayedCount < visibleCount) {
                card.style.display = "flex";
                displayedCount++;
              } else {
                card.style.display = "none";
              }
            } else {
              card.style.display = "none";
            }
          });

          if (matchCount > visibleCount) {
            loadMoreBtn.style.display = "flex";
          } else {
            loadMoreBtn.style.display = "none";
          }
        }

        searchInput.addEventListener("input", filterMenu);

        filterPills.forEach(pill => {
          pill.addEventListener("click", () => {
            filterPills.forEach(p => p.classList.remove("active"));
            pill.classList.add("active");
            visibleCount = 6;
            filterMenu();
          });
        });

        loadMoreBtn.addEventListener("click", () => {
          visibleCount += 3;
          filterMenu();
        });
        filterMenu();

        // --- Cart management ---
        const cartBtn = document.getElementById("cartBtn");
        const cartOverlay = document.getElementById("cartOverlay");
        const cartSidebar = document.getElementById("cartSidebar");
        const closeCart = document.getElementById("closeCart");
        const cartItemsContainer = document.getElementById("cartItemsContainer");
        const cartTotalAmount = document.getElementById("cartTotalAmount");
        const cartBadge = document.getElementById("cartBadge");
        let cart = [];

        function toggleCart() {
          cartSidebar.classList.toggle("active");
          cartOverlay.classList.toggle("active");
        }

        cartBtn.addEventListener("click", toggleCart);
        cartOverlay.addEventListener("click", toggleCart);
        closeCart.addEventListener("click", toggleCart);

        function updateCart() {
          cartItemsContainer.innerHTML = "";
          let total = 0;
          let itemCount = 0;

          if (cart.length === 0) {
            cartItemsContainer.innerHTML = "<p style='color: var(--color-text-muted); text-align: center; margin-top: 40px;'>Your cart is empty.</p>";
          }
          cart.forEach((item, index) => {
            total += item.price * item.qty;
            itemCount += item.qty;

            const itemEl = document.createElement("div");
            itemEl.className = "cart-item";
            itemEl.innerHTML = `
              <img src="${item.img}" class="cart-item-img">
              <div class="cart-item-info">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
              </div>
              <div class="cart-item-controls">
                <button class="qty-btn minus" data-index="${index}">-</button>
                <span>${item.qty}</span>
                <button class="qty-btn plus" data-index="${index}">+</button>
              </div>
            `;
            cartItemsContainer.appendChild(itemEl);
          });

          cartTotalAmount.textContent = "$" + total.toFixed(2);
          cartBadge.textContent = itemCount;
          document.querySelectorAll(".qty-btn.minus").forEach(btn => {
            btn.addEventListener("click", (e) => {
              const idx = e.target.getAttribute("data-index");
              if (cart[idx].qty > 1) {
                cart[idx].qty--;
              } else {
                cart.splice(idx, 1);
              }
              updateCart();
            });
          });

          document.querySelectorAll(".qty-btn.plus").forEach(btn => {
            btn.addEventListener("click", (e) => {
              const idx = e.target.getAttribute("data-index");
              cart[idx].qty++;
              updateCart();
            });
          });
        }

        document.querySelectorAll(".btn-add-cart, .btn-claim").forEach(btn => {
          btn.addEventListener("click", (e) => {
            e.preventDefault();
            const card = e.target.closest(".brew-card, .combo-card");
            let titleEl = card.querySelector(".brew-title") || card.querySelector(".combo-title");
            let priceEl = card.querySelector(".brew-price") || card.querySelector(".combo-price");
            let imgEl = card.querySelector(".brew-image") || card.querySelector(".combo-image");
            const title = titleEl.textContent;
            const priceStr = priceEl.textContent;
            const price = parseFloat(priceStr.replace('$', ''));
            const img = imgEl.src;
            const existingItem = cart.find(item => item.title === title);
            if (existingItem) {
              existingItem.qty++;
            } else {
              cart.push({ title, price, img, qty: 1 });
            }
            
            updateCart();
            cartBtn.style.transform = "scale(1.2)";
            setTimeout(() => { cartBtn.style.transform = "scale(1)"; }, 200);
          });
        });

        // empty cart
        updateCart();
      });