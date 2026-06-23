document.addEventListener("DOMContentLoaded", () => {
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  let currentLang = localStorage.getItem("siteLanguage") || "en";
  let currentPage = "home";
  const mainContent = document.getElementById("mainContent");
  const navTabs = document.querySelectorAll(".nav-tab");
  const iframeModal = document.getElementById("iframeModal");
  const sectionIframe = document.getElementById("sectionIframe");
  const closeIframe = document.getElementById("closeIframe");
  const translations = {
    en: {
      "Ice-Tea": "Ice Tea",
      currency: "EGP",
      "coffe-section": "Coffee",
      "see-all": "See All",
      Espresso: "Espresso (D)",
      cortado: "Cortado",
      "Drip-Coffee-Section": "Drip Coffee",
      V60: "V60",
      chemex: "Chemex",
      Frappe: "Frappe",
      "Vanilla-frappe": "Vanilla Frappe",
      frappucchino: "Frappuccino",
      "ice-coffe": "Ice Coffee",
      "ice-latte": "Ice Latte",
      "ice-spanish-latte": "Ice Spanish Latte",
      soda: "Soda",
      mojito: "Mojito",
      "red-cloud": "Red Cloud",
      "fresh-juice": "Fresh Juice",
      mango: "Mango",
      lemon: "Lemon",
      smoothie: "Smoothie",
      apple: "Apple",
      "milk-shake": "Milkshake",
      vanilla: "Vanilla",
      strawberry: "Strawberry",
      "hot-drink": "Hot Drinks",
      Tea: "Tea",
      "tea-with-milk": "Tea with Milk",
      soft: "Soft ",
      water: "Water",
      redbull: "Red Bull",
      Extra: "Extras",
      boba: "Boba",
      "espreso-shot": "Espresso Shot",
      bakeryandbreakfast: "Bakery & Breakfast",
      "plain-croissant": "Plain Croissant",
      "chockolate-crissant": "Chocolate Croissant",
      dessrt: "Desserts",
      "cheese-cake": "Cheesecake",
      moltncake: "Molten Cake",
      Waffle: "Waffle",
      chocolate: "Chocolate",
      lotus: "Lotus",
      "mini-pan-cake": "Mini Pancake",
      chockolarte: "Chocolate",
      Additions: "Additions",
      icecream: "Ice Cream",
      marshimallow: "Marshmallow",
      "dark-mode": "Dark Mode",
      language: "Language",
      "contact-us": "Contact us",
      "Matix-Section": "Matix",
      matixdesc: "This digital menu was designed & developed by Matix Team.",
      "search-placeholder": "Search",
      "nav-home": "Home",
      "nav-settings": "Settings",
      "nav-favorites": "Favorites",
      "mix-bery-tea": "Mix Berry",
      "Green-Apple": "Green Apple",
      icematchalate: "Ice Matcha Latte",
      matchalateh: "Matcha Latte",
      Matcha: "Matcha",
    },
    ar: {
      Matcha: "ماتشا",
      matchalateh: "ماتشا لاتيه",
      icematchalate: "ايس ماتشا لاتيه",
      "Green-Apple": "تفاح اخضر",
      "mix-bery-tea": "ميكس بيرى",
      "Ice-Tea": "ايس تى ",
      "nav-home": " الرئيسيه",
      "nav-settings": "الاعدادات",
      "nav-favorites": "المفضله",
      "search-placeholder": "البحث",
      matixdesc: "هذا المنيو قام بتنفيذه فريق عمل ماتيكس",
      "Matix-Section": "فريق عمل ماتيكس",
      currency: "جنيه",
      "coffe-section": "قهوة",
      "see-all": "عرض الكل",
      Espresso: "إسبريسو (دوبل)",
      cortado: "كورتادو",
      "Drip-Coffee-Section": "دريب كوفى",
      V60: "V60",
      chemex: "كيمكس",
      Frappe: "فرابي",
      "Vanilla-frappe": "فرابي فانيليا",
      frappucchino: "فرابوتشينو",
      "ice-coffe": "قهوة مثلجة",
      "ice-latte": " ايس لاتيه",
      "ice-spanish-latte": "سبانيش لاتيه ايس",
      soda: "صودا",
      mojito: "موهيتو",
      "red-cloud": "ريد كلاود",
      "fresh-juice": "عصير فريش",
      mango: "مانجو",
      lemon: "ليمون",
      smoothie: "سموذي",
      apple: "تفاح",
      "milk-shake": "ميلك شيك",
      vanilla: "فانيليا",
      strawberry: "فراولة",
      "hot-drink": "مشروبات ساخنة",
      Tea: "شاي",
      "tea-with-milk": "شاي بلبن",
      soft: "مشروبات غازية",
      water: "مياه",
      redbull: "ريد بول",
      Extra: "إضافات",
      boba: "بوبـا",
      "espreso-shot": "شوت إسبريسو",
      bakeryandbreakfast: "مخبوزات وفطور",
      "plain-croissant": "كرواسون سادة",
      "chockolate-crissant": "كرواسون شوكولاتة",
      dessrt: "حلويات",
      "cheese-cake": "تشيز كيك",
      moltncake: "مولتن كيك",
      Waffle: "وافل",
      chocolate: "شوكولاتة",
      lotus: "لوتس",
      "mini-pan-cake": "ميني بان كيك",
      chockolarte: "شوكولاتة",
      Additions: "إضافات",
      icecream: "آيس كريم",
      marshimallow: "مارشميلو",
      "dark-mode": "الوضع الداكن",
      language: "اللغه",
      "contact-us": "تواصل معنا",
    },
  };

  function setDirection() {
    if (currentLang === "ar") {
      document.documentElement.dir = "rtl";
      document.documentElement.lang = "ar";
    } else {
      document.documentElement.dir = "ltr";
      document.documentElement.lang = "en";
    }
  }

  function translatePage() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (translations[currentLang][key])
        el.textContent = translations[currentLang][key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (translations[currentLang][key])
        el.placeholder = translations[currentLang][key];
    });
    document.querySelectorAll(".price").forEach((el) => {
      const parts = el.textContent.trim().split(" ");
      if (parts.length >= 1) {
        const priceNumber = parts[0];
        el.textContent = priceNumber + " " + translations[currentLang].currency;
      }
    });
  }

  const pages = {
    home: `
    <main>
        <section class="section">
          <div class="section-header">
            <h2 class="section-title" data-i18n="coffe-section">Coffee</h2>
            <a href="#" class="see-all" data-i18n="see-all">See all</a>
          </div>
          <div class="menu-grid">
            <div class="menu-item">
              <img src="All Photos/Esperesoo.jpg" />
              <div class="item-info">
                <h3 class="item-name" data-i18n="Espresso">Espresso (D)</h3>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <div style="display: flex; flex-direction: column;">
                  <span class="price">45 EGP</span>
                  <span class="price">50 EGP</span>
                </div>
              </div>

            </div>
            <div class="menu-item">
              <img src="All Photos/Cortado.jpg" />
              <div class="item-info">
                <h3 class="item-name" data-i18n="cortado">cortado</h3>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <span class="price">55 EGP</span>
              </div>

            </div>
          </div>
        </section>
        <section class="section">
          <div class="section-header">
            <h2 class="section-title" data-i18n="Drip-Coffee-Section">Drip Coffee</h2>
            <a href="#" class="see-all" data-i18n="see-all">See all</a>
          </div>
          <div class="menu-grid">
            <div class="menu-item">
              <img src="All Photos/V60.jpg" />
              <div class="item-info">
                <h3 class="item-name" data-i18n="V60">V60</h3>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <span class="price">80 EGP</span>
              </div>

            </div>
            <div class="menu-item">
              <img src="All Photos/chemex.jpg" />
              <div class="item-info">
                <h3 class="item-name" data-i18n="chemex">chemex</h3>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <span class="price">80 EGP</span>
              </div>

            </div>
          </div>
        </section>
        <section class="section">
          <div class="section-header">
            <h2 class="section-title" data-i18n="Frappe">Frappe</h2>
            <a href="#" class="see-all" data-i18n="see-all">See all</a>
          </div>
          <div class="menu-grid">
            <div class="menu-item">
              <img src="All Photos/vanillia-frappe.jpg" />
              <div class="item-info">
                <h3 class="item-name" data-i18n="Vanilla-frappe">Vanilla frappe</h3>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <span class="price">80 EGP</span>
              </div>

            </div>
            <div class="menu-item">
              <img src="All Photos/Frappucchinoo.jpg" />
              <div class="item-info">
                <h3 class="item-name" data-i18n="frappucchino">frappucchino</h3>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <span class="price">90 EGP</span>
              </div>

            </div>
          </div>
        </section>
        <section class="section">
          <div class="section-header">
            <h2 class="section-title" data-i18n="ice-coffe">ice-coffe</h2>
            <a href="#" class="see-all" data-i18n="see-all">See all</a>
          </div>
          <div class="menu-grid">
            <div class="menu-item">
              <img src="All Photos/ice-latte.jpg" />
              <div class="item-info">
                <h3 class="item-name" data-i18n="ice-latte">Ice Latte</h3>
                <p style="font-size: x-small;" class="item-description" data-i18n=""></p>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <span class="price">85 EGP</span>
              </div>

            </div>
            <div class="menu-item">
              <img src="All Photos/Ice0spanish-latte.jpg" />
              <div class="item-info">
                <h3 class="item-name" data-i18n="ice-spanish-latte">ice spanish latte</h3>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <span class="price">95 EGP</span>
              </div>

            </div>
          </div>
        </section>
        <section class="section">
          <div class="section-header">
            <h2 class="section-title" data-i18n="soda">soda</h2>
            <a href="#" class="see-all" data-i18n="see-all">See all</a>
          </div>
          <div class="menu-grid">
            <div class="menu-item">
              <img src="All Photos/mojito.jpg" />
              <div class="item-info">
                <h3 class="item-name" data-i18n="mojito">mojito</h3>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <span class="price">80 EGP</span>
              </div>

            </div>
            <div class="menu-item">
              <img src="All Photos/redcloud.jpg" />
              <div class="item-info">
                <h3 class="item-name" data-i18n="red-cloud">Red cloud</h3>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <span class="price">80 EGP</span>
              </div>

            </div>
          </div>
        </section>
        <section class="section">
          <div class="section-header">
            <h2 class="section-title" data-i18n="fresh-juice">fresh-juice</h2>
            <a href="#" class="see-all" data-i18n="see-all">See all</a>
          </div>
          <div class="menu-grid">
            <div class="menu-item">
              <img src="All Photos/mango.jpg" />
              <div class="item-info">
                <h3 class="item-name" data-i18n="mango">mango</h3>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <span class="price">70 EGP</span>
              </div>

            </div>
            <div class="menu-item">
              <img src="All Photos/lemon.jpg" />
              <div class="item-info">
                <h3 class="item-name" data-i18n="lemon">lemon</h3>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <span class="price">50 EGP</span>
              </div>

            </div>
          </div>
        </section>


         <section class="section">
          <div class="section-header">
            <h2 class="section-title" data-i18n="Ice-Tea"></h2>
            <a href="#" class="see-all" data-i18n="see-all">See all</a>
          </div>
          <div class="menu-grid">
            <div class="menu-item">
              <img src="All Photos/ICe-tea.jpg" />
              <div class="item-info">
                <h3 class="item-name" data-i18n="mix-bery-tea"></h3>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <span class="price">70 EGP</span>
              </div>

            </div>
            <div class="menu-item">
              <img src="All Photos/ICe-tea.jpg" />
              <div class="item-info">
                <h3 class="item-name" data-i18n="Green-Apple"></h3>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <span class="price">70 EGP</span>
              </div>

            </div>
          </div>
        </section>


        <section class="section">
          <div class="section-header">
            <h2 class="section-title" data-i18n="smoothie">smoothie</h2>
            <a href="#" class="see-all" data-i18n="see-all">See all</a>
          </div>
          <div class="menu-grid">
            <div class="menu-item">
              <img src="All Photos/smoothiemango.jpg" />
              <div class="item-info">
                <h3 class="item-name" data-i18n="mango">mango</h3>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <span class="price">70 EGP</span>
              </div>

            </div>
            <div class="menu-item">
              <img src="All Photos/smoothieapple.jpg" />
              <div class="item-info">
                <h3 class="item-name" data-i18n="apple">apple</h3>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <span class="price">75 EGP</span>
              </div>

            </div>
          </div>
        </section>
        <section class="section">
          <div class="section-header">
            <h2 class="section-title" data-i18n="milk-shake">milk shake</h2>
            <a href="#" class="see-all" data-i18n="see-all">See all</a>
          </div>
          <div class="menu-grid">
            <div class="menu-item">
              <img src="All Photos/milkshach-vanilla.jpg"/>
              <div class="item-info">
                <h3 class="item-name" data-i18n="vanilla">vanilla</h3>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <span class="price">80 EGP</span>
              </div>

            </div>
            <div class="menu-item">
              <img src="All Photos/milkshake-strwaberry.jpg"/>
              <div class="item-info">
                <h3 class="item-name" data-i18n="strawberry">strawberry</h3>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <span class="price">85 EGP</span>
              </div>

            </div>
          </div>
        </section>
        <section class="section">
          <div class="section-header">
            <h2 class="section-title" data-i18n="hot-drink">Hot-drink</h2>
            <a href="#" class="see-all" data-i18n="see-all">See all</a>
          </div>
          <div class="menu-grid">
            <div class="menu-item">
              <img src="All Photos/tea.jpg" />
              <div class="item-info">
                <h3 class="item-name" data-i18n="Tea">Tea</h3>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <span class="price">25 EGP</span>
              </div>

            </div>
            <div class="menu-item">
              <img src="All Photos/teawithmilk.jpg" />
              <div class="item-info">
                <h3 class="item-name" data-i18n="tea-with-milk">Tea With Milk</h3>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <span class="price">50 EGP</span>
              </div>

            </div>
          </div>
        </section>
        <section class="section">
          <div class="section-header">
            <h2 class="section-title" data-i18n="soft">soft</h2>
            <a href="#" class="see-all" data-i18n="see-all">See all</a>
          </div>
          <div class="menu-grid">
            <div class="menu-item">
              <img src="All Photos/water.jpg" />
              <div class="item-info">
                <h3 class="item-name" data-i18n="water">water</h3>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <span class="price">10 EGP</span>
              </div>

            </div>
            <div class="menu-item">
              <img src="All Photos/redbull.jpg" />
              <div class="item-info">
                <h3 class="item-name" data-i18n="redbull">redbull</h3>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <span class="price">80 EGP</span>
              </div>

            </div>
          </div>
        </section>
        <section class="section">
          <div class="section-header">
            <h2 class="section-title" data-i18n="Extra">Extra</h2>
            <a href="#" class="see-all" data-i18n="see-all">See all</a>
          </div>
          <div class="menu-grid">
            <div class="menu-item">
              <img src="All Photos/boba.jpg" />
              <div class="item-info">
                <h3 class="item-name" data-i18n="boba">boba</h3>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <span class="price">30 EGP</span>
              </div>

            </div>
            <div class="menu-item">
              <img src="All Photos/espresoo-shot.jpg" />
              <div class="item-info">
                <h3 class="item-name" data-i18n="espreso-shot">Espreso Shot</h3>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <span class="price">35 EGP</span>
              </div>

            </div>
          </div>
        </section>
        <section class="section">
          <div class="section-header">
            <h2 class="section-title" data-i18n="bakeryandbreakfast">bakery and breakfast</h2>
            <a href="#" class="see-all" data-i18n="see-all">See all</a>
          </div>
          <div class="menu-grid">
            <div class="menu-item">
              <img src="All Photos/plaincrossiant.jpg" />
              <div class="item-info">
                <h3 class="item-name" data-i18n="plain-croissant">plain croissan</h3>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <span class="price">55 EGP</span>
              </div>

            </div>
            <div class="menu-item">
              <img src="All Photos/crossiant-chockolate.jpg" />
              <div class="item-info">
                <h3 class="item-name" data-i18n="chockolate-crissant">chockolate crissant</h3>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <span class="price">80 EGP</span>
              </div>

            </div>
          </div>
        </section>
        <section class="section">
          <div class="section-header">
            <h2 class="section-title" data-i18n="dessrt">dessrt</h2>
            <a href="#" class="see-all" data-i18n="see-all">See all</a>
          </div>
          <div class="menu-grid">
            <div class="menu-item">
              <img src="All Photos/cheese-cake.jpg" />
              <div class="item-info">
                <h3 class="item-name" data-i18n="cheese-cake">Cheese-cake</h3>
                <p style="font-size: x-small;" class="item-description" data-i18n=""></p>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <span class="price">85 EGP</span>
              </div>

            </div>
            <div class="menu-item">
              <img src="All Photos/moltn-cake.jpg" />
              <div class="item-info">
                <h3 class="item-name" data-i18n="moltncake">moltn cake</h3>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <span class="price">110 EGP</span>
              </div>

            </div>
          </div>
        </section>
        <section class="section">
          <div class="section-header">
            <h2 class="section-title" data-i18n="Waffle">Waffle</h2>
            <a href="#" class="see-all" data-i18n="see-all">See all</a>
          </div>
          <div class="menu-grid">
            <div class="menu-item">
              <img src="All Photos/wafflechockolate.jpg" />
              <div class="item-info">
                <h3 class="item-name" data-i18n="chocolate">chocolate</h3>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <span class="price">80 EGP</span>
              </div>

            </div>
            <div class="menu-item">
              <img src="All Photos/waffle-lotus.jpg" />
              <div class="item-info">
                <h3 class="item-name" data-i18n="lotus">lotus</h3>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <span class="price">95 EGP</span>
              </div>

            </div>
          </div>
        </section>
        <section class="section">
          <div class="section-header">
            <h2 class="section-title" data-i18n="mini-pan-cake">Mini Pan cake</h2>
            <a href="#" class="see-all" data-i18n="see-all">See all</a>
          </div>
          <div class="menu-grid">
            <div class="menu-item">
              <img src="All Photos/minibancakechockolate.jpg" />
              <div class="item-info">
                <h3 class="item-name" data-i18n="chockolarte">chockolarte</h3>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <span class="price">65 EGP</span>
              </div>

            </div>
            <div class="menu-item">
              <img src="All Photos/minibancakelotus.jpg" />
              <div class="item-info">
                <h3 class="item-name" data-i18n="lotus">lotus</h3>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <span class="price">80 EGP</span>
              </div>

            </div>
          </div>
        </section>
        

          <section class="section">
          <div class="section-header">
            <h2 class="section-title" data-i18n="Matcha">MaTcha</h2>
            <a href="#" class="see-all" data-i18n="see-all">See all</a>
          </div>
          <div class="menu-grid">
            <div class="menu-item">
              <img src="All Photos/matchalatte2.jpg" />
              <div class="item-info">
                <h3 class="item-name" data-i18n="matchalateh"></h3>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <span class="price">70 EGP</span>
              </div>

            </div>
            <div class="menu-item">
              <img src="All Photos/matchalatte.jpg" />
              <div class="item-info">
                <h3 class="item-name" data-i18n="icematchalate"></h3>
              </div>
              <div class="item-footer">
                <button class="favorite-btn"><i class="fa-regular fa-heart"></i></button>
                <span class="price">85 EGP</span>
              </div>

            </div>
          </div>
        </section>
        

         <div class="contact-container">
    <h2 data-i18n="contact-us">Contact Us</h2>

    <div class="social-icons">
      <!-- واتساب -->
      <a href="https://wa.me/+201146222464" target="_blank" title="واتساب">
        <i class="fab fa-whatsapp"></i>
      </a>
      
      <!-- فيسبوك -->
      <a href="https://www.facebook.com/share/1BG717w1Ku/?mibextid=wwXIfr" target="_blank" title="فيسبوك">
        <i class="fab fa-facebook-f"></i>
      </a>
      
      <!-- انستجرام -->
      <a href="https://www.instagram.com/zoox_cafe?igsh=d2E3NXptajIxeHIz&utm_source=qr" target="_blank" title="إنستجرام">
        <i class="fab fa-instagram"></i>
      </a>
      
      <!-- تيك توك -->
      <a href="https://www.tiktok.com/@zoox_cafe?_t=ZS-8yPYBdtPPbk&_r=1" target="_blank" title="تيك توك">
        <i class="fab fa-tiktok"></i>
      </a>
      
      <!-- لوكيشن -->
      <a href="https://maps.app.goo.gl/eoGwGuAwn6JQhSLL8" target="_blank" title="الموقع">
        <i class="fas fa-map-marker-alt"></i>
      </a>
      
      <!-- اتصال -->
      <a href="tel:+201146222464" title="اتصال مباشر">
        <i class="fas fa-phone"></i>
      </a>
    </div>
  </div>
  
      </main>
        
      `,
    settings: `
  <div class="page-content-settings">
    <h1 class="settings-title" data-i18n="settings"></h1>

    <div class="setting-item">
      <div class="setting-label"><span data-i18n="dark-mode"></span></div>
      <div class="setting-control">
        <label class="switch">
          <input type="checkbox" id="mode-toggle" />
          <span class="slider"></span>
        </label>
      </div>
    </div>

    <div class="setting-item">
      <div class="setting-label"><span data-i18n="language"></span></div>
      <div class="setting-control lang-btns">
        <button id="lang-en">English</button>
        <button id="lang-ar">العربية</button>
      </div>
    </div>
  </div>

   
`,
    favorites: `
      <div class="page-content">
        <h1 class="settings-title" data-i18n="nav-favorites"></h1>
        <div class="menu-grid">
          ${favorites.map((fav) => fav.html).join("")}
        </div>
      </div>
    `,
  };

  function loadPage(page) {
    if (!pages[page]) return;
    currentPage = page;
    if (page === "favorites") {
      mainContent.innerHTML = `
        <div class="page-content">
          <h1 class="settings-title" data-i18n="nav-favorites"></h1>
          <div class="menu-grid">
            ${favorites.map((fav) => fav.html).join("")}
          </div>
        </div>`;
    } else {
      mainContent.innerHTML = pages[page];
    }
    translatePage();
    if (page === "settings") activateSettings();
    activateFavoriteButtons();
    activateSeeAllButtons();
    setDirection();
  }

  function activateSettings() {
    const toggle = document.getElementById("mode-toggle");
    if (!toggle) return;
    toggle.checked = localStorage.getItem("darkMode") === "true";
    if (toggle.checked) document.body.classList.add("dark-mode");
    else document.body.classList.remove("dark-mode");

    toggle.onchange = () => {
      if (toggle.checked) {
        document.body.classList.add("dark-mode");
        localStorage.setItem("darkMode", "true");
      } else {
        document.body.classList.remove("dark-mode");
        localStorage.setItem("darkMode", "false");
      }

      if (iframeModal.style.display === "block") {
        const currentSrc = sectionIframe.src;
        sectionIframe.src = "";
        setTimeout(() => {
          sectionIframe.src = currentSrc;
        }, 50);
      }
    };

    document.getElementById("lang-en").onclick = () => {
      currentLang = "en";
      localStorage.setItem("siteLanguage", "en");
      setDirection();
      loadPage(currentPage);
    };

    document.getElementById("lang-ar").onclick = () => {
      currentLang = "ar";
      localStorage.setItem("siteLanguage", "ar");
      setDirection();
      loadPage(currentPage);
    };
  }

  function activateFavoriteButtons() {
    document.querySelectorAll(".favorite-btn").forEach((btn) => {
      const icon = btn.querySelector("i");
      const itemName = btn
        .closest(".menu-item")
        .querySelector(".item-name")
        .textContent.trim();

      if (favorites.find((fav) => fav.name === itemName)) {
        btn.classList.add("active");
        icon.classList.remove("fa-regular");
        icon.classList.add("fa-solid");
        icon.style.color = "red";
      } else {
        btn.classList.remove("active");
        icon.classList.remove("fa-solid");
        icon.classList.add("fa-regular");
        icon.style.color = "initial";
      }
    });
  }

  favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  function renderFavorites() {
    const container = document.querySelector(".favorites-container");
    if (!container) return;

    container.innerHTML =
      favorites.length > 0
        ? favorites.map((fav) => fav.html).join("")
        : "<p>No favorites yet.</p>";
  }

  renderFavorites();

  window.addEventListener("message", (event) => {
    if (event.data.type === "favoritesUpdated") {
      favorites = event.data.favorites;
      localStorage.setItem("favorites", JSON.stringify(favorites));
      renderFavorites();
    }
  });

  //IFAME MODEL FOR ENter

  function activateSeeAllButtons() {
    document.querySelectorAll(".see-all").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();

        let targetPage = "";
        const section = btn.closest(".section");
        const title = section.querySelector(".section-title").dataset.i18n;

        if (title === "coffe-section") {
          targetPage = "coffe.html";
        } else if (title === "Drip-Coffee-Section") {
          targetPage = "dripcofe.html";
        } else if (title === "Frappe") {
          targetPage = "frappe.html";
        } else if (title === "ice-coffe") {
          targetPage = "icecoffe.html";
        } else if (title === "soda") {
          targetPage = "soda.html";
        } else if (title === "fresh-juice") {
          targetPage = "freshjuice.html";
        } else if (title === "smoothie") {
          targetPage = "smothie.html";
        } else if (title === "milk-shake") {
          targetPage = "milkshake.html";
        } else if (title === "hot-drink") {
          targetPage = "hotdrink.html";
        } else if (title === "soft") {
          targetPage = "soft.html";
        } else if (title === "Extra") {
          targetPage = "extra.html";
        } else if (title === "bakeryandbreakfast") {
          targetPage = "bakeryandbreakfast.html";
        } else if (title === "dessrt") {
          targetPage = "dessert.html";
        } else if (title === "Waffle") {
          targetPage = "waffle.html";
        } else if (title === "mini-pan-cake") {
          targetPage = "minipancake.html";
        } else if (title === "Additions") {
          targetPage = "addition.html";
        } else if (title === "Ice-Tea") {
          targetPage = "IceTea.html";
        } else if (title === "Matcha") {
          targetPage = "Matcha.html";
        }

        if (targetPage) {
          sectionIframe.style.display = "none";
          sectionIframe.src = "";
          setTimeout(() => {
            sectionIframe.src = targetPage;
            sectionIframe.style.display = "block";
            iframeModal.style.display = "block";
          }, 50);
        }
      });
    });

    closeIframe.addEventListener("click", () => {
      iframeModal.style.display = "none";
      sectionIframe.src = "";
    });
  }

  mainContent.onclick = (e) => {
    if (e.target.closest(".favorite-btn")) {
      const btn = e.target.closest(".favorite-btn");
      const icon = btn.querySelector("i");
      const item = btn.closest(".menu-item");
      const name = item.querySelector(".item-name").textContent.trim();

      if (btn.classList.contains("active")) {
        btn.classList.remove("active");
        icon.classList.remove("fa-solid");
        icon.classList.add("fa-regular");
        icon.style.color = "initial";
        favorites = favorites.filter((fav) => fav.name !== name);
        if (currentPage === "favorites") {
          item.remove();
        }
      } else {
        btn.classList.add("active");
        icon.classList.remove("fa-regular");
        icon.classList.add("fa-solid");
        icon.style.color = "red";
        if (!favorites.find((fav) => fav.name === name)) {
          favorites.push({ name: name, html: item.outerHTML });
        }
      }
      localStorage.setItem("favorites", JSON.stringify(favorites));
    }
  };

  navTabs.forEach((tab) => {
    tab.onclick = () => {
      navTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      loadPage(tab.dataset.page);
    };
  });

  setDirection();

  if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark-mode");
  } else {
    document.body.classList.remove("dark-mode");
  }

  loadPage(currentPage);
});

