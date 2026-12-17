
"use strict";

/* =========================================================
   1. ПЕРЕМИКАННЯ МІЖ ЛАБОРАТОРНИМИ РОБОТАМИ
   ========================================================= */

function openLab(event, labId) {
    // Знаходимо всі лабораторні роботи
    const labs = document.querySelectorAll(".lab-content");

    // Приховуємо всі лабораторні роботи
    labs.forEach(function (lab) {
        lab.classList.remove("active");
    });

    // Знімаємо активний стан з усіх кнопок
    const buttons = document.querySelectorAll(".tab-button");

    buttons.forEach(function (button) {
        button.classList.remove("active");
    });

    // Відкриваємо вибрану лабораторну роботу
    const selectedLab = document.getElementById(labId);

    if (selectedLab) {
        selectedLab.classList.add("active");

        // Позначаємо вибрану кнопку як активну
        if (event && event.currentTarget) {
            event.currentTarget.classList.add("active");
        }

        // Повертаємо сторінку до початку вибраної роботи
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    } else {
        console.warn(
            "Лабораторну роботу з ID '" + labId + "' не знайдено."
        );
    }
}

// Робимо функцію доступною для onclick в HTML
window.openLab = openLab;


/* =========================================================
   2. ВНУТРІШНЯ НАВІГАЦІЯ МІЖ РОЗДІЛАМИ
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    // Знаходимо посилання внутрішньої навігації
    const navigationLinks = document.querySelectorAll(
        ".side-navigation a[href^='#']"
    );

    navigationLinks.forEach(function (link) {
        link.addEventListener("click", function (event) {
            const targetId = link.getAttribute("href");

            // Ігноруємо порожні посилання
            if (!targetId || targetId === "#") {
                return;
            }

            const targetSection = document.querySelector(targetId);

            // Якщо цільовий розділ існує на сторінці
            if (targetSection) {
                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

                // Оновлюємо адресу посилання без стрибка сторінки
                if (window.history && window.history.replaceState) {
                    window.history.replaceState(null, "", targetId);
                }

                // Позначаємо вибране посилання
                navigationLinks.forEach(function (item) {
                    item.classList.remove("active");
                });

                link.classList.add("active");
            }
        });
    });


    /* =========================================================
       3. ДЕМОНСТРАЦІЙНА ФОРМА
       ========================================================= */

    const exampleForm = document.querySelector(".example-form");

    if (exampleForm) {
        exampleForm.addEventListener("submit", function (event) {
            // Не перезавантажуємо сторінку після відправлення
            event.preventDefault();

            // Перевіряємо стандартні HTML-обмеження полів
            if (!exampleForm.checkValidity()) {
                exampleForm.reportValidity();
                return;
            }

            // Отримуємо значення полів форми
            const nameField = exampleForm.querySelector("#name");
            const emailField = exampleForm.querySelector("#email");
            const messageField = exampleForm.querySelector("#message");

            const name = nameField ? nameField.value.trim() : "";
            const email = emailField ? emailField.value.trim() : "";
            const message = messageField
                ? messageField.value.trim()
                : "";

            // Додаткова перевірка заповнення
            if (!name || !email || !message) {
                showFormMessage(
                    exampleForm,
                    "Будь ласка, заповніть усі поля форми.",
                    "error"
                );
                return;
            }

            // Перевіряємо формат електронної пошти
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {
                showFormMessage(
                    exampleForm,
                    "Введіть коректну адресу електронної пошти.",
                    "error"
                );
                return;
            }

            // Демонструємо успішне проходження перевірки
            showFormMessage(
                exampleForm,
                "Дякуємо, " + name +
                "! Форму успішно перевірено.",
                "success"
            );

            // Очищаємо поля після успішної перевірки
            exampleForm.reset();
        });
    }


    /* =========================================================
       4. ОБРОБКА ПОСИЛАНЬ ІЗ DATA-TARGET
       ========================================================= */

    // Підтримуємо кнопки, які перемикають розділи
    // за допомогою атрибута data-target.
    const targetButtons = document.querySelectorAll("[data-target]");

    targetButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const targetId = button.getAttribute("data-target");

            if (!targetId) {
                return;
            }

            // Підтримуємо формати "topic" та "#topic"
            const normalizedId = targetId.startsWith("#")
                ? targetId
                : "#" + targetId;

            const target = document.querySelector(normalizedId);

            if (target) {
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

});


/* =========================================================
   5. ВІДОБРАЖЕННЯ ПОВІДОМЛЕНЬ ФОРМИ
   ========================================================= */

function showFormMessage(form, message, type) {
    // Знаходимо вже створений блок повідомлення
    let messageElement = form.querySelector(".form-message");

    // Якщо блоку ще немає, створюємо його
    if (!messageElement) {
        messageElement = document.createElement("p");
        messageElement.className = "form-message";

        messageElement.setAttribute("role", "status");
        messageElement.setAttribute("aria-live", "polite");

        form.appendChild(messageElement);
    }

    // Встановлюємо текст повідомлення
    messageElement.textContent = message;

    // Оновлюємо клас для стилізації
    messageElement.classList.remove(
        "form-message-success",
        "form-message-error"
    );

    if (type === "success") {
        messageElement.classList.add("form-message-success");
    } else {
        messageElement.classList.add("form-message-error");
    }
}

