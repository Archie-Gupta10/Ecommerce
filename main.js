// Navigation and global menu toggle logic
var MenuItems = document.getElementById("MenuItems");
if (MenuItems) {
    MenuItems.style.maxHeight = "0px";
}

function menutoggle() {
    var MenuItems = document.getElementById("MenuItems");
    if (MenuItems) {
        if (MenuItems.style.maxHeight === "0px") {
            MenuItems.style.maxHeight = "200px";
        } else {
            MenuItems.style.maxHeight = "0px";
        }
    }
}

// Product Details Gallery Switcher & Filter Sliders Init
document.addEventListener("DOMContentLoaded", function () {
    // Gallery Switcher
    var ProductImg = document.getElementById("ProductImg");
    var SmallImg = document.getElementsByClassName("small-img");

    if (ProductImg && SmallImg.length > 0) {
        for (let i = 0; i < SmallImg.length; i++) {
            SmallImg[i].onclick = function () {
                ProductImg.src = SmallImg[i].src;
            };
        }
    }

    // Filter Price Sliders
    var priceSlider = document.querySelector('.price-slider');
    var priceMin = document.querySelector('.price-min');
    var priceMax = document.querySelector('.price-max');

    if (priceSlider && priceMax && priceMin) {
        priceSlider.addEventListener('input', function () {
            priceMax.value = priceSlider.value;
            applyFilters();
        });
        priceMax.addEventListener('input', function () {
            priceSlider.value = priceMax.value;
            applyFilters();
        });
        priceMin.addEventListener('input', function () {
            applyFilters();
        });
    }

    // Auto-apply filter on checkbox/radio change
    var filterInputs = document.querySelectorAll('.sidebar-filter input');
    filterInputs.forEach(input => {
        input.addEventListener('change', applyFilters);
    });

    // Handle Login Form Submission
    var loginForm = document.getElementById("LoginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();
            var usernameInput = loginForm.querySelector("input[placeholder='Username']");
            if (usernameInput && usernameInput.value.trim() !== "") {
                localStorage.setItem("userLoggedIn", usernameInput.value.trim());
                alert("Login successful! Redirecting to Home...");
                window.location.href = "index.html";
            } else {
                alert("Please enter a valid username.");
            }
        });
    }

    // Handle Registration Form Submission
    var regForm = document.getElementById("RegForm");
    if (regForm) {
        regForm.addEventListener("submit", function (e) {
            e.preventDefault();
            var usernameInput = regForm.querySelector("input[placeholder='Username']");
            var emailInput = regForm.querySelector("input[placeholder='Email']");
            if (usernameInput && usernameInput.value.trim() !== "" && emailInput && emailInput.value.trim() !== "") {
                localStorage.setItem("userLoggedIn", usernameInput.value.trim());
                alert("Registration successful! Redirecting to Home...");
                window.location.href = "index.html";
            } else {
                alert("Please fill in all fields.");
            }
        });
    }

    // Check user login session on page load
    var user = localStorage.getItem("userLoggedIn");
    if (user) {
        var menuItems = document.getElementById("MenuItems");
        if (menuItems) {
            // Find link pointing to account.html and update it
            var accountLink = Array.from(menuItems.querySelectorAll("a")).find(a => a.getAttribute("href") === "account.html");
            if (accountLink) {
                accountLink.innerHTML = `<i class="fa fa-user" style="margin-right: 5px;"></i> ${user}`;
                accountLink.setAttribute("href", "#");
                
                // Add a Logout link to the list
                var logoutLi = document.createElement("li");
                logoutLi.innerHTML = `<a href="#" onclick="logoutUser(event)">Logout</a>`;
                menuItems.appendChild(logoutLi);
            }
        }
    }
});

// Logout user function
function logoutUser(e) {
    if (e) e.preventDefault();
    localStorage.removeItem("userLoggedIn");
    alert("Logged out successfully.");
    window.location.href = "index.html";
}

// Account Page Form Toggle (Login / Register)
function register() {
    var LoginForm = document.getElementById("LoginForm");
    var RegForm = document.getElementById("RegForm");
    var Indicator = document.getElementById("Indicator");

    if (LoginForm && RegForm && Indicator) {
        RegForm.style.transform = "translateX(0px)";
        LoginForm.style.transform = "translateX(0px)";
        Indicator.style.transform = "translateX(100px)";
    }
}

function login() {
    var LoginForm = document.getElementById("LoginForm");
    var RegForm = document.getElementById("RegForm");
    var Indicator = document.getElementById("Indicator");

    if (LoginForm && RegForm && Indicator) {
        RegForm.style.transform = "translateX(300px)";
        LoginForm.style.transform = "translateX(300px)";
        Indicator.style.transform = "translateX(0px)";
    }
}

// Product Filtering Logic
function applyFilters() {
    var checkedCategories = Array.from(document.querySelectorAll('input[name="category"]:checked')).map(el => el.value);
    var checkedBrands = Array.from(document.querySelectorAll('input[name="brand"]:checked')).map(el => el.value);
    var minPrice = parseFloat(document.querySelector('.price-min').value) || 0;
    var maxPrice = parseFloat(document.querySelector('.price-max').value) || 200;
    var ratingRadio = document.querySelector('input[name="rating"]:checked');
    var selectedRating = ratingRadio ? ratingRadio.value : 'all';

    var productCards = document.querySelectorAll('.products-grid .col-4');

    productCards.forEach(card => {
        var category = card.getAttribute('data-category');
        var brand = card.getAttribute('data-brand');
        var price = parseFloat(card.getAttribute('data-price')) || 0;
        var rating = parseFloat(card.getAttribute('data-rating')) || 0;

        var matchesCategory = checkedCategories.length === 0 || checkedCategories.includes(category);
        var matchesBrand = checkedBrands.length === 0 || checkedBrands.includes(brand);
        var matchesPrice = price >= minPrice && price <= maxPrice;
        var matchesRating = selectedRating === 'all' || rating >= parseFloat(selectedRating);

        if (matchesCategory && matchesBrand && matchesPrice && matchesRating) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Product Sorting Logic
function sortProducts() {
    var sortSelect = document.getElementById("sortSelect");
    if (!sortSelect) return;
    var value = sortSelect.value;
    var productGrid = document.querySelector(".products-grid .row");
    if (!productGrid) return;
    var cards = Array.from(productGrid.querySelectorAll(".col-4"));

    cards.sort(function (a, b) {
        if (value === "price-asc") {
            return parseFloat(a.getAttribute("data-price")) - parseFloat(b.getAttribute("data-price"));
        } else if (value === "price-desc") {
            return parseFloat(b.getAttribute("data-price")) - parseFloat(a.getAttribute("data-price"));
        } else if (value === "rating") {
            return parseFloat(b.getAttribute("data-rating")) - parseFloat(a.getAttribute("data-rating"));
        } else {
            return parseFloat(a.getAttribute("data-index")) - parseFloat(b.getAttribute("data-index"));
        }
    });

    // Re-append items in sorted order
    productGrid.innerHTML = "";
    cards.forEach(card => productGrid.appendChild(card));
}
