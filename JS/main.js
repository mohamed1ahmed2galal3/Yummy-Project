const toggleIcon = document.getElementById('toggleIcon');
const sidebar = document.querySelector('.side-navbar');
const links = document.querySelectorAll('.links li');
const mealsContainer = document.getElementById('mealsContainer');
const spinner = document.querySelector('.spinner');
const searchInputByName = document.getElementById('searchByNameInput');
const searchMeals = document.getElementById('searchMealsContainer');
const searchInputByLetter = document.querySelector('#searchByFirstLetterInput');
const categoryContainer = document.querySelector('.categories');
const areaContainer = document.querySelector('.area-container');
const ingredientContainer = document.querySelector('.ingredients-container');
const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const phoneInput = document.getElementById("phoneInput");
const ageInput = document.getElementById("ageInput");
const passwordInput = document.getElementById("passwordInput");
const rePasswordInput = document.getElementById("rePasswordInput");
const contactBtn = document.querySelector(".contact-btn")

// Sidebar toggle
if (toggleIcon && sidebar) {
    toggleIcon.addEventListener('click', function () {

        toggleIcon.classList.toggle('fa-xmark');
        toggleIcon.classList.toggle('fa-bars');

        if (sidebar.classList.contains('close')) {
            sidebar.classList.remove('close');
            sidebar.classList.add('open');

            setTimeout(() => {
                links.forEach((link, index) => {
                    link.style.transition = `all 0.4s ease-in-out ${index * 0.07}s`;
                    link.style.top = '0';
                    link.style.opacity = '1';
                });
            }, 5);

        } else {
            links.forEach((link) => {
                link.style.transition = `all 0.3s ease-in-out`;
                link.style.top = '300px';
                link.style.opacity = '0';
            });

            setTimeout(() => {
                sidebar.classList.remove('open');
                sidebar.classList.add('close');
            }, 10);
        }
    });
}


// Display meal in home page
async function getMeals(){
    let response = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=");
    let data = await response.json();
    return data.meals;
}

async function displayMeals() {
    if (!spinner || !mealsContainer) return;

    spinner.style.display = 'block';
    try {
        let meals = await getMeals();

        let box = ``;
        if (meals && meals.length > 0) {
            for (let i = 0; i < meals.length; i++) {
                box += `<div class="col-md-3">
                            <div class="item">
                                <div class="item-img meal position-relative overflow-hidden rounded-2 cursor-pointer" data-meal="${meals[i].strMeal}">
                                    <img src="${meals[i].strMealThumb}" alt="">
                                    <div class="layer">
                                        <h3 class="ms-1">${meals[i].strMeal}</h3>
                                    </div>
                                </div>
                            </div>
                        </div>`;
            }
        } else {
            box = `<p class="text-white">No meals found.</p>`;
        }

        mealsContainer.innerHTML = box;

        const mealItems = document.querySelectorAll(".meal");
        for (let i = 0; i < mealItems.length; i++) {
            mealItems[i].addEventListener("click", function() {
                const mealName = this.dataset.meal;
                console.log("Clicked meal:", mealName);
                displayMealInfo(mealName, mealsContainer);
            });
        }

    } catch (err) {
        console.error("Error fetching meals:", err);
        mealsContainer.innerHTML = `<p class="text-white">Failed to fetch meals.</p>`;
    } finally {
        spinner.style.display = 'none';
    }
}


