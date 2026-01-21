document.addEventListener("DOMContentLoaded", () => {
  const popup = document.getElementById("variant-popup");
  const popupContent = document.querySelector(".popup-content");

  document.querySelectorAll(".open-variant-popup").forEach((button) => {
    button.addEventListener("click", () => {
      const product_name = button.getAttribute("data-product-name");
      const product_price = button.getAttribute("data-product-price");
      const product_image = button.getAttribute("data-product-image");
      const variants = JSON.parse(button.getAttribute("data-variants"));

      const attributes = {};
      variants.forEach((variant) => {
        if (variant.hasOwnProperty("options") && typeof variant.options === "object") {
          Object.entries(variant.options).forEach(([key, value]) => {
            if (!attributes[key]) attributes[key] = new Set();
            attributes[key].add(value);
          });
        } else {
          console.warn("Variant missing 'options' property:", variant);
        }
      });

      // Generate select fields with first option preselected
      const attributeSelectors = Object.entries(attributes)
        .map(([key, values]) => {
          const firstValue = Array.from(values)[0]; // Get first available value
          return `
            <div class="w-full py-2">
              <p class="font-Golos text-md"><label for="popup-${key}">${key}</label></p>
              <select class="border border-black w-full p-2 py-3 mt-1" id="popup-${key}" data-attribute="${key}">
                ${Array.from(values)
                  .map((value) => `<option value="${value}" ${value === firstValue ? "selected" : ""}>${value}</option>`)
                  .join("")}
              </select>
            </div>
          `;
        })
        .join("");

      // Populate popup
      popupContent.innerHTML = `
        <button class="variant_close py-4" type="button" id="popup-close">
          <svg class="h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><path d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"/></svg>
        </button>
        <div class="text-start grid md:grid-cols-2 gap-4">
          <img src="${product_image}" alt="${product_name}" height="100%" width="100%" />
          <div>
            <h2 class="font-Golos font-semibold text-xl md:text-2xl uppercase">${product_name}</h2>
            <b class="block font-Golos text-md pt-2">${product_price}</b>
            <form id="popup-variant-form">
              <div class="pb-4">
                ${attributeSelectors || "<p>No attributes found.</p>"}
              </div>
              <button class="bg-green hover:bg-transparent duration-300 border border-green group text-white hover:text-green text-center gap-4 w-full px-4 sm:px-10 py-1 md:py-3 disabled:opacity-60" type="button" id="popup-add-to-cart" disabled>
                <span class="font-Golos max-[390px]:text-xs text-sm md:text-xl font-semibold leading-normal">
                  Add to Cart
                </span>  
              </button>
              <button class="mt-3 hover:bg-green bg-transparent duration-300 border border-green group hover:text-white text-green text-center gap-4 w-full px-4 sm:px-10 py-1 md:py-3 disabled:opacity-60" type="button" id="popup-buy-now" disabled>
                <span class="font-Golos max-[390px]:text-xs text-sm md:text-xl font-semibold leading-normal">
                  Buy It Now
                </span>
              </button>
            </form>
          </div>
        </div>
      `;

      // Show popup
      popup.style.display = "flex";

      // Close popup
      document.getElementById("popup-close").addEventListener("click", () => {
        popup.style.display = "none";
      });

      // Update available variants when selection changes
      document.querySelectorAll("select[data-attribute]").forEach((select) => {
        select.addEventListener("change", updateAvailableVariants);
      });

      function updateAvailableVariants() {
        const selectedOptions = {};
        document.querySelectorAll("select[data-attribute]").forEach((select) => {
          selectedOptions[select.getAttribute("data-attribute")] = select.value;
        });

        // Find matching variant
        const matchingVariant = variants.find((variant) =>
          Object.keys(selectedOptions).every(
            (key) => !selectedOptions[key] || variant.options[key] === selectedOptions[key]
          )
        );

        const addToCartButton = document.getElementById("popup-add-to-cart");
        const buyNowButton = document.getElementById("popup-buy-now");

        if (matchingVariant && matchingVariant.inventory_quantity > 0) {
  fetch('/cart.js')
  .then(response => response.json())
  .then(cart => {
    console.log("Cart Data:", cart); // Debugging: Check cart structure

    let variantIdToCheck = matchingVariant.id; // Ensure this is correct
    let item = cart.items.find(item => item.variant_id == variantIdToCheck); // Ensure correct property

    if (item) {
      console.log(`Variant is in the cart with quantity: ${item.quantity}`);
    } else {
      console.log('Variant is not in the cart');
    }
  })
  .catch(error => console.error("Error fetching cart:", error));


  addToCartButton.disabled = false;
  buyNowButton.disabled = false;
  addToCartButton.setAttribute("data-variant-id", matchingVariant.id);
  buyNowButton.setAttribute("data-variant-id", matchingVariant.id);
}
 else {
          addToCartButton.disabled = true;
          buyNowButton.disabled = true;
        }
      }

      // Auto-select first option and update the variant availability
      updateAvailableVariants();

      // Add to Cart
      document.getElementById("popup-add-to-cart").addEventListener("click", () => {
        const selectedVariantId = document.getElementById("popup-add-to-cart").getAttribute("data-variant-id");
        if (!selectedVariantId) return;

        const selectedVariant = variants.find((variant) => variant.id === selectedVariantId);

        if (selectedVariant && selectedVariant.inventory_quantity > 0) {
          fetch("/cart/add.js", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              id: selectedVariantId,
              quantity: 1,
            }),
          })
            .then((response) => response.json())
            .then(() => {
              popupContent.innerHTML = `
                <p class="success-message" style="color: green; font-weight: bold;">Product added to cart successfully!</p>
              `;
              setTimeout(() => {
                popup.style.display = "none";
              }, 2000);
            })
            .catch((error) => {
              console.error("Error adding to cart:", error);
              popupContent.innerHTML = `
                <p class="error-message" style="color: red; font-weight: bold;">Failed to add product to cart. Please try again.</p>
              `;
              setTimeout(() => {
                popup.style.display = "none";
              }, 2000);
            });
        }
      });

      // Buy It Now
      document.getElementById("popup-buy-now").addEventListener("click", () => {
        const selectedVariantId = document.getElementById("popup-buy-now").getAttribute("data-variant-id");
        if (!selectedVariantId) return;
      
        // Add product to cart before redirecting to checkout
        fetch("/cart/add.js", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id: selectedVariantId,
            quantity: 1,
          }),
        })
          .then((response) => response.json())
          .then(() => {
            // Redirect to checkout after product is added
            window.location.href = "/checkout";
          })
          .catch((error) => {
            console.error("Error adding product for checkout:", error);
          });
      });
    });
  });
});
