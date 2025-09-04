const cartCountEl = document.getElementById("cart-count");
    const addToCartBtns = document.querySelectorAll(".add-to-cart");
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    function updateCartCount() {
      const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
      cartCountEl.textContent = totalQty;
    }
    updateCartCount();
    addToCartBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        const name = btn.dataset.name;
        const price = parseFloat(btn.dataset.price);
        const img = btn.dataset.img;
        const existingItem = cart.find(item => item.name === name);
        if (existingItem) {
          existingItem.qty += 1;
        } else {
          cart.push({ name, price, img, qty: 1 });
        }
        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartCount();
      });
    });
