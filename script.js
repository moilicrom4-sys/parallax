// ===================================
// PARALLAX — MAIN SYSTEM
// ===================================


// 1. БАЗА ДАННЫХ НЕИЗВЕСТНЫХ МИРОВ

const worlds = [

    {
        id: 1,
        name: "Эхо Вселенной",
        category: "space",
        description: "Место, где звёзды помнят каждое событие, произошедшее во Вселенной.",
        image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=900",
        details: "Согласно архиву, здесь время движется в обратную сторону. Каждая звезда хранит воспоминания исчезнувших цивилизаций."
    },

    {
        id: 2,
        name: "Забытый океан",
        category: "nature",
        description: "Бесконечный океан, под поверхностью которого скрывается другой мир.",
        image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=900",
        details: "Вода здесь светится в темноте. Исследователи утверждают, что на дне находятся города неизвестного происхождения."
    },

    {
        id: 3,
        name: "Нулевая точка",
        category: "mystery",
        description: "Измерение, в котором пространство не имеет привычных границ.",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900",
        details: "Компас здесь бесполезен, а расстояния постоянно меняются. Никто не смог составить точную карту этого места."
    },

    {
        id: 4,
        name: "Сад вечности",
        category: "nature",
        description: "Сад, в котором никогда не наступает ночь и не заканчивается цветение.",
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900",
        details: "Растения здесь реагируют на мысли посетителей. Некоторые цветы могут воспроизводить голоса людей."
    },

    {
        id: 5,
        name: "Красная орбита",
        category: "space",
        description: "Одинокая планета, вращающаяся вокруг неизвестного источника света.",
        image: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=900",
        details: "На поверхности обнаружены геометрические структуры. Их возраст невозможно определить."
    },

    {
        id: 6,
        name: "Комната 404",
        category: "mystery",
        description: "Место, которое появляется только тогда, когда его перестают искать.",
        image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=900",
        details: "В архиве нет ни одной достоверной фотографии этой комнаты. Все найденные записи заканчиваются одной фразой: «Не открывай дверь»."
    }

];


// 2. ПОКАЗЫВАЕМ КАРТОЧКИ МИРОВ

const worldGrid = document.getElementById("worldGrid");

function showWorlds(list) {

    worldGrid.innerHTML = "";

    if (list.length === 0) {
        worldGrid.innerHTML =
            "<p>Измерения не найдены. Попробуй другой запрос.</p>";
        return;
    }

    list.forEach(world => {

        const card = document.createElement("article");

        card.className = "world-card";

        card.innerHTML = `
            <img src="${world.image}" alt="${world.name}" loading="lazy">

            <h3>${world.name}</h3>

            <p>${world.description}</p>
        `;

        card.addEventListener("click", () => {
            openWorld(world);
        });

        worldGrid.appendChild(card);

    });

}


// 3. ПОИСК МИРОВ

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", () => {

    const query = searchInput.value.toLowerCase().trim();

    const filtered = worlds.filter(world => {

        return (
            world.name.toLowerCase().includes(query) ||
            world.description.toLowerCase().includes(query)
        );

    });

    showWorlds(filtered);

});


// 4. ФИЛЬТРЫ

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.filter;

        const filtered = category === "all"
            ? worlds
            : worlds.filter(world => world.category === category);

        showWorlds(filtered);

    });

});


// 5. СЛУЧАЙНЫЙ ВЫБОР МИРА

const randomButton = document.getElementById("randomWorld");

randomButton.addEventListener("click", () => {

    const randomIndex = Math.floor(Math.random() * worlds.length);

    const random = worlds[randomIndex];

    openWorld(random);

});


// 6. ВСПЛЫВАЮЩЕЕ ОКНО

const modal = document.getElementById("worldModal");

const modalContent = document.getElementById("modalContent");

const closeModal = document.getElementById("closeModal");

