    const cartItemsEl = document.getElementById("cart-items");
    const subtotalEl = document.getElementById("subtotal");
    const grandTotalEl = document.getElementById("grand-total");
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    function renderCart() {
      cartItemsEl.innerHTML = "";
      let subtotal = 0;

      if (cart.length === 0) {
        cartItemsEl.innerHTML = `<p class="text-center text-muted">Your cart is empty.</p>`;
      }

      cart.forEach((item, index) => {
        subtotal += item.price * item.qty;
        const div = document.createElement("div");
        div.classList.add("product-card");
        div.innerHTML = `
          <img src="${item.img}" alt="${item.name}">
          <div class="product-info">
            <h6>${item.name}</h6>
            <p class="mb-1">₹${item.price} × ${item.qty}</p>
            <p class="mb-0 fw-bold">₹${item.price * item.qty}</p>
          </div>
          <div class="d-flex align-items-center">
            <div class="qty-group">
              <button class="qty-btn btn-decrease" data-index="${index}">−</button>
              <input type="number" value="${item.qty}" min="1" class="qty-input" data-index="${index}">
              <button class="qty-btn btn-increase" data-index="${index}">+</button>
            </div>
            <button class="btn-remove" data-index="${index}">
              <i class="bi bi-trash"></i>
            </button>
          </div>
        `;
        cartItemsEl.appendChild(div);
      });

      subtotalEl.textContent = subtotal;
      grandTotalEl.textContent = cart.length > 0 ? subtotal + 66 : 0;
      localStorage.setItem("cart", JSON.stringify(cart));
    }

    cartItemsEl.addEventListener("click", (e) => {
      const index = e.target.dataset.index;
    
      if (e.target.classList.contains("btn-increase")) {
        cart[index].qty++;
        renderCart();
      }
      if (e.target.classList.contains("btn-decrease")) {
        if (cart[index].qty > 1) cart[index].qty--;
        renderCart();
      }
      if (e.target.closest(".btn-remove")) {
        cart.splice(index, 1);
        renderCart();
      }
    });
    cartItemsEl.addEventListener("input", (e) => {
      if (e.target.classList.contains("qty-input")) {
        const index = e.target.dataset.index;
        let val = parseInt(e.target.value);
        if (isNaN(val) || val < 1) val = 1;
        cart[index].qty = val;
        renderCart();
      }
    });
    renderCart();
