
const cartCheckoutProtocol = () => {
    // var digitElement = document.getElementById("digit");
    // document.getElementById("minus").addEventListener("click", function () {
    //   let currentValue = parseInt(digitElement.textContent);
    //   if (currentValue > 0) {
    //     digitElement.textContent = currentValue - 1;
    //   }
  
    //   priceAggregator();
    // });
  
    // document.getElementById("plus").addEventListener("click", function () {
    //   let currentValue = parseInt(digitElement.textContent);
    //   digitElement.textContent = currentValue + 1;
  
    //   priceAggregator();
    // });
  
    // function priceAggregator() {
    //   function isValidNumber(num) {
    //     return !isNaN(num);
    //   }
  
    //   const grossTotalCostText = document.getElementById("gross-total-cost");
    //   const netTotalCostText = document.getElementById("net-total-cost");
  
    //   const itemPricePerOne = parseFloat(
    //     document.getElementById("current-price").textContent
    //   );
    //   const itemNum = parseFloat(
    //     document.getElementById("digit").textContent
    //   );
  
    //   if (isValidNumber(deliveryFee)) {
    //     var deliveryFee = parseFloat(
    //       document.getElementById("delivery-fee").textContent
    //     );
    //   } else {
    //     var deliveryFee = 0;
    //   }
  
    //   grossTotalCostText.textContent = itemPricePerOne * itemNum;
    //   netTotalCostText.textContent = itemPricePerOne * itemNum - deliveryFee;
    // }
  
    // priceAggregator();
  
    const cartData = {
      paymentdata: [
        {
          name: "PayPal",
          icon: '<img src="./assets/images/co-paypal.svg" style="height: 25px; vertical-align: middle;">',
        },
        {
          name: "Stripe",
          icon: '<img src="./assets/images/co-stripe.svg" style="height: 25px; vertical-align: middle;">',
        },
        {
          name: "Paystack",
          icon: '<img src="./assets/images/co-paystack.svg" style="height: 25px; vertical-align: middle;">',
        },
        {
          name: "Flutterwave",
          icon: '<img src="./assets/images/co-flutterwave.svg" style="height: 25px; vertical-align: middle;">',
        },
        {
          name: "Razorpay",
          icon: '<img src="./assets/images/co-razorpay.svg" style="height: 25px; vertical-align: middle;">',
        },
      ],
  
      countriesData: [
        {
          country: "USA",
          code: "+1",
          states: [
            {
              name: "California",
              cities: ["Los Angeles", "San Francisco", "San Diego"],
            },
            {
              name: "Texas",
              cities: ["Houston", "Dallas", "Austin"],
            },
          ],
        },
  
        {
          country: "Canada",
          code: "+1",
          states: [
            {
              name: "Ontario",
              cities: ["Toronto", "Ottawa", "Hamilton"],
            },
            {
              name: "Quebec",
              cities: ["Montreal", "Quebec City", "Laval"],
            },
          ],
        },
  
        {
          country: "UK",
          code: "+44",
          states: [
            {
              name: "England",
              cities: ["London", "Manchester", "Birmingham"],
            },
            {
              name: "Scotland",
              cities: ["Edinburgh", "Glasgow", "Aberdeen"],
            },
          ],
        },
      ],
    };
  
    // document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("billing-info");
    const inputs = Array.from(form.querySelectorAll("input, textarea, select"));
  
    inputs.forEach((input) => {
      // Handle Enter key press
      input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          moveToNextInput(input, inputs);
          event.preventDefault(); // Prevent form submission on Enter
        }
      });
    });
  
    function moveToNextInput(currentInput, inputs) {
      const currentIndex = inputs.indexOf(currentInput);
      for (let i = currentIndex + 1; i < inputs.length; i++) {
        if (
          inputs[i].value === "" &&
          !inputs[i].disabled &&
          inputs[i].type !== "hidden"
        ) {
          inputs[i].focus();
          break;
        }
      }
    }
  
    const countrySelect = document.getElementById("country");
    const stateSelect = document.getElementById("region");
    const citySelect = document.getElementById("city");
    // const paymentSelect = document.getElementById("payment-options");
    const placeOrderButton = document.getElementById("checkout-s-btn");
    const customSelect = document.getElementById("checkout-payment-methods");
    const selectSelected = customSelect.querySelector(".payment-options");
    const selectItems = customSelect.querySelector(".select-options");
    const paymentOptions = document.getElementById("payment-options");
    const validationMessage = document.getElementById("validationMessage");
    const fNameInput = document.getElementById("fname");
    const lNameInput = document.getElementById("lname");
    const emailInput = document.getElementById("email");
    const addressText = document.getElementById("address");
    // const countrySelect = document.getElementById("country");
    // const stateSelect = document.getElementById("region");
    // const citySelect = document.getElementById("city");
    // const placeOrderButton = document.getElementById("checkout-s-btn");
    // const paymentOptions = document.getElementById("payment-options");
    // const validationMessage = document.getElementById("validationMessage");
  
    // Populate payment
    // selectItems.innerHTML = '<div ></div>';
    selectSelected.innerHTML =
      '<div class="pay-options-placeholder" >Payment Options</div>';
  
    cartData.paymentdata.forEach((method) => {
      const optionDiv = document.createElement("div");
      if (method.icon.startsWith("<img")) {
        optionDiv.innerHTML = `${method.icon} ${method.name}`;
      } else {
        optionDiv.innerHTML = `<span class="iconify" data-icon="${method.icon}" style="vertical-align: middle;"></span> ${method.name}`;
      }
      optionDiv.addEventListener("click", function () {
        selectSelected.innerHTML = this.innerHTML;
        selectItems.style.display = "none";
        validationMessage.textContent = "";
      });
      selectItems.appendChild(optionDiv);
    });
  
    selectSelected.addEventListener("click", function () {
      selectItems.style.display = "flex";
    });
  
    document.addEventListener("click", function (e) {
      if (!customSelect.contains(e.target)) {
        selectItems.style.display = "none";
      }
    });
  
    // Populate country select
    cartData.countriesData.forEach((country) => {
      const option = document.createElement("option");
      option.value = country.country;
      option.textContent = country.country;
      countrySelect.appendChild(option);
    });
  
    countrySelect.addEventListener("change", () => {
      const selectedCountry = cartData.countriesData.find(
        (c) => c.country === countrySelect.value
      );
  
      // // Populate payment
      // selectItems.innerHTML = '<div ></div>';
      // selectSelected.innerHTML = '<div class="disabled" >Payment Options</div>';
      // selectSelected.disabled = !selectedCountry;
  
      // if (selectedCountry) {
      // selectSelected.classList.add("active");
  
      // } else {
      //   selectSelected.classList.remove("active");
  
      //   selectSelected.addEventListener("click", function () {
      //     selectItems.style.display = "none";
      //   });
      // }
  
      // Populate states/regions
      stateSelect.innerHTML = '<option value="">State/Region</option>';
      citySelect.innerHTML = '<option value="">City</option>';
      stateSelect.disabled = !selectedCountry;
      citySelect.disabled = true;
  
      if (selectedCountry) {
        selectedCountry.states.forEach((state) => {
          const option = document.createElement("option");
          option.value = state.name;
          option.textContent = state.name;
          stateSelect.appendChild(option);
        });
      }
      validateForm();
    });
  
    stateSelect.addEventListener("change", () => {
      const selectedCountry = cartData.countriesData.find(
        (c) => c.country === countrySelect.value
      );
      const selectedState = selectedCountry
        ? selectedCountry.states.find((s) => s.name === stateSelect.value)
        : null;
  
      // Populate cities
      citySelect.innerHTML = '<option value="">City</option>';
      citySelect.disabled = !selectedState;
  
      if (selectedState) {
        selectedState.cities.forEach((city) => {
          const option = document.createElement("option");
          option.value = city;
          option.textContent = city;
          citySelect.appendChild(option);
        });
      }
      validateForm();
    });
  
    placeOrderButton.addEventListener("click", validateForm);
    // });
  
    function validatePhoneInput(event) {
      const input = event.target;
      const validCharacters = /^[0-9+]*$/;
  
      if (!validCharacters.test(input.value)) {
        input.value = input.value.slice(0, -1);
      }
      validateForm();
    }
  
    function cladestineFun(elem) {
      input.addEventListener("mouseup", () => {
        if (elem.value === "") {
          return false;
        } else {
          return true;
        }
      });
    }
  
    const isPaymentOptionSelected = () => {
      if (
        !paymentOptions.innerHTML.includes("<div") &&
        paymentOptions.innerHTML != "Payment Options"
      ) {
        console.log(paymentOptions.textContent);
        return true;
      } else {
        return false;
      }
    };
  
    console.log(isPaymentOptionSelected());
  
    function validateForm() {
      const isFormValid =
        fNameInput.value !== "" &&
        lNameInput.value !== "" &&
        emailInput.value !== "" &&
        emailInput.value.includes("@") &&
        emailInput.value.includes(".com") &&
        addressText.value !== "" &&
        countrySelect.value !== "" &&
        stateSelect.value !== "" &&
        citySelect.value !== "" &&
        isPaymentOptionSelected();
  
      // placeOrderButton.disabled = !isFormValid;
  
      return isFormValid;
    }
  
    // Get the checkout button
    const checkoutBtn = document.getElementById("checkout-s-btn");
  
    // Add event listener to the checkout button
    checkoutBtn.addEventListener("click", () => {
      console.log(isPaymentOptionSelected());
      const primeValidation = validateForm();
      if (primeValidation) {
        console.log("Overlay");
        // Get the overlay
        var overlay = document.getElementById("overlay");
  
        // Get the checkout window
        var checkoutBtnPopup = document.getElementById("checkout-btn-popup");
  
        // Function to show the checkout window
        function coShowPopup() {
          checkoutBtnPopup.classList.add("active");
          overlay.classList.add("active");
        }
  
        coShowPopup();
        document.addEventListener("click", function (event) {
          if (
            !checkoutBtn.contains(event.target) &&
            !checkoutBtnPopup.contains(event.target) &&
            checkoutBtnPopup.classList.contains("active") &&
            !contactVendorPopUp.classList.contains("active")
          ) {
            checkoutBtnPopup.classList.remove("active");
            // overlay.classList.remove("active");
          }
        });
  
        // Get the Contact Vendor button
        var contactVendorBtn = document.getElementById("contact-vendor-btn");
  
        // Get the Contact Vendor Window
        var contactVendorPopUp = document.getElementById("vendor-cont-popup");
  
        // Function to show the Contact Vendor window
        function contShowPopup() {
          contactVendorPopUp.classList.add("active");
        }
  
        // Add event listener to the Contact Vendor button
        contactVendorBtn.addEventListener("click", () => {
          contShowPopup();
          document.addEventListener("click", function (event) {
            var closeContactVendorPopUp =
              document.getElementById("vendor-btn-close");
            if (
              closeContactVendorPopUp.contains(event.target) &&
              contactVendorPopUp.classList.contains("active")
            ) {
              contactVendorPopUp.classList.remove("active");
            }
          });
        });
  
        // Get the view receipt button
        var viewReceiptBtn = document.getElementById("view-receipt-btn");
  
        // Get the view receipt window
        var receiptPopUpWin = document.getElementById("receipt-btn-popup");
  
        // Function to show the view receipt window
        function receiptPopup() {
          receiptPopUpWin.classList.add("active");
          checkoutBtnPopup.classList.remove("active");
          overlay.classList.add("active");
        }
  
        // Add event listener to the view receipt button
        viewReceiptBtn.addEventListener("click", () => {
          if (!contactVendorPopUp.classList.contains("active")) {
            receiptPopup();
          }
          var closeReceipt = document.querySelector(".receipt-close-btn");
          closeReceipt.addEventListener("click", function () {
            if (receiptPopUpWin.classList.contains("active")) {
              receiptPopUpWin.classList.remove("active");
              // overlay.classList.remove("active");
            }
          });
        });
      } else {
        if (!isPaymentOptionSelected()) {
          console.log("Not Selected");
          validationMessage.textContent =
            "Please select your preferred payment option.";
          paymentOptions.focus();
        } else {
          validationMessage.textContent = "";
        }
  
        if (
          emailInput.value === "" ||
          !emailInput.value.includes("@") ||
          !emailInput.value.includes(".com")
        ) {
          emailInput.setCustomValidity(
            "Please fill enter your email address properly."
          );
          emailInput.reportValidity();
        }
  
        if (citySelect.value === "") {
          citySelect.setCustomValidity("Please select a country.");
          citySelect.reportValidity();
        }
  
        if (stateSelect.value === "") {
          stateSelect.setCustomValidity("Please select a state/region.");
          stateSelect.reportValidity();
        }
  
        if (addressText.value === "") {
          addressText.setCustomValidity("Please fill in your address.");
          addressText.reportValidity();
        }
  
        if (countrySelect.value === "") {
          countrySelect.setCustomValidity("Please select a city.");
          countrySelect.reportValidity();
        }
  
        if (lNameInput.value === "") {
          lNameInput.setCustomValidity("Please enter your last name.");
          lNameInput.reportValidity();
        }
  
        if (fNameInput.value === "") {
          fNameInput.setCustomValidity("Please enter your first name.");
          fNameInput.reportValidity();
        }
      }
    });
  
    loadCart();
  };
  
  const clearCart = () => {
    // const emptyCartElem = document.getElementById("empty-cart-btn");
    const cart = document.getElementById("cart");
    cart.innerHTML = "";
    sessionStorage.removeItem("cartData");
  };
  
  const addToCart = () => {
    const cartData = JSON.parse(sessionStorage.getItem("cartData")) || {};
    const cartDiv = document.getElementById("cart");
    const cartDivLeft = document.createElement("div");
    const cartItemDiv = document.createElement("div");
    const removeItemBtn = document.createElement("img");
    const itemImage = document.createElement("img");
    const itemTxtDiv = document.createElement("div");
    // const itemDetTxt = document.createElement("p");
    const itemDetNameTxt = document.createElement("span");
    const itemDetTypeTxt = document.createElement("span");
    const itemCounterDiv = document.createElement("div");
    const itemCounterMinus = document.createElement("button");
    const itemCounterDigit = document.createElement("span");
    const itemCounterPlus = document.createElement("button");
    const productPriceContainer = document.createElement("p");
    const productPriceCurrency = document.createElement("span");
    const productPriceDigit = document.createElement("span");
  
    // itemTxtDiv.style.backgroundColor = "black";
    // itemTxtDiv.textContent = "Love";
    // cartDiv.appendChild(itemTxtDiv);
    // console.log("Nonesense");
  
    const uniqueId = `${getTargetProduct()["productName"]}-${
      document.getElementById("shop-product-image").src
    }`.replace(/\s+/g, "-").toLowerCase();
    if (!Object.keys(cartData).includes(uniqueId)) {
      const newItemData = {
        uniqueid: uniqueId,
        removeitembtnsrc: "./assets/images/remove-item-btn.svg",
        itemimagesrc: document.getElementById("shop-product-image").src,
        itemdetnametxt: getTargetProduct()["productName"],
        itemdettypetxt: getTargetProduct()["collectionType"],
        itemcounterdigit: document.getElementById("digit").textContent,
        productpricecurrency: document.getElementById(
          "shop-product-price-currency"
        ).textContent,
        productpricedigit: document.getElementById("shop-product-price-digit")
          .textContent,
      };
      cartItemDiv.className = "cart-item";
      cartItemDiv.id = uniqueId;
      cartDivLeft.className = "cart-div-left";
      itemTxtDiv.className = "item-txt-div";
      itemCounterDiv.className = "co-item-counter";
  
      removeItemBtn.src = newItemData["removeitembtnsrc"];
      removeItemBtn.className = "remove-item-btn";
      removeItemBtn.id = "remove-item-btn";
      removeItemBtn.setAttribute("alt", "remove-item-btn");
  
      itemImage.src = newItemData["itemimagesrc"];
      itemImage.className = "co-item-image";
      itemImage.id = "co-item-image";
      itemImage.setAttribute("alt", "item-icon");
  
      itemDetNameTxt.textContent = newItemData["itemdetnametxt"];
      itemDetNameTxt.className = "co-item-name";
      itemDetNameTxt.id = "co-item-name";
  
      itemDetTypeTxt.textContent = newItemData["itemdettypetxt"];
      itemDetTypeTxt.className = "co-item-type";
      itemDetTypeTxt.id = "co-item-type";
  
      itemCounterMinus.textContent = "-";
      itemCounterMinus.className = "co-item-count-minus";
      itemCounterMinus.id = "co-item-count-minus";
  
      itemCounterDigit.textContent = newItemData["itemcounterdigit"];
      itemCounterDigit.className = "co-item-qty";
      itemCounterDigit.id = "co-item-qty";
  
      itemCounterPlus.textContent = "+";
      itemCounterPlus.className = "co-item-count-plus";
      itemCounterPlus.id = "co-item-count-plus";
  
      productPriceCurrency.textContent = newItemData["productpricecurrency"];
      productPriceCurrency.className = "co-price-currency";
      productPriceCurrency.id = "co-price-currency";
  
      productPriceDigit.textContent = newItemData["productpricedigit"];
      productPriceDigit.className = "co-price-digit";
      productPriceDigit.id = "co-price-digit";
  
      cartDivLeft.appendChild(removeItemBtn);
      cartDivLeft.appendChild(itemImage);
      itemTxtDiv.appendChild(itemDetNameTxt);
      itemTxtDiv.appendChild(itemDetTypeTxt);
      cartDivLeft.appendChild(itemTxtDiv);
      itemCounterDiv.appendChild(itemCounterMinus);
      itemCounterDiv.appendChild(itemCounterDigit);
      itemCounterDiv.appendChild(itemCounterPlus);
      cartDivLeft.appendChild(itemCounterDiv);
      productPriceContainer.appendChild(productPriceCurrency);
      productPriceContainer.appendChild(productPriceDigit);
  
      cartItemDiv.appendChild(cartDivLeft);
      cartItemDiv.appendChild(productPriceContainer);
      cartDiv.appendChild(cartItemDiv);
  
      cartData[uniqueId] = newItemData;
      sessionStorage.setItem("cartData", JSON.stringify(cartData));
      console.log(cartData);
    } else {
      console.log("duplicate");
  
      const targetItem = cartData[uniqueId];
      let targetItemId = uniqueId.replace(/([:\/])/g, "\\$1");
      let selector = `#${targetItemId} #co-price-digit`;
      const targetPriceElem = document.querySelector(selector);
      console.log(selector);
      return;
    }
  };
  
  const loadCart = () => {
    const cartData = JSON.parse(sessionStorage.getItem("cartData")) || {};
  
    Object.values(cartData).forEach((item) => {
      const cartDiv = document.getElementById("cart");
      const cartDivLeft = document.createElement("div");
      const cartItemDiv = document.createElement("div");
      const removeItemBtn = document.createElement("img");
      const itemImage = document.createElement("img");
      const itemTxtDiv = document.createElement("div");
      // const itemDetTxt = document.createElement("p");
      const itemDetNameTxt = document.createElement("span");
      const itemDetTypeTxt = document.createElement("span");
      const itemCounterDiv = document.createElement("div");
      const itemCounterMinus = document.createElement("button");
      const itemCounterDigit = document.createElement("span");
      const itemCounterPlus = document.createElement("button");
      const productPriceContainer = document.createElement("p");
      const productPriceCurrency = document.createElement("span");
      const productPriceDigit = document.createElement("span");
  
      // const uniqueId = `${getTargetProduct()["productName"]}-${
      //   document.getElementById("shop-product-image").src
      // }`;
      // const newItemData = {
      //   removeitembtnsrc: "./assets/images/remove-item-btn.svg",
      //   itemimagesrc: document.getElementById("shop-product-image").src,
      //   itemdetnametxt: getTargetProduct()["productName"],
      //   itemdettypetxt: getTargetProduct()["collectionType"],
      //   itemcounterdigit: document.getElementById("digit").textContent,
      //   productpricecurrency: document.getElementById(
      //     "shop-product-price-currency"
      //   ).textContent,
      //   productpricedigit: document.getElementById("shop-product-price-digit")
      //     .textContent,
      // };
      cartItemDiv.className = "cart-item";
      cartDivLeft.className = "cart-div-left";
      itemTxtDiv.className = "item-txt-div";
      itemCounterDiv.className = "co-item-counter";
  
      removeItemBtn.src = item["removeitembtnsrc"];
      removeItemBtn.className = "remove-item-btn";
      removeItemBtn.id = "remove-item-btn";
      removeItemBtn.setAttribute("alt", "remove-item-btn");
  
      itemImage.src = item["itemimagesrc"];
      itemImage.className = "co-item-image";
      itemImage.id = "co-item-image";
      itemImage.setAttribute("alt", "item-icon");
  
      itemDetNameTxt.textContent = item["itemdetnametxt"];
      itemDetNameTxt.className = "co-item-name";
      itemDetNameTxt.id = "co-item-name";
  
      itemDetTypeTxt.textContent = item["itemdettypetxt"];
      itemDetTypeTxt.className = "co-item-type";
      itemDetTypeTxt.id = "co-item-type";
  
      itemCounterMinus.textContent = "-";
      itemCounterMinus.className = "co-item-count-minus";
      itemCounterMinus.id = "co-item-count-minus";
  
      itemCounterDigit.textContent = item["itemcounterdigit"];
      itemCounterDigit.className = "co-item-qty";
      itemCounterDigit.id = "co-item-qty";
  
      itemCounterPlus.textContent = "+";
      itemCounterPlus.className = "co-item-count-plus";
      itemCounterPlus.id = "co-item-count-plus";
  
      productPriceCurrency.textContent = item["productpricecurrency"];
      productPriceCurrency.className = "co-price-currency";
      productPriceCurrency.id = "co-price-currency";
  
      productPriceDigit.textContent = item["productpricedigit"];
      productPriceDigit.className = "co-price-digit";
      productPriceDigit.id = "co-price-digit";
  
      cartDivLeft.appendChild(removeItemBtn);
      cartDivLeft.appendChild(itemImage);
      itemTxtDiv.appendChild(itemDetNameTxt);
      itemTxtDiv.appendChild(itemDetTypeTxt);
      cartDivLeft.appendChild(itemTxtDiv);
      itemCounterDiv.appendChild(itemCounterMinus);
      itemCounterDiv.appendChild(itemCounterDigit);
      itemCounterDiv.appendChild(itemCounterPlus);
      cartDivLeft.appendChild(itemCounterDiv);
      productPriceContainer.appendChild(productPriceCurrency);
      productPriceContainer.appendChild(productPriceDigit);
  
      cartItemDiv.appendChild(cartDivLeft);
      cartItemDiv.appendChild(productPriceContainer);
      cartDiv.appendChild(cartItemDiv);
    });
    console.log(cartData);
  };
  
  // Load the modal HTML into the placeholder
  fetch("checkout-modal.html")
    .then((response) => response.text())
    .then((data) => {
      document.getElementById("checkout").innerHTML = data;
      cartCheckoutProtocol();
    });
  
  const openCartCheckout = () => {
    // Get the overlay
    let outerOverlay = document.getElementById("overlay");
  
    // Get the checkout window
    let checkoutSection = document.getElementById("checkout");
  
    // show the cart/checkout window
    checkoutSection.classList.add("active");
    outerOverlay.classList.add("active");
    console.log("Done");
  };
  
  const closeCheckout = () => {
    const checkout = document.getElementById("checkout");
    let outerOverlay = document.getElementById("overlay");
    checkout.classList.remove("active");
    outerOverlay.classList.remove("active");
  };
  