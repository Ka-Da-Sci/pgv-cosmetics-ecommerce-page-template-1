const  sections=[
    {
        title:"header",
        image: "./assets/screenshots/header.png",
        html:`<section class="header">
        <header>
          <a href="./index.html" class="logo"
            ><img src="./assets/images/logo-with-name.svg" alt="logo"
          /></a>
          <!-- <div class="logo"><img src="./assets/images/ph_coda-logo-duotone.png" alt="logo"><p>Logo</p></div> -->
          <nav>
            <a class="active" id="home" href="#">Home</a>
            <a class="prod-cl prod-nav" href="./index.html#shop-now">Products</a>
            <a href="./contact-us.html">Contact Us</a>
            <button class="m-site-btn"></button>
          </nav>
          <a href="#shop-now"><button class="site-btn">Shop Now</button></a>
        </header>
        <div class="mobile-menu-toggle">
          <img
            class="icon-menu"
            src="./assets/images/icon-menu.svg"
            alt="icon-menu"
          />
          <img
            class="icon-close-menu"
            src="./assets/images/icon-close-menu.svg"
            alt="icon-close-menu"
          />
        </div>
      </section>
  `
    },

    {
        title: "hero",
        image: "./assets/screenshots/hero.png",
        html: `<section class="hero">
        <div class="flower-perf">
          <img src="./assets/images/flower photo.png" alt="flower-photo" />
          <img src="./assets/images/perfume photo.png" alt="perfume-photo" />
        </div>
        <h1>
          <img
            src="./assets/images/icon-park-solid_lip-gloss.png"
            alt="icon-park-solid_lip-gloss"
          />
          <span>Luscious Lips</span>
        </h1>
        <h2>Discover Your Perfect Gloss</h2>
        <a href="#shop-now" aria-label="Shopping Trolley"
          ><button>Shop Now<i class="fas fa-shopping-cart"></i></button
        ></a>
        <div class="s-top-bottom">
          <a href="#shop-now"
            ><img src="./assets/images/s-ellipse 96.png" alt="product" /><span
              >Aura Gloss</span
            ></a
          >
          <a href="#shop-now"
            ><img src="./assets/images/s-ellipse 97.png" alt="product" /><span
              >Aura Gloss</span
            ></a
          >
          <a href="#shop-now"
            ><img src="./assets/images/s-ellipse 98.png" alt="product" /><span
              >Aura Gloss</span
            ></a
          >
          <a href="#shop-now"
            ><img src="./assets/images/s-ellipse 99.png" alt="product" /><span
              >Aura Gloss</span
            ></a
          >
          <a href="#shop-now"
            ><img src="./assets/images/s-ellipse 100.png" alt="product" /><span
              >Aura Gloss</span
            ></a
          >
        </div>
      </section>`
    },

    {
        title: "products",
        image: "./assets/screenshots/products.png",
        html: `<section id="shop-now" class="shop-cat exclude">
        <h1 id="shop-cat-txt">Shop By Categories</h1>
        <div id="prod-cl-div" class="exclude">
          <div>
            <div>
              <img
                src="./assets/images/Light-Reversible-quilted-satin-jacket 1.png"
                alt="product photo"
              />
            </div>
            <h2>Aura Gloss</h2>
            <p>$50</p>
            <a href="./shop.html"
              ><button>
                <span>Buy Now!</span
                ><img
                  src="./assets/images/icon-shopping-bag.png"
                  alt="icon-shopping-bag"
                /></button
            ></a>
          </div>
          <div>
            <div>
              <img src="./assets/images/image 28.png" alt="product photo" />
            </div>
            <h2>Aura Gloss</h2>
            <p>$50</p>
            <a href="./shop.html"
              ><button>
                <span>Buy Now!</span
                ><img
                  src="./assets/images/icon-shopping-bag.png"
                  alt="icon-shopping-bag"
                /></button
            ></a>
          </div>
          <div>
            <div>
              <img src="./assets/images/image 29.png" alt="product photo" />
            </div>
            <h2>Aura Gloss</h2>
            <p>$50</p>
            <a href="./shop.html"
              ><button>
                <span>Buy Now!</span
                ><img
                  src="./assets/images/icon-shopping-bag.png"
                  alt="icon-shopping-bag"
                /></button
            ></a>
          </div>
          <div>
            <div>
              <img src="./assets/images/image 30.png" alt="product photo" />
            </div>
            <h2>Aura Gloss</h2>
            <p>$50</p>
            <a href="./shop.html"
              ><button>
                <span>Buy Now!</span
                ><img
                  src="./assets/images/icon-shopping-bag.png"
                  alt="icon-shopping-bag"
                /></button
            ></a>
          </div>
          <div>
            <div>
              <img src="./assets/images/image 31.png" alt="product photo" />
            </div>
            <h2>Aura Gloss</h2>
            <p>$50</p>
            <a href="./shop.html"
              ><button>
                <span>Buy Now!</span
                ><img
                  src="./assets/images/icon-shopping-bag.png"
                  alt="icon-shopping-bag"
                /></button
            ></a>
          </div>
          <div>
            <div>
              <img src="./assets/images/image 32.png" alt="product photo" />
            </div>
            <h2>Aura Gloss</h2>
            <p>$50</p>
            <a href="./shop.html"
              ><button>
                <span>Buy Now!</span
                ><img
                  src="./assets/images/icon-shopping-bag.png"
                  alt="icon-shopping-bag"
                /></button
            ></a>
          </div>
          <div>
            <div>
              <img src="./assets/images/image 33.png" alt="product photo" />
            </div>
            <h2>Aura Gloss</h2>
            <p>$50</p>
            <a href="./shop.html"
              ><button>
                <span>Buy Now!</span
                ><img
                  src="./assets/images/icon-shopping-bag.png"
                  alt="icon-shopping-bag"
                /></button
            ></a>
          </div>
          <div class="shop-cat-item last-item">
            <div>
              <img src="./assets/images/image 34.png" alt="product photo" />
            </div>
            <h2>Aura Gloss</h2>
            <p>$50</p>
            <a href="./shop.html"
              ><button>
                <span>Buy Now!</span
                ><img
                  src="./assets/images/icon-shopping-bag.png"
                  alt="icon-shopping-bag"
                /></button
            ></a>
          </div>
        </div>
      </section>`
    },

    {
        title: "brand-repr",
        image: "./assets/screenshots/brand-repr",
        html: `<section class="brand-repr">
        <div class="brand-vid">
          <p>
            Watch The Brand
            <span>Representation</span>
            <img src="./assets/images/play-icon.png" alt="play-button" />
          </p>
        </div>
        <div class="carousel">
          <button class="carousel-btn prev-btn">
            <img src="./assets/images/scroll-btn-left.png" alt="" />
          </button>
          <div class="carousel-container">
            <div class="carousel-track">
              <div class="carousel-item">
                <img
                  src="./assets/images/Light-Reversible-quilted-satin-jacket 1.png"
                  alt="Image 1"
                />
              </div>
              <div class="carousel-item">
                <img src="./assets/images/image 29.png" alt="Image 2" />
              </div>
              <div class="carousel-item">
                <img src="./assets/images/image 30.png" alt="Image 3" />
              </div>
              <div class="carousel-item">
                <img src="./assets/images/image 31.png" alt="Image 4" />
              </div>
              <div class="carousel-item">
                <img src="./assets/images/image 32.png" alt="Image 1" />
              </div>
              <div class="carousel-item">
                <img src="./assets/images/image 33.png" alt="Image 2" />
              </div>
              <div class="carousel-item">
                <img src="./assets/images/image 34.png" alt="Image 3" />
              </div>
              <div class="carousel-item">
                <img src="./assets/images/image 30.png" alt="Image 4" />
              </div>
              <div class="carousel-item">
                <img src="./assets/images/image 31.png" alt="Image 1" />
              </div>
              <div class="carousel-item">
                <img src="./assets/images/image 32.png" alt="Image 2" />
              </div>
              <div class="carousel-item">
                <img src="./assets/images/image 33.png" alt="Image 3" />
              </div>
              <div class="carousel-item">
                <img src="./assets/images/image 34.png" alt="Image 4" />
              </div>
            </div>
          </div>
  
          <button class="carousel-btn next-btn">
            <img src="./assets/images/scroll-btn-right.png" alt="" />
          </button>
        </div>
      </section>`
    },

    {
        title: "featured-prod",
        image: "./assets/screenshots/featured-products.png",
        html: `<section class="featured-prod">
        <h1 id="prod-title-txt">Featured Products</h1>
        <div>
          <a href="./shop.html">
            <img src="./assets/images/Frame 30.png" alt="product photo" />
          </a>
          <h2>Gucci T-shirt</h2>
          <p>$50</p>
        </div>
        <div>
          <a href="./shop.html">
            <img src="./assets/images/image 37.png" alt="product photo" />
          </a>
          <h2>Gucci T-shirt</h2>
          <p>$50</p>
        </div>
        <div>
          <a href="./shop.html">
            <img src="./assets/images/image 330.png" alt="product photo" />
          </a>
          <h2>Gucci T-shirt</h2>
          <p>$50</p>
        </div>
        <div>
          <a href="./shop.html">
            <img src="./assets/images/image 340.png" alt="product photo" />
          </a>
          <h2>Gucci T-shirt</h2>
          <p>$50</p>
        </div>
      </section>`
    },

    {
        title: "footer",
        image: "./assets/screenshots/footer.png",
        html: `<section class="footer">
        <footer>
          <div class="request-txt">
            <h1>Request More Information</h1>
            <p>
              Lift Media, LLC is a clinical stage healthcare company which is
              developing a unique.
            </p>
          </div>
          <a href="./contact-us.html">
            <button>Contact Us</button>
          </a>
          <div class="footer-links">
            <a href="./index.html" class="logo-footer"
              ><img src="./assets/images/footer-logo.svg" alt="logo"
            /></a>
            <!-- <div class="logo-footer"><img src="./assets/images/ph_coda-logo-duotone.png" alt="logo"><p>Logo</p></div> -->
            <div class="footer-nav">
              <a href="#">Home</a>
              <a href="./error404.html">About</a>
              <a href="./error404.html">Private Policy</a>
              <a href="./error404.html">Refund Policy</a>
              <a href="./faq.html">FAQ</a>
            </div>
            <div class="social">
              <a href="https://www.linkedin.com/" aria-label="LinkedIn"
                ><i class="fab fa-linkedin"></i
              ></a>
              <a href="https://www.facebook.com/" aria-label="Facebook"
                ><i class="fab fa-facebook"></i
              ></a>
              <a href="https://www.instagram.com/" aria-label="Instagram"
                ><i class="fab fa-instagram"></i
              ></a>
              <a href="https://www.youtube.com/" aria-label="YouTube"
                ><i class="fab fa-youtube"></i
              ></a>
            </div>
          </div>
          <div class="payment-methods">
            <h1>Methods of Payments</h1>
            <div>
              <img class="paypal" src="./assets/images/paypal.png" alt="paypal" />
              <img class="stripe" src="./assets/images/stripe.png" alt="stripe" />
              <img
                class="paystack"
                src="./assets/images/paystack.png"
                alt="paystack"
              />
              <img
                class="flutterwave"
                src="./assets/images/flutterwave.png"
                alt="flutterwave"
              />
              <!-- <img class="razorpay" src="./assets/images/co-razorpay.png" alt="razorpay"> -->
            </div>
          </div>
        </footer>
      </section>`
    },

    {
        title: "shop",
        image: "./assets/screenshots/shop.png",
        html: `<section class="shop">
        <div class="shop-ph">
            <img src="./assets/images/shop-image 33.png" alt="product photo">
        </div>
        <div class="shop-item">
            <div>
                <h1>Glossy Glamour</h1>
                <p>Women's Collection</p>
            </div>
            <div class="order">
                <h1>$200 <span>$150</span></h1>
                <div class="item-size">
                    <button class="xx-large itemsize active">XXL</button>
                    <button class="x-large itemsize">XL</button>
                    <button class="large itemsize">L</button>
                </div>
                <div class="counter">
                    <button id="minus">-</button>
                    <span id="digit">0</span>
                    <button id="plus">+</button>
                </div>
                <a href="./checkout.html">
                    <button>Continue to Checkout</button>
                </a>
            </div>
        </div>
      </section>`
    },

    {
        title: "checkout",
        image: "./assets/screenshots/checkout.png",
        html: `<section class="checkout">
        <div class="billing-info">
          <h1 id="billing-title-txt">Billing Information</h1>
          <label id="flabel" for="fname">First Name</label>
          <input type="text" id="fname" name="fname" placeholder="Blessed" />
  
          <label id="llabel" for="lname">Last Name</label>
          <input type="text" id="lname" name="lname" placeholder="Ubi" />
  
          <label id="company-label" for="cname"
            >Company Name <span>(Optional)</span></label
          >
          <input type="text" id="cname" name="cname" placeholder="" />
  
          <label id="address-label" for="address">Address</label>
          <textarea
            id="address"
            name="address"
            placeholder="Block 5 Flat 2 Staff Quarters"
          ></textarea>
  
          <label id="country-label" for="country">Country</label>
          <select id="country" name="country">
            <option value="Nigeria">Nigeria</option>
          </select>
  
          <label id="region-label" for="region">Region/State</label>
          <select id="region" name="region">
            <option value="Cross River">Cross River</option>
          </select>
  
          <label id="city-label" for="city">City</label>
          <select id="city" name="city">
            <option value="Calabar">Calabar</option>
          </select>
  
          <label id="email-label" for="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Blessed12345@gmail.com"
          />
  
          <label id="phone-label" for="phone">Phone Number</label>
          <input type="tel" id="phone" name="phone" placeholder="07086692771" />
  
          <label id="notes-label" for="notes"
            >Order Notes <span>(Optional)</span></label
          >
          <textarea
            id="notes"
            name="notes"
            rows="4"
            placeholder="Notes about your order, e.g special notes for delivery"
          ></textarea>
        </div>
  
        <div class="checkout-box">
          <div class="checkout-box2l">
            <div>
              <div class="order-item-ph">
                <img
                  src="./assets/images/shop-image 33.png"
                  alt="product photo"
                />
              </div>
              <div class="calc">
                <p class="co-first">Subtotal <span>(2 items)</span></p>
                <p class="co-third">Delivery Fee</p>
                <p class="co-fifth">Total</p>
              </div>
            </div>
  
            <div>
              <div class="order-item">
                <div class="txt">
                  <h1>Glossy Glamour</h1>
                  <p>Women's Collection</p>
                </div>
                <div class="order-item-info">
                  <h1>$200 <span>$150</span></h1>
                  <div class="order-item-size">
                    <button class="xx-large itemsize active">XXL</button>
                    <button class="x-large itemsize">XL</button>
                    <button class="large itemsize">L</button>
                  </div>
                  <div class="item-counter">
                    <button id="minus">-</button>
                    <span id="digit">0</span>
                    <button id="plus">+</button>
                  </div>
                  <a href="#">
                    <button>Continue to Checkout</button>
                  </a>
                </div>
              </div>
              <div class="calc">
                <p class="co-second">$380,000</p>
                <p class="co-fourth">Free</p>
                <p class="co-sixth">$380,000</p>
              </div>
            </div>
          </div>
          <div class="payment-section">
            <span class="payment-title">Payment Method</span>
  
            <input type="radio" name="payment" id="paypal" />
            <!-- <label for="paypal">PayPal</label> -->
            <img
              class="co-paypal"
              src="./assets/images/co-paypal.png"
              alt="PayPal"
            />
  
            <input type="radio" name="payment" id="stripe" />
            <!-- <label for="stripe">Stripe</label> -->
            <img
              class="co-stripe"
              src="./assets/images/co-stripe.png"
              alt="Stripe"
            />
  
            <input type="radio" name="payment" id="paystack" />
            <!-- <label for="paystack">Paystack</label> -->
            <img
              class="co-paystack"
              src="./assets/images/co-paystack.png"
              alt="Paystack"
            />
  
            <input type="radio" name="payment" id="flutterwave" />
            <!-- <label for="flutterwave">Flutterwave</label> -->
            <img
              class="co-flutterwave"
              src="./assets/images/co-flutterwave.png"
              alt="Flutterwave"
            />
  
            <input type="radio" name="payment" id="razorpay" />
            <!-- <label for="razorpay">Razorpay</label> -->
            <img
              class="co-razorpay"
              src="./assets/images/co-razorpay.png"
              alt="Razorpay"
            />
  
            <button id="checkout-s-btn" class="checkout-s-btn">
              Place Order
            </button>
          </div>
        </div>
  
        <div id="overlay" class="overlay"></div>
        <div id="checkout-btn-popup" class="checkout-btn-popup">
          <img src="./assets/images/popup-gd-icon.png" alt="check-icon" />
          <p class="first-p">Your Order has been placed successfully</p>
          <p class="second-p">Contact Vendor to negotiate delivery options</p>
          <button id="contact-vendor-btn">Contact Vendor</button>
          <button id="view-receipt-btn">View Receipt</button>
  
          <div id="vendor-cont-popup" class="vendor-cont-popup">
            <div class="cont-info">
              <p>Vendor Contact Information</p>
              <img
                id="vendor-btn-close"
                src="./assets/images/btn-close.png"
                alt="btn-close"
              />
            </div>
            <div class="cont-phone">
              <img src="./assets/images/btn-phone.png" alt="btn-phone" />
              <p>(+134) 7069625</p>
            </div>
            <div class="cont-addr">
              <img src="./assets/images/loc-icon.png" alt="loc-icon" />
              <p>ShortStreet Bridgeton, United Kingdom</p>
            </div>
          </div>
        </div>
  
        <div class="receipt-btn-popup" id="receipt-btn-popup">
          <img
            class="receipt-close-btn"
            src="./assets/images/receipt-close-btn.png"
            alt="receipt-close-btn"
          />
          <img
            class="trxn-star-icon"
            src="./assets/images/btn-star-icon.png"
            alt="btn-star-icon"
          />
          <h3>Payment Success</h3>
          <div>
            <div class="trxn-hd">
              <h4>Reference Number</h4>
              <h4>Date</h4>
              <h4>Time</h4>
              <h4>Payment Method</h4>
              <h4>Amount</h4>
            </div>
            <div class="trxn-dt">
              <span>004561984411</span>
              <span>April 24, 2024</span>
              <span>09:32 PM</span>
              <span>Debit Card</span>
              <span>N380,000</span>
            </div>
          </div>
  
          <div class="trxn-dn">
            <div class="trxn-dn-img">
              <img src="./assets/images/download-icon.png" alt="download-icon" />
              <img src="./assets/images/download-icon.png" alt="download-icon" />
            </div>
            <div class="trxn-dn-format">
              <p>Download as PDF Receipt</p>
              <p>Download as Image</p>
            </div>
          </div>
          <img
            class="trxn-barcode"
            src="./assets/images/bar-code.png"
            alt="bar-code"
          />
        </div>
      </section>`
    },

    {
        title: "contact",
        image: "./assets/screenshots/contact.png",
        html: `<section class="contact">
        <div class="contact-form">
            <div>
                <h3>Send us a message </h3>
                <p>Lorem ipsum dolor sit amet consectetur.</p>
            </div>
            <form class="form-container">
                <div class="lname">
                    <!-- <label for="lname">Last Name:</label> -->
                    <input class="cu" type="text" id="lname" name="lastName" placeholder="Last Name" required>
                </div>
                <div class="fname">
                    <!-- <label for="fname">First Name:</label> -->
                    <input class="cu" type="text" id="fname" name="firstName" placeholder="First Name" required>
                </div>
                <div class="email">
                    <!-- <label for="email">Email:</label> -->
                    <input class="cu" type="email" id="email" name="email" placeholder="Email" required>
                </div>
                <div class="phone">
                    <!-- <label for="phone">Phone Number:</label> -->
                    <input class="cu" type="tel" id="phone" name="phone" placeholder="Phone Number" required>
                </div>
                <div class="message">
                    <!-- <label for="message">Message:</label> -->
                    <textarea class="cutxt" id="message" name="message" placeholder="Message" rows="3" required></textarea>
                </div>
                <button type="submit">Send</button>
            </form>                
        </div>
        <div class="contact-ph">
            <img src="./assets/images/Image box.png" alt="product photo">
        </div>
      </section>`
    },

    {
        title: "faq",
        image: "./assets/screenshots/faq.png",
        html: `<section>
        <div class="faq-container">
            <div class="faq">
                <div class="question">
                    <h3>Can I use Spline for free?</h3>
                    <p id="sign0">+</p>
                </div>
                <div class="answer" id="answer0">Yes, totally! The Basic plan is free. You can have unlimited personal files and file viewers. Maximum 1 team project can be created with 2 team files and 2 editors. You also have access to the Spline Library and can publish your scenes with a Spline logo.</div>
            </div>
    
            <div class="faq">
                <div class="question">
                    <h3>Why should I upgrade to Super or Super Team?</h3>
                    <p id="sign1">+</p>
                </div>
                <div class="answer" id="answer1">Answer to question 2 goes here.</div>
        
            </div>
    
            <div class="faq">
                <div class="question">
                    <h3>What payment methods can I use?</h3>
                    <p id="sign2">+</p>
                </div>
                <div class="answer" id="answer2">Answer to question 3 goes here.</div>
            </div>  
    
            <div class="faq">
                <div class="question">
                    <h3>How does team billing work?</h3>
                    <p id="sign3">+</p>
                </div>
                <div class="answer" id="answer3">Answer to question 4 goes here.</div>
            </div>
    
            <div class="faq">
                <div class="question">
                    <h3>How can I cancel my subscription?</h3>
                    <p id="sign4">+</p>
                </div>
                <div class="answer" id="answer4">Answer to question 5 goes here.</div>
        
            </div>
    
            <div class="faq">
                <div class="question">
                    <h3>Can I change from monthly to yearly?</h3>
                    <p id="sign5">+</p>
                </div>
                <div class="answer" id="answer5">Answer to question 6 goes here.</div>
            </div>
    
            <div class="faq">
                <div class="question">
                    <h3>How can I ask other questions about pricing?</h3>
                    <p id="sign6">+</p>
                </div>
                <div class="answer" id="answer6">Answer to question 7 goes here.</div>
        
            </div>
    
            <div class="faq">
                <div class="question">
                    <h3>Interested in Spline for Education?</h3>
                    <p id="sign7">+</p>
                </div>
                <div class="answer" id="answer7">Answer to question 8 goes here.</div>
            </div>
        </div>
      </section>`
    },

    {
        title: "error404",
        image: "./assets/screenshots/error404.png",
        html: `<section class="error404">
        <img src="./assets/images/error404-photo.png" alt="error404-photo">
        <a href="./index.html"><img src="./assets/images/back-vector.png" alt="back-to-home-sign">Return to home</a>
    </section>`
    }
]