function openWorld(world) {

    modalContent.innerHTML = `

        <img
            src="${world.image}"
            alt="${world.name}"
            style="width:100%; border-radius:10px; margin-bottom:20px;"
        >

        <p class="eyebrow">ОБЪЕКТ № ${world.id}</p>

        <h2>${world.name}</h2>

        <p>${world.description}</p>

        <br>

        <p>${world.details}</p>

    `;

    modal.classList.add("show");

}

closeModal.addEventListener("click", () => {

    modal.classList.remove("show");

});

modal.addEventListener("click", event => {

    if (event.target === modal) {
        modal.classList.remove("show");
    }

});


// 7. НЕИЗВЕСТНЫЕ ПЕРЕДАЧИ

const transmissions = [

    "«Если ты читаешь это, значит, ты нашёл нас».",

    "«Не доверяй часам. Здесь время не существует».",

    "«Мы наблюдаем за тобой с другой стороны».",

    "«Каждая звезда — это чей-то потерянный мир».",

    "«Ты уже был здесь. Просто не помнишь».",

    "«Сигнал прерван. Но мы всё ещё слышим тебя».",

    "«За последней дверью находится первая»."

];

const transmissionText =
    document.getElementById("transmissionText");

const newTransmission =
    document.getElementById("newTransmission");

newTransmission.addEventListener("click", () => {

    const randomIndex = Math.floor(
        Math.random() * transmissions.length
    );

    transmissionText.textContent =
        transmissions[randomIndex];

});


// 8. ФОРМА СООБЩЕНИЯ

const messageForm =
    document.getElementById("messageForm");

const messageInput =
    document.getElementById("messageInput");

const messageStatus =
    document.getElementById("messageStatus");

messageForm.addEventListener("submit", event => {

    event.preventDefault();

    const message = messageInput.value.trim();

    if (message.length === 0) {
        return;
    }

    messageStatus.textContent =
        "Сигнал принят. Сообщение сохранено в архиве.";

    messageInput.value = "";

});


// 9. ПЕРЕКЛЮЧЕНИЕ ТЕМЫ

const themeToggle =
    document.getElementById("themeToggle");

let lightMode = false;

themeToggle.addEventListener("click", () => {

    lightMode = !lightMode;

    if (lightMode) {

        document.documentElement.style.setProperty(
            "--bg", "#eeeaf8"
        );

        document.documentElement.style.setProperty(
            "--card", "#ffffff"
        );

        document.documentElement.style.setProperty(
            "--text", "#171327"
        );

        document.documentElement.style.setProperty(
            "--muted", "#69627e"
        );

        themeToggle.textContent = "☀";

    } else {

        document.documentElement.style.setProperty(
            "--bg", "#080711"
        );

        document.documentElement.style.setProperty(
            "--card", "#121020"
        );

        document.documentElement.style.setProperty(
            "--text", "#f5f1ff"
        );

        document.documentElement.style.setProperty(
            "--muted", "#9992b5"
        );

        themeToggle.textContent = "◐";

    }

});


// 10. АНИМИРОВАННОЕ ЗВЁЗДНОЕ НЕБО

const canvas = document.getElementById("stars");

const ctx = canvas.getContext("2d");

let stars = [];

function resizeCanvas() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    stars = [];

    for (let i = 0; i < 140; i++) {

        stars.push({

            x: Math.random() * canvas.width,

            y: Math.random() * canvas.height,

            size: Math.random() * 1.8,

            speed: Math.random() * 0.35 + 0.05,

            opacity: Math.random()

        });

    }

}

function animateStars() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    stars.forEach(star => {

        star.y -= star.speed;

        if (star.y < 0) {
            star.y = canvas.height;
        }

        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(190, 180, 255, ${star.opacity})`;

        ctx.fill();

    });

    requestAnimationFrame(animateStars);

}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();

animateStars();


// 11. ЗАПУСК АРХИВА

showWorlds(worlds);

console.log("PARALLAX SYSTEM ONLINE.");
console.log("6 неизвестных измерений обнаружено.");
console.log("Архив открыт.");