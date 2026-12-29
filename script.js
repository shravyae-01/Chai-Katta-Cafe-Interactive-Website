
// ======================================
// WD-047-W3-01: DYNAMIC MENU ARRAY
// ======================================

const menuItems = [
    {
        name: "Signature Masala Chai",
        category: "Chai",
        price: 30,
        description: "Our special Indian chai brewed with aromatic spices.",
        image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=600"
    },
    {
        name: "Adrak Ginger Chai",
        category: "Chai",
        price: 25,
        description: "Fresh ginger infused tea with a refreshing flavour.",
        image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600"
    },
    {
        name: "Elaichi Chai",
        category: "Chai",
        price: 30,
        description: "Fragrant cardamom tea for a soothing experience.",
        image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600"
    },
    {
        name: "Veg Grilled Sandwich",
        category: "Sandwiches",
        price: 80,
        description: "Grilled bread with fresh vegetables and tasty filling.",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600"
    },
    {
        name: "Cheese Sandwich",
        category: "Sandwiches",
        price: 100,
        description: "Golden grilled sandwich loaded with creamy cheese.",
        image: "https://images.unsplash.com/photo-1539252554453-80ab65ce3586?w=600"
    },
    {
        name: "Classic Samosa",
        category: "Snacks",
        price: 20,
        description: "Crispy golden samosa with spicy potato filling.",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600"
    },
    {
        name: "Veg Puff",
        category: "Snacks",
        price: 25,
        description: "Flaky bakery puff filled with seasoned vegetables.",
        image: "https://images.unsplash.com/photo-1623334044303-241021148842?w=600"
    },
    {
        name: "Chocolate Pastry",
        category: "Bakery",
        price: 90,
        description: "Soft chocolate cake with rich creamy layers.",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600"
    },
    {
        name: "Blueberry Muffin",
        category: "Bakery",
        price: 65,
        description: "Freshly baked muffin with sweet blueberry flavour.",
        image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=600"
    },
    {
        name: "Cold Coffee",
        category: "Chai",
        price: 80,
        description: "Chilled creamy coffee for a refreshing break.",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600"
    },
    {
        name: "Chocolate Cookies",
        category: "Bakery",
        price: 45,
        description: "Crunchy cookies filled with chocolate goodness.",
        image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600"
    },
    {
        name: "French Fries",
        category: "Snacks",
        price: 70,
        description: "Crispy golden fries served with delicious seasoning.",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600"
    }
];


// ======================================
// WD-047-W3-02: SEARCH AND FILTER
// ======================================

const menuContainer = document.getElementById("menuContainer");
const searchInput = document.getElementById("searchInput");
const categoryButtons = document.querySelectorAll(".category-btn");
const noResults = document.getElementById("noResults");

let selectedCategory = "All";

function displayMenu(items) {
    menuContainer.innerHTML = "";

    if (items.length === 0) {
        noResults.textContent = "Oops! No items found. Try another search. 💛";
        return;
    }

    noResults.textContent = "";

    items.forEach((item, index) => {
        const card = document.createElement("article");
        card.className = "menu-card";
        card.style.animationDelay = `${index * 70}ms`;

        const imageWrap = document.createElement("div");
        imageWrap.className = "menu-image-wrap";

        const image = document.createElement("img");
        image.src = item.image;
        image.alt = item.name;
        image.loading = "lazy";

        image.onerror = function() {
            this.src = "https://placehold.co/600x400/ffe6c7/704126?text=Chai+Katta";
        };

        const info = document.createElement("div");
        info.className = "menu-info";

        const heading = document.createElement("h3");
        heading.textContent = item.name;

        const description = document.createElement("p");
        description.textContent = item.description;

        const bottom = document.createElement("div");
        bottom.className = "menu-bottom";

        const price = document.createElement("span");
        price.className = "price";
        price.textContent = `₹${item.price}`;

        const category = document.createElement("span");
        category.className = "category-label";
        category.textContent = item.category;

        bottom.append(price, category);
        imageWrap.appendChild(image);
        info.append(heading, description, bottom);
        card.append(imageWrap, info);
        menuContainer.appendChild(card);
    });
}

function filterMenu() {
    const searchText = searchInput.value.toLowerCase().trim();

    const filteredItems = menuItems.filter(item => {
        const matchesCategory =
            selectedCategory === "All" ||
            item.category === selectedCategory;

        const searchableText =
            `${item.name} ${item.category} ${item.description}`.toLowerCase();

        return matchesCategory && searchableText.includes(searchText);
    });

    displayMenu(filteredItems);
}