displayMeals();
// Search By Name
if (searchInputByName && searchMeals) {
    searchInputByName.addEventListener('keyup', async function() {
        let searchValue = searchInputByName.value;

        spinner.style.display = 'block';
        try {
            let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchValue}`);
            let data = await response.json();
            let meals = data.meals;

            let container = ``;
            if (meals && meals.length > 0) {
                for (let i = 0; i < meals.length; i++) {
                    container += `
                    <div class="col-md-3">
                        <div class="item">
                            <div class="item-img meal position-relative overflow-hidden rounded-2 cursor-pointer" data-meal="${meals[i].strMeal}">  
                                <img src="${meals[i].strMealThumb}" alt="">
                                <div class="layer">
                                    <h3 class="ms-1">${meals[i].strMeal}</h3>   
                                </div>
                            </div>
                        </div>
                    </div>`;
                }
            } else {
                container = `<p class="text-white">No meals found for "${searchValue}".</p>`;
            }

            searchMeals.innerHTML = container;

            const mealItemsSearch = document.querySelectorAll("#searchMealsContainer .meal");
            for (let i = 0; i < mealItemsSearch.length; i++) {
                mealItemsSearch[i].addEventListener("click", function() {
                    const mealName = this.dataset.meal;
                    console.log("Clicked meal from search:", mealName);
                    displayMealInfo(mealName, searchMeals);
                });
            }

        } catch (err) {
            console.error("Error fetching meals by name:", err);
            searchMeals.innerHTML = `<p class="text-white">Failed to fetch meals.</p>`;
        } finally {
            spinner.style.display = 'none';
        }
    });
}
// Search By Letter
if (searchInputByLetter && searchMeals) {
    searchInputByLetter.addEventListener('keyup', async function() {
        let searchValue = searchInputByLetter.value;
        const regex = /^[a-zA-Z]{1}$/;

        if (regex.test(searchValue)) {
            spinner.style.display = 'block';
            try {
                let response = await fetch(`https://themealdb.com/api/json/v1/1/search.php?f=${searchValue}`);
                let data = await response.json();
                let meals = data.meals;

                let container = ``;
                if (meals && meals.length > 0) {
                    for (let i = 0; i < meals.length; i++) {
                        container += `
                        <div class="col-md-3">
                            <div class="item">
                                <div class="item-img meal position-relative overflow-hidden rounded-2 cursor-pointer" data-meal="${meals[i].strMeal}">  
                                    <img src="${meals[i].strMealThumb}" alt="">
                                    <div class="layer">
                                        <h3 class="ms-1">${meals[i].strMeal}</h3>   
                                    </div>
                                </div>
                            </div>
                        </div>`;
                    }
                } else {
                    container = `<p class="text-white">No meals found for "${searchValue}".</p>`;
                }

                searchMeals.innerHTML = container;

                const mealItemsSearch = document.querySelectorAll("#searchMealsContainer .meal");
                for (let i = 0; i < mealItemsSearch.length; i++) {
                    mealItemsSearch[i].addEventListener("click", function() {
                        const mealName = this.dataset.meal;
                        console.log("Clicked meal from search:", mealName);
                        displayMealInfo(mealName, searchMeals);
                    });
                }
            } catch (err) {
                console.error("Error fetching meals by letter:", err);
                searchMeals.innerHTML = `<p class="text-white">Failed to fetch meals.</p>`;
            } finally {
                spinner.style.display = 'none';
            }
        }
    });
}
// Display Meals By Category
async function displayMealsByCategory() {
    if (!categoryContainer || !spinner) return;

    spinner.style.display = 'block';
    try {
        let response = await fetch("https://www.themealdb.com/api/json/v1/1/categories.php");
        let data = await response.json();
        let categories = data.categories;

        if(!categories || categories.length === 0) {
            categoryContainer.innerHTML = `<p class="text-white">No categories found.</p>`;
            return;
        }

        let container = ``;
        for (let i = 0; i < categories.length; i++) {
            container += `
            <div class="col-md-3 mb-4">
                <div class="item category-item position-relative overflow-hidden rounded-2 cursor-pointer"
                    data-category="${categories[i].strCategory}">
                    <div class="item-img">
                        <img src="${categories[i].strCategoryThumb}" alt="${categories[i].strCategory}">
                        <div class="layer d-flex flex-column justify-content-center align-items-center p-2">
                            <h3>${categories[i].strCategory}</h3>
                            <p>${categories[i].strCategoryDescription.split(" ").slice(0, 20).join(" ")}</p>
                        </div>
                    </div>
                </div>
            </div>`;
        }

        categoryContainer.innerHTML = container;

        const items = document.querySelectorAll(".category-item");

        for (let i = 0; i < items.length; i++) {
            items[i].addEventListener("click", function () {
                const categoryName = this.dataset.category;
                displayMealsByOneCategory(categoryName);
            });
        }
    } catch(err) {
        console.error("Error fetching categories:", err);
    } finally {
        spinner.style.display = 'none';
    }
}
async function displayMealsByOneCategory(categoryName) {
    if (!categoryContainer || !spinner) return;

    spinner.style.display = 'block';
    try {
        let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoryName}`);
        let data = await response.json();
        let meals = data.meals;

        if(!meals || meals.length === 0) {
            categoryContainer.innerHTML = `<p class="text-white">No meals found for ${categoryName}</p>`;
            return;
        }

        let container = ``;
        for(let i = 0 ; i < meals.length ; i++){
            container += `
            <div class="col-md-3 mb-4">
                <div class="item meal-item position-relative overflow-hidden rounded-2 cursor-pointer"
                    data-meal="${meals[i].strMeal}">
                    <div class="item-img">
                        <img src="${meals[i].strMealThumb}" alt="${meals[i].strMeal}">
                        <div class="layer d-flex justify-content-center align-items-center">
                            <h3>${meals[i].strMeal}</h3>
                        </div>
                    </div>
                </div>
            </div>`;
        }    

        categoryContainer.innerHTML = container; 

        const items = document.querySelectorAll(".meal-item");

        for (let i = 0; i < items.length; i++) {
            items[i].addEventListener("click", function () {
                const mealName = this.dataset.meal; 
                console.log(mealName);
                
                displayMealInfo(mealName, categoryContainer);
            });
        }
    } catch(err) {
        console.error("Error fetching meals by category:", err);
    } finally {
        spinner.style.display = 'none';
    }
}
displayMealsByCategory();
async function displayMealInfo(mealName , pageContainer){
    if (!pageContainer || !spinner) return;

    spinner.style.display = 'block';
    try {
        let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${mealName}`);
        let data = await response.json();
        let meals = data.meals;

        if(!meals || meals.length === 0) return;

        let meal = meals[0];

        let ingredients = [];
        for(let i = 1; i <= 20; i++){
            const ingredient = meal[`strIngredient${i}`];
            const measure = meal[`strMeasure${i}`];
            if(ingredient && ingredient.trim() !== ''){
                ingredients.push(`${measure} ${ingredient}`);
            }
        }

        let ingredientsList = '';
        for (let i = 0; i < ingredients.length; i++) {
            ingredientsList += `<li class="alert alert-info m-2 p-1">${ingredients[i]}</li>`;
        }

        let container = `
            <div class="col-md-4 mealInfo">
                <img class="w-100 rounded-3" src="${meal.strMealThumb}" alt="${meal.strMeal}">
                <h2>${meal.strMeal}</h2>
            </div>
            <div class="col-md-8 mealInfo">
                <h2>Instructions</h2>
                <p>${meal.strInstructions}</p>
                <h3>
                    <span class="fw-bolder">Area : </span>
                    ${meal.strArea}
                </h3>
                <h3>
                    <span class="fw-bolder">Category : </span>
                    ${meal.strCategory}
                </h3>
                <h3>Recipes : </h3>
                <ul class="list-unstyled d-flex g-3 flex-wrap">
                    ${ingredientsList}
                </ul>
                <h3 class = "mb-3">Tags : </h3>
                <a target="_blank" href="${meal.strSource}" class="btn btn-success me-1">Source</a>
                <a target="_blank" href="${meal.strYoutube}" class="btn btn-danger">Youtube</a>
            </div>
        `;

        pageContainer.innerHTML = container;  

    } catch(err) {
        console.error("Error fetching meal info:", err);
    } finally {
        spinner.style.display = 'none';
    }
}
async function displayAreas(){
    if(!areaContainer) return; 

    if(spinner) spinner.style.display = 'block';

    try {
        let response = await fetch('https://www.themealdb.com/api/json/v1/1/list.php?a=list');
        let data = await response.json();
        let meals = data.meals;

        let container = '';
        for(let i = 0; i < meals.length; i++){
            container += `
            <div class="col-md-3 text-center cursor-pointer area-item" data-area="${meals[i].strArea}">
                <i class="fa-solid fa-house-laptop fa-4x text-white"></i>
                <h3 class="text-white fs-2">${meals[i].strArea}</h3>
            </div>`;
        }

        areaContainer.innerHTML = container;

        const areaItems = document.querySelectorAll(".area-item");
        for(let i = 0; i < areaItems.length; i++){
            areaItems[i].addEventListener("click", function(){
                const areaName = this.dataset.area;
                displayMealsByArea(areaName);
            });
        }

    } catch(err) {
        console.error("Error fetching areas:", err);
    } finally {
        if(spinner) spinner.style.display = 'none';
    }
}
displayAreas()
async function displayMealsByArea(areaName){
    if(!areaContainer || !spinner) return;

    spinner.style.display = 'block';
    try {
        let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${areaName}`);
        let data = await response.json();
        let meals = data.meals;
        let container = '';

        for(let i = 0; i < meals.length; i++){
            container += `
            <div class="col-md-3 mb-4">
                <div class="item meal-item position-relative overflow-hidden rounded-2 cursor-pointer" data-meal="${meals[i].strMeal}">
                    <div class="item-img">
                        <img src="${meals[i].strMealThumb}" alt="${meals[i].strMeal}">
                        <div class="layer d-flex justify-content-center align-items-center">
                            <h3>${meals[i].strMeal}</h3>
                        </div>
                    </div>
                </div>
            </div>`;
        }

        areaContainer.innerHTML = container;

        const mealItems = document.querySelectorAll(".meal-item");
        for(let i = 0; i < mealItems.length; i++){
            mealItems[i].addEventListener("click", function(){
                const mealName = this.dataset.meal;
                displayMealInfo(mealName, areaContainer);
            });
        }

    } catch(err) {
        console.error("Error fetching meals by area:", err);
    } finally {
        spinner.style.display = 'none';
    }
}
async function displayIngredients() {
    if (!ingredientContainer || !spinner) return;

    spinner.style.display = 'block';
    try {
        let response = await fetch("https://www.themealdb.com/api/json/v1/1/list.php?i=list");
        let data = await response.json();
        let ingredients = data.meals;

        if(!ingredients || ingredients.length === 0) {
            ingredientContainer.innerHTML = `<p class="text-white">No ingredients found.</p>`;
            return;
        }

        let container = ``;
        for (let i = 0; i < 20; i++) {
            const desc = ingredients[i].strDescription ? ingredients[i].strDescription.split(" ").slice(0, 20).join(" ") : '';
            container += `
            <div class="col-md-3">
                <div class="ingredient-item" data-ingredient="${ingredients[i].strIngredient}">
                    <i class="fa-solid fa-drumstick-bite fa-4x"></i>
                    <h3>${ingredients[i].strIngredient}</h3>
                    <p>${desc}</p>
                </div>
            </div>`;
        }

        ingredientContainer.innerHTML = container;

        const items = document.querySelectorAll(".ingredient-item");

        for (let i = 0; i < items.length; i++) {
            items[i].addEventListener("click", function () {
                const ingredientName = this.dataset.ingredient;
                displayMealsByIngredient(ingredientName);
            });
        }
    } catch(err) {
        console.error("Error fetching ingredients:", err);
    } finally {
        spinner.style.display = 'none';
    }
}

displayIngredients();
async function displayMealsByIngredient(ingredientName){
    if(!ingredientContainer || !spinner) return;

    spinner.style.display = 'block';
    try {
        let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredientName}`);
        let data = await response.json();
        let meals = data.meals;
        let container = '';

        for(let i = 0; i < meals.length; i++){
            container += `
            <div class="col-md-3 mb-4">
                <div class="item meal-item position-relative overflow-hidden rounded-2 cursor-pointer" data-meal="${meals[i].strMeal}">
                    <div class="item-img">
                        <img src="${meals[i].strMealThumb}" alt="${meals[i].strMeal}">
                        <div class="layer d-flex justify-content-center align-items-center">
                            <h3>${meals[i].strMeal}</h3>
                        </div>
                    </div>
                </div>
            </div>`;
        }

        ingredientContainer.innerHTML = container;

        const mealItems = document.querySelectorAll(".meal-item");
        for(let i = 0; i < mealItems.length; i++){
            mealItems[i].addEventListener("click", function(){
                const mealName = this.dataset.meal;
                displayMealInfo(mealName, ingredientContainer);
            });
        }

    } catch(err) {
        console.error("Error fetching meals by area:", err);
    } finally {
        spinner.style.display = 'none';
    }
}

