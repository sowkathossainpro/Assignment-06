// Load Modal
const loadModal = (id) => {
    const singleTree = `https://openapi.programming-hero.com/api/plant/${id}`;
    fetch(singleTree)
        .then(res => res.json())
        .then(tree => displayModal(tree.plants));
};
// Display Modal
const displayModal = (modal) => {
    const modalContainer = document.getElementById("modal-container");
    modalContainer.innerHTML = `
        <figure class="h-60 object-fill">
            <img class="w-full h-full" src="${modal.image}" alt="Shoes" />
        </figure>
        <div class=" space-y-4">
                <h2 class="card-title mt-4">
                    ${modal.name}
                </h2>
                <p class="text-sm">${modal.description}
                </p>
                <div class="card-actions justify-between">
                    <div class="badge bg-[#dcfce7] rounded-2xl p-2">${modal.category}</div>
                    <div class="badge">৳ <span>${modal.price}</span></div>
                </div>
            </div>
        `;
    document.getElementById("tree_modal").showModal();
}

// Load Spinner
const loadSpinner = (status) => {
    if (status == true) {
        document.getElementById("spinner").classList.remove("hidden");
        document.getElementById("match-plant").classList.add("hidden");
    } else {
        document.getElementById("match-plant").classList.remove("hidden");
        document.getElementById("spinner").classList.add("hidden");
    }
}

// Load All Plants
const loadAllPlants = () => {
    loadSpinner(true);
    const allPlantsUrl = "https://openapi.programming-hero.com/api/plants";
    fetch(allPlantsUrl)
        .then(res => res.json())
        .then(allPlants => {
            removeActive(); // remove All active class
            const allTreeBtn = document.getElementById("all-tree-btn");
            allTreeBtn.classList.add("active");
            displayAllPlants(allPlants.plants)
        });
}
const displayAllPlants = (allplantStock) => {
    const plantsStock = document.getElementById("match-plant");
    plantsStock.innerHTML = "";
    const plantCard = allplantStock.forEach((plant => {
        const card = document.createElement("div");
        card.innerHTML = `
            <div class="card bg-base-100 shadow-sm p-4 h-full">
            <figure class="h-40 object-fill">
                <img class="w-full h-full" src="${plant.image}" alt="Shoes" />
            </figure>
            <div class=" space-y-4">
                <h2 class="card-title mt-4" onclick="loadModal(${plant.id})">
                    ${plant.name}
                </h2>
                <p class="text-sm">${plant.description}
                </p>
                <div class="card-actions justify-between">
                    <div class="badge bg-[#dcfce7] rounded-2xl p-2">${plant.category}</div>
                    <div class="badge">৳ <span class="price">${plant.price}</span></div>
                </div>
                <button class="btn cart-btn text-white bg-[#15803D] rounded-3xl mt-4 w-full">Add to Card</button>
            </div>
        </div>
        `;
        plantsStock.appendChild(card);
    }))
    loadSpinner(false);
    // Add to Cart click and Show Sidebar
    loadCart();
}

loadAllPlants();
// remove Active Function
const removeActive = () => {
    const allCategoryBtn = document.querySelectorAll(".category-btn");
    allCategoryBtn.forEach((removeBtn => {
        removeBtn.classList.remove("active");
    }))
}

// Total Price Function
function updateTotal() {
    const priceElements = document.querySelectorAll(".price-money");
    let total = 0;
    priceElements.forEach(priceMoney => {
        total += parseInt(priceMoney.innerText);
    });
    document.getElementById("total-price").innerText = total;
}
// Delete Cart 
const deleteItem = (deleteBtn) => {
    const deleteParent = deleteBtn.parentElement;
    const deletePrice = parseInt(deleteParent.querySelector(".price-money").innerText);
    deleteParent.remove();
    updateTotal();
}
// load cart
const loadCart = () => {
    const allCartBtn = document.querySelectorAll('.cart-btn');
    for (const cartBtn of allCartBtn) {
        cartBtn.addEventListener('click', function () {
            const headCart = cartBtn.parentNode;
            const cartTitle = headCart.querySelector('.card-title').innerText;
            const price = headCart.querySelector('.price').innerText;
            const cartList = document.getElementById("cart-list");
            const cartItem = document.createElement("div");
            cartItem.innerHTML = `
            <div class="bg-[#f0fdf4] p-2 m-2 flex justify-between items-center">
                <div class="">
                    <h3 class="text-sm mb-2 font-semibold text-emerald-950 ">${cartTitle}</h3>
                    <p class="text-gray-500 text-sm">৳‍ <span class="price-money">${price}</span> x 1</p>
                </div>
                <button onclick="deleteItem(this)" class="text-gray-500 p-4">x</button>
            </div>
    `;
            cartList.appendChild(cartItem);
            updateTotal();
        })
    }
}

// Plant By Categories
const plantByCategory = (id) => {
    loadSpinner(true);
    const plantByCategoriesUrl = `https://openapi.programming-hero.com/api/category/${(id)}`;
    fetch(plantByCategoriesUrl)
        .then(res => res.json())
        .then(samePlant => {
            removeActive(); // remove All active class
            const categoryBtn = document.getElementById(`category-${id}`);
            categoryBtn.classList.add("active");
            displaySameCategories(samePlant.plants)
        });
}
// Display Plant By Trees
const displaySameCategories = (similarPlant) => {
    const matchPlant = document.getElementById("match-plant");
    matchPlant.innerHTML = "";
    const plantCard = similarPlant.forEach((singlePlant => {
        const card = document.createElement("div");
        card.innerHTML = `
            <div class="card bg-base-100 shadow-sm p-4 h-full">
            <figure class="h-40 object-fill">
                <img class="w-full h-full" src="${singlePlant.image}" alt="Shoes" />
            </figure>
            <div class=" space-y-4">
                <h2 class="card-title mt-4" onclick="loadModal(${singlePlant.id})">
                    ${singlePlant.name}
                </h2>
                <p class="text-sm">${singlePlant.description}
                </p>
                <div class="card-actions justify-between">
                    <div class="badge bg-[#dcfce7] rounded-2xl p-2">${singlePlant.category}</div>
                    <div class="badge">৳ <span class="price">${singlePlant.price}</span></div>
                </div>
                <button class="btn cart-btn text-white bg-[#15803D] rounded-3xl mt-4 w-full">Add to Cart</button>
            </div>
        </div>
        `;
        matchPlant.appendChild(card);
    }))
    loadSpinner(false);
    // Add to Cart click and Show Sidebar
    loadCart();
}
// Load catagories
const loadCategories = () => {
    const categoriesUrl = "https://openapi.programming-hero.com/api/categories";
    fetch(categoriesUrl)
        .then(res => res.json())
        .then(allCategories => displayCategories(allCategories.categories));
}
// Display Categories
const displayCategories = (treeCategories) => {
    const categoriesId = document.getElementById("categories");
    categoriesId.innerHTML = "";
    const allTreeCategories = treeCategories.forEach((category => {
        const singleCategory = document.createElement("div");
        singleCategory.innerHTML = `
            <button id="category-${category.id}" onclick="plantByCategory(${category.id})" class="text-[#15803D] w-full p-2 text-left category-btn">${category.category_name}</button>
        `;
        categoriesId.appendChild(singleCategory);
    }))
}
loadCategories();
