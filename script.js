// Local Thanksgiving meal data
const meals = [
    {
        name: "Roasted Turkey",
        description: "Classic oven-roasted turkey seasoned with herbs and butter.",
        image: "roasted_turkey.jpg"
    },
    {
        name: "Mashed Potatoes",
        description: "Creamy mashed potatoes whipped with butter, cream, and garlic.",
        image: "mashed_potatoes.jpg"
    },
    {
        name: "Stuffing",
        description: "Savory bread stuffing with celery, onion, and sage.",
        image: "stuffing.jpg"
    },
    {
        name: "Pumpkin Pie",
        description: "Traditional pumpkin pie topped with whipped cream.",
        image: "pumpkin_pie.jpg"
    }
];

// Automatically load meals when the page loads
window.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById("mealContainer");

    meals.forEach(meal => {
        const card = `
            <div class="mealCard">
                <img src="${meal.image}" alt="${meal.name}">
                <h2>${meal.name}</h2>
                <p>${meal.description}</p>
            </div>
        `;
        container.innerHTML += card;
    });
});