function validateProduct(element) {
    const regex = {
        "nameInput": /^[a-zA-Z\s]*$/,
        "emailInput": /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        "phoneInput": /^\d{10,11}$/,
        "ageInput" : /^(?:1[01][0-9]|120|[1-9][0-9]?)$/,
        "passwordInput": /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,
        "rePasswordInput": /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/
    };

    if(passwordInput.value && rePasswordInput.value){
        if(passwordInput.value === rePasswordInput.value && regex["passwordInput"].test(passwordInput.value)){
            rePasswordInput.nextElementSibling.classList.replace("d-block","d-none");
        } else {
            rePasswordInput.nextElementSibling.classList.replace("d-none","d-block");
        }
    }

    if(regex[element.id].test(element.value)){
        element.nextElementSibling.classList.replace("d-block" , "d-none");
    } else {
        element.nextElementSibling.classList.replace("d-none" , "d-block");
    }

    activeDisabledButton();
}

function activeDisabledButton() {
    const allValid = 
        /^[a-zA-Z\s]*$/.test(nameInput.value) &&
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(emailInput.value) &&
        /^\d{10,11}$/.test(phoneInput.value) &&
        /^(?:1[01][0-9]|120|[1-9][0-9]?)$/.test(ageInput.value) &&
        /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/.test(passwordInput.value) &&
        passwordInput.value === rePasswordInput.value;

    if(allValid){
        contactBtn.removeAttribute("disabled");
    } else {
        contactBtn.setAttribute("disabled", "true");
    }
}

// Add event listeners
const inputs =[nameInput, emailInput, phoneInput, ageInput, passwordInput, rePasswordInput]
for(let x of inputs)
    x.addEventListener("keyup", ()=> validateProduct(x));