//Search

document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchInput");

  searchInput.addEventListener("input", () => {
    const searchTerm = searchInput.value.toLowerCase().trim();

    document.querySelectorAll(".section").forEach((section) => {
      let hasVisibleItem = false;

      section.querySelectorAll(".menu-item").forEach((item) => {
        const itemName =
          item.querySelector(".item-name")?.textContent.toLowerCase() || "";
        const itemDesc =
          item.querySelector(".item-desc")?.textContent.toLowerCase() || "";

        if (itemName.includes(searchTerm) || itemDesc.includes(searchTerm)) {
          item.classList.remove("hidden");
          hasVisibleItem = true;
        } else {
          item.classList.add("hidden");
        }
      });

      if (hasVisibleItem || searchTerm === "") {
        section.style.display = "block";
      } else {
        section.style.display = "none";
      }
    });
  });
});

// lazy loading fot img

document.addEventListener("DOMContentLoaded", function () {
  const images = document.querySelectorAll("img[src]");

  images.forEach((img) => {
    const originalSrc = img.src;

    img.removeAttribute("src");

    img.dataset.src = originalSrc;
  });

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        observer.unobserve(img);
      }
    });
  });

  images.forEach((img) => {
    observer.observe(img);
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const deliveryIcon = document.querySelector(".delivery-icon");
  const deliveryForm = document.getElementById("deliveryFormContainer");
  const sendBtn = document.getElementById("sendWhatsApp");
  const closeForm = document.getElementById("closeDeliveryForm");
  const addOrderBtn = document.getElementById("addOrderBtn");
  const orderInput = document.getElementById("userItem");
  const orderList = document.getElementById("orderList");

  // فتح الفورم
  deliveryIcon.addEventListener("click", () => {
    deliveryForm.classList.add("active");
  });

  // غلق الفورم
  closeForm.addEventListener("click", () => {
    deliveryForm.classList.remove("active");
  });

  // إضافة أوردر للقائمة
  addOrderBtn.addEventListener("click", () => {
    const orderText = orderInput.value.trim();
    if (orderText) {
      const li = document.createElement("li");
      li.textContent = orderText;
      orderList.appendChild(li);
      orderInput.value = "";
    }
  });

  // الإرسال إلى واتساب
  sendBtn.addEventListener("click", () => {
    const name = document.getElementById("userName").value.trim();
    const phone = document.getElementById("userPhone").value.trim();
    const address = document.getElementById("userAddress").value.trim();

    if (!name || !phone || !address) {
      alert("Please fill in all fields.");
      return;
    }

    const orders = [];
    document.querySelectorAll("#orderList li").forEach((li, i) => {
      orders.push(`Order ${i + 1}: ${li.textContent}`);
    });

    if (orders.length === 0) {
      alert("Please add at least one order.");
      return;
    }

    const message = `*Delivery Order*\nName: ${name}\nPhone: ${phone}\nAddress: ${address}\n${orders.join(
      "\n",
    )}`;
    const whatsappURL = `https://wa.me/+201146222464?text=${encodeURIComponent(
      message,
    )}`;
    window.open(whatsappURL, "_blank");

    deliveryForm.classList.remove("active");
  });
});
