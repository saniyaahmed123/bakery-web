let grid = document.getElementById('bakeryGrid');
let errorContainer = document.getElementById('error-container');

grid.innerHTML = ''

fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=cake')
    .then((response) => response.json())
    .then((result) => {
        let data = result.meals;
        grid.innerHTML = "";

        data.forEach((item) => {
            let cardHTML = `
                <div class="col">
                    <div class="card h-100">
                        <img src="${item.strMealThumb}" class="card-img-top" alt="${item.strMeal}">
                        <div class="card-body">
                            <h5 class="card-title">${item.strMeal}</h5>
                            <hr>
                            <p class="price">fresh baked</p>
                            <a href="#" class="card-link btn">View Details</a>
                        </div>
                        <div class="ribbon">
                            <p class="price">$${(Math.random() * 10 + 15).toFixed(2)}</p>
                        </div>
                    </div>
                </div>
            `;
            grid.innerHTML += cardHTML;
        });

        fetch('https://www.themealdb.com/api/json/v1/1/filter.php?c=Dessert')
            .then((res) => res.json())
            .then((reslt) => {
                let data2 = reslt.meals;

                data2.forEach((item) => {
                    let cardHTML = `
                    <div class="col">
                        <div class="card h-100">
                            <img src="${item.strMealThumb}" class="card-img-top" alt="${item.strMeal}">
                            <div class="card-body">
                                <h5 class="card-title">${item.strMeal}</h5>
                                <hr>
                                <p class="price">fresh baked</p>
                                <a href="#" class="card-link btn">View Details</a>
                            </div>
                            <div class="ribbon">
                               <p class="price">$${(Math.random() * 10 + 5).toFixed(2)}</p>
                            </div>
                        </div>
                    </div>
                `;
                    grid.innerHTML += cardHTML;
                });
            })
            .catch((error) => {
                grid.style.display = 'none';
                errorContainer.style.display = 'block';
                setTimeout(() => { errorContainer.classList.add('show'); }, 50);
            });

    })
    .catch((error) => {
        grid.style.display = 'none';
        errorContainer.style.display = 'block';
        setTimeout(() => { errorContainer.classList.add('show'); }, 50);
    });