/* ЛР №6. DOM, події, делегування подій.
   Усі завдання шукають елементи всередині #lab6, щоб не конфліктувати з іншими ЛР. */
(() => {
    const root = document.querySelector('#lab6');
    if (!root) return;

    /* ---------- Делегування подій: модальне вікно з описом елемента ----------
       При виборі елемента колекції відкрити модальне вікно з його описом. */
    const items = root.querySelector('#lab6-items');
    const modal = root.querySelector('#lab6-modal');
    const modalTitle = root.querySelector('#lab6-modal-title');
    const modalDesc = root.querySelector('#lab6-modal-desc');

    const closeModal = () => { modal.hidden = true; };

    items.addEventListener('click', (event) => {
        const item = event.target.closest('.lab6-item'); // один обробник на весь список
        if (!item || !items.contains(item)) return;
        modalTitle.textContent = item.dataset.title;
        modalDesc.textContent = item.dataset.desc;
        modal.hidden = false;
    });

    root.querySelector('#lab6-modal-close').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); }); // клік по фону
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

    /* ---------- Завдання 1 ----------
       Кнопка "SHOW ME" виводить значення поля введення в консоль. */
    const t1Input = root.querySelector('#lab6-t1-input');
    root.querySelector('#lab6-t1-btn').addEventListener('click', () => {
        console.log(t1Input.value);
    });

    /* ---------- Завдання 3 ----------
       Кнопка "Приховати" ховає введений текст зірочками й змінює назву на "Розкрити";
       повторне натискання повертає початковий вигляд. */
    const t3Input = root.querySelector('#lab6-t3-input');
    const t3Btn = root.querySelector('#lab6-t3-btn');
    // Початково тип password показує зірочки, тому кнопка має назву "Розкрити".
    t3Btn.addEventListener('click', () => {
        const isHidden = t3Input.type === 'password';
        t3Input.type = isHidden ? 'text' : 'password';
        t3Btn.textContent = isHidden ? 'Приховати' : 'Розкрити';
    });

    /* ---------- Завдання 5 ----------
       Слухач кліку на window: чи клікнув користувач у div#place (true/false). */
    const place = root.querySelector('#place');
    window.addEventListener('click', (event) => {
        console.log(event.target === place);
    });

    /* ---------- Завдання 7 ----------
       Порахувати li.item і для кожної категорії вивести заголовок та кількість вкладених li. */
    const categories = root.querySelector('#categories');
    console.log(`Number of categories: ${categories.children.length}`);

    categories.querySelectorAll('.item').forEach((category) => {
        const title = category.firstElementChild.textContent; // навігація DOM: h2
        const count = category.querySelectorAll('li').length;
        console.log(`Category: ${title}`);
        console.log(`Elements: ${count}`);
    });

    /* ---------- Завдання 8 ----------
       Форма логіна: submit, без перезавантаження, валідація через JS, elements, reset. */
    const loginForm = root.querySelector('.login-form');
    loginForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const { email, password } = event.currentTarget.elements;
        if (email.value.trim() === '' || password.value.trim() === '') {
            alert('All form fields must be filled in');
            return;
        }

        const data = {
            email: email.value.trim(),
            password: password.value.trim(),
        };
        console.log(data);
        event.currentTarget.reset();
    });

    /* ---------- Завдання 9 ----------
       Зміна кольору фону body по кліку; значення виводиться в span.color. */
    function getRandomHexColor() {
        return `#${Math.floor(Math.random() * 16777215)
            .toString(16)
            .padStart(6, 0)}`;
    }

    const colorSpan = root.querySelector('.widget .color');
    root.querySelector('.change-color').addEventListener('click', () => {
        const color = getRandomHexColor();
        document.body.style.backgroundColor = color;
        colorSpan.textContent = color;
    });

    /* ---------- Завдання 10 ----------
       Створення й очищення колекції елементів. */
    const controls = root.querySelector('#controls');
    const amountInput = controls.querySelector('input');
    const boxes = root.querySelector('#boxes');

    function createBoxes(amount) {
        destroyBoxes(); // нова колекція замінює стару
        const fragment = document.createDocumentFragment();
        let size = 30; // перший елемент 30x30, кожен наступний більший на 10px

        for (let i = 0; i < amount; i += 1) {
            const box = document.createElement('div');
            box.style.width = `${size}px`;
            box.style.height = `${size}px`;
            box.style.backgroundColor = getRandomHexColor();
            fragment.append(box);
            size += 10;
        }
        boxes.append(fragment);
    }

    function destroyBoxes() {
        boxes.innerHTML = '';
    }

    controls.querySelector('[data-create]').addEventListener('click', () => {
        const amount = Number(amountInput.value);
        if (amountInput.value.trim() === '' || !Number.isInteger(amount) || amount < 1 || amount > 100) {
            alert('Введіть ціле число від 1 до 100');
            return;
        }
        createBoxes(amount);
        amountInput.value = '';
    });

    controls.querySelector('[data-destroy]').addEventListener('click', destroyBoxes);
})();
