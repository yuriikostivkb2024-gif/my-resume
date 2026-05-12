document.addEventListener("DOMContentLoaded", () => {

    // 1. localStorage: Дані про браузер
    const info = `ОС: ${navigator.platform}, Браузер: ${navigator.appName} (${navigator.userAgent})`;
    localStorage.setItem("os_browser_info", info);
    document.getElementById("footer-info").textContent = localStorage.getItem("os_browser_info");

    // 2. Динамічні коментарі (JSONPlaceholder)
    // Зміни число '1' на свій номер у списку групи
    const myVariant = 1;
    const commentsContainer = document.getElementById("comments-list");

    fetch(`https://jsonplaceholder.typicode.com/posts/${myVariant}/comments`)
        .then(response => response.json())
        .then(comments => {
            comments.forEach(c => {
                const commentDiv = document.createElement("div");
                commentDiv.className = "comment";
                commentDiv.innerHTML = `<span>Email: ${c.email}</span><p>${c.body}</p>`;
                commentsContainer.appendChild(commentDiv);
            });
        })
        .catch(err => console.error("Помилка завантаження коментарів", err));

    // 3. Автоматична та ручна зміна теми
    const body = document.body;
    const themeBtn = document.getElementById("theme-toggle");
    const hour = new Date().getHours();

    // Автоматично: Ніч з 21:00 до 07:00
    if (hour >= 21 || hour < 7) {
        body.classList.add("night-mode");
    }

    themeBtn.addEventListener("click", () => {
        body.classList.toggle("night-mode");
    });

    // 4. Модальне вікно через 1 хвилину
    const modal = document.getElementById("contact-modal");
    const closeBtn = document.querySelector(".close-btn");

    setTimeout(() => {
        modal.style.display = "block";
    }, 60000); // 60000 мс = 1 хвилина

    closeBtn.onclick = () => {
        modal.style.display = "none";
    };

    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    };
});