searchInput.addEventListener("input", filterMenu);

categoryButtons.forEach(button => {
    button.addEventListener("click", function() {
        selectedCategory = this.dataset.category;

        categoryButtons.forEach(btn => btn.classList.remove("active"));
        this.classList.add("active");

        filterMenu();
    });
});

displayMenu(menuItems);


// ======================================
// MOBILE NAVIGATION
// ======================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {
    navLinks.classList.toggle("open");
    menuToggle.textContent =
        navLinks.classList.contains("open") ? "✕" : "☰";
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.textContent = "☰";
    });
});


// ======================================
// TEA INTRO ANIMATION
// ======================================

window.addEventListener("load", function() {
    const intro = document.getElementById("teaIntro");

    setTimeout(() => {
        intro.style.display = "none";
    }, 6600);
});


// ======================================
// WD-047-W3-03: FORM VALIDATION
// ======================================

const enquiryForm = document.getElementById("enquiryForm");
const confirmation = document.getElementById("confirmation");

const orderDate = document.getElementById("orderDate");

const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

orderDate.min = localToday;

function showError(id, message) {
    document.getElementById(id).textContent = message;
}

function clearErrors() {
    document.querySelectorAll(".form-group small").forEach(error => {
        error.textContent = "";
    });
}

enquiryForm.addEventListener("submit", function(event) {
    event.preventDefault();

    confirmation.textContent = "";
    confirmation.style.display = "none";

    clearErrors();

    const name = document.getElementById("customerName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const quantity = document.getElementById("quantity").value;
    const date = orderDate.value;
    const message = document.getElementById("message").value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[6-9]\d{9}$/;

    let isValid = true;

    if (name.length < 3) {
        showError("nameError", "Please enter at least 3 characters.");
        isValid = false;
    }

    if (!emailPattern.test(email)) {
        showError("emailError", "Enter a valid email address.");
        isValid = false;
    }

    if (!phonePattern.test(phone)) {
        showError("phoneError", "Enter a valid 10-digit mobile number.");
        isValid = false;
    }

    if (
        quantity === "" ||
        !Number.isInteger(Number(quantity)) ||
        Number(quantity) < 1
    ) {
        showError("quantityError", "Enter a valid number of people.");
        isValid = false;
    }

    if (!date || date < localToday) {
        showError("dateError", "Choose today or a future date.");
        isValid = false;
    }

    if (message.length < 10) {
        showError("messageError", "Please enter at least 10 characters.");
        isValid = false;
    }

    if (!isValid) {
        return;
    }

    // ======================================
    // WD-047-W3-04: SAVE LAST ENQUIRY
    // ======================================

    const enquiry = {
        name: name,
        email: email,
        phone: phone,
        quantity: Number(quantity),
        date: date,
        message: message,
        submittedAt: new Date().toLocaleString()
    };

    try {
        localStorage.setItem("lastEnquiry", JSON.stringify(enquiry));
    } catch (error) {
        showError("messageError", "Unable to save enquiry in this browser.");
        return;
    }

    confirmation.style.display = "block";
    confirmation.textContent =
        `🎉 Thank you, ${name}! Your bulk order enquiry has been saved successfully. We appreciate your interest in Chai Katta Cafe! ☕`;

    displayLastEnquiry();
    enquiryForm.reset();
    orderDate.min = localToday;

    confirmation.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});


// ======================================
// DISPLAY LAST SAVED ENQUIRY
// ======================================

function displayLastEnquiry() {
    const lastEnquiry = document.getElementById("lastEnquiry");

    try {
        const savedData = localStorage.getItem("lastEnquiry");

        if (!savedData) {
            lastEnquiry.style.display = "none";
            return;
        }

        const enquiry = JSON.parse(savedData);

        lastEnquiry.style.display = "block";

        lastEnquiry.textContent =
            `💌 Your Last Enquiry: ${enquiry.name} | ` +
            `People: ${enquiry.quantity} | ` +
            `Event Date: ${enquiry.date} | ` +
            `Submitted: ${enquiry.submittedAt}`;

    } catch (error) {
        lastEnquiry.style.display = "none";
    }
}

displayLastEnquiry();
