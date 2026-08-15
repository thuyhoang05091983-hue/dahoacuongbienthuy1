const productList =
    document.getElementById("product-list");

const productCount =
    document.getElementById("product-count");

const noResults =
    document.getElementById("no-results");

const searchInput =
    document.getElementById("search-input");

const searchButton =
    document.getElementById("search-button-main");

const sortSelect =
    document.getElementById("sort");

const clearFilter =
    document.getElementById("clear-filter");


let currentProducts = [...products];


function formatPrice(price) {

    return new Intl.NumberFormat("vi-VN")
        .format(price) + " đ / m²";

}


function renderProducts(list) {

    productList.innerHTML = "";

    productCount.textContent = list.length;


    if (list.length === 0) {

        noResults.style.display = "block";

        return;

    }


    noResults.style.display = "none";


    list.forEach(product => {

        const card =
            document.createElement("article");

        card.className = "product-card";


        card.innerHTML = `

            <div class="product-image">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >

            </div>


            <div class="product-info">

                <div class="product-category">

                    ${product.category}

                </div>


                <h3 class="product-name">

                    ${product.name}

                </h3>


                <div class="product-code">

                    MÃ: ${product.id}
                    · MÀU: ${product.color}

                </div>


                <div class="product-price">

                    ${formatPrice(product.price)}

                </div>


                <button
                    class="product-detail"
                    data-id="${product.id}">

                    XEM CHI TIẾT

                </button>

            </div>

        `;


        productList.appendChild(card);

    });

}


function filterProducts() {

    const keyword =
        searchInput.value
            .toLowerCase()
            .trim();


    const selectedCategories =
        [...document.querySelectorAll(
            ".category-filter:checked"
        )]
        .map(input => input.value);


    const selectedColors =
        [...document.querySelectorAll(
            ".color-filter:checked"
        )]
        .map(input => input.value);


    const selectedPrices =
        [...document.querySelectorAll(
            ".price-filter:checked"
        )]
        .map(input => input.value);


    let result =
        products.filter(product => {


            const matchKeyword =

                product.name
                    .toLowerCase()
                    .includes(keyword)

                ||

                product.id
                    .toLowerCase()
                    .includes(keyword);


            const matchCategory =

                selectedCategories.length === 0

                ||

                selectedCategories
                    .includes(product.category);


            const matchColor =

                selectedColors.length === 0

                ||

                selectedColors
                    .includes(product.color);


            const matchPrice =

                selectedPrices.length === 0

                ||

                selectedPrices.some(range => {

                    if (
                        range === "under500"
                    ) {

                        return product.price < 500000;

                    }


                    if (
                        range === "500to1000"
                    ) {

                        return (
                            product.price >= 500000
                            &&
                            product.price <= 1000000
                        );

                    }


                    if (
                        range === "over1000"
                    ) {

                        return product.price > 1000000;

                    }

                });


            return (

                matchKeyword
                &&
                matchCategory
                &&
                matchColor
                &&
                matchPrice

            );

        });


    sortProducts(result);

}


function sortProducts(list) {

    const sort =
        sortSelect.value;


    if (sort === "low") {

        list.sort(
            (a, b) =>
                a.price - b.price
        );

    }


    if (sort === "high") {

        list.sort(
            (a, b) =>
                b.price - a.price
        );

    }


    if (sort === "name") {

        list.sort(
            (a, b) =>
                a.name.localeCompare(
                    b.name,
                    "vi"
                )
        );

    }


    currentProducts = list;

    renderProducts(list);

}


/* ================================
   FILTER EVENTS
================================ */

document
    .querySelectorAll(
        ".category-filter, .color-filter, .price-filter"
    )
    .forEach(input => {

        input.addEventListener(
            "change",
            filterProducts
        );

    });


/* ================================
   SEARCH
================================ */

searchInput.addEventListener(
    "input",
    filterProducts
);


searchButton.addEventListener(
    "click",
    filterProducts
);


/* ================================
   SORT
================================ */

sortSelect.addEventListener(
    "change",
    filterProducts
);


/* ================================
   CLEAR
================================ */

clearFilter.addEventListener(
    "click",
    () => {

        document
            .querySelectorAll(
                ".category-filter, .color-filter, .price-filter"
            )
            .forEach(input => {

                input.checked = false;

            });


        searchInput.value = "";

        sortSelect.value = "default";

        filterProducts();

    }
);


/* ================================
   PRODUCT DETAIL
================================ */

productList.addEventListener(
    "click",
    event => {

        const button =
            event.target.closest(
                ".product-detail"
            );


        if (!button) {
            return;
        }


        const product =
            products.find(
                item =>
                    item.id ===
                    button.dataset.id
            );


        if (!product) {
            return;
        }


        alert(

            "MẪU ĐÁ\n\n" +

            "Tên: " +
            product.name +

            "\n\nMã: " +
            product.id +

            "\n\nLoại: " +
            product.category +

            "\n\nMàu: " +
            product.color +

            "\n\nGiá tham khảo: " +
            formatPrice(product.price)

        );

    }
);


/* ================================
   MOBILE MENU
================================ */

const mobileMenu =
    document.getElementById(
        "mobile-menu"
    );


mobileMenu.addEventListener(
    "click",
    () => {

        const nav =
            document.querySelector(
                ".main-nav"
            );


        if (
            nav.style.display ===
            "flex"
        ) {

            nav.style.display =
                "none";

        } else {

            nav.style.display =
                "flex";

            nav.style.flexDirection =
                "column";

            nav.style.position =
                "absolute";

            nav.style.top =
                "82px";

            nav.style.left = "0";

            nav.style.right = "0";

            nav.style.background =
                "white";

            nav.style.padding =
                "20px";

        }

    }
);


/* ================================
   INITIALIZE
================================ */

renderProducts(products);