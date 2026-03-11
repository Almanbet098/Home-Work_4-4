const form = document.getElementById("filmForm");
const error = document.getElementById("error");
const films = document.getElementById("films");

const getFilms = async () => {
    const response = await fetch("http://localhost:5000/films");
    const data = await response.json();
    renderFilm(data);
};

const renderFilm = (allFilms) => {
    films.innerHTML = "";

    allFilms.forEach((film) => {
        const cont = document.createElement("div");
        const img = document.createElement("img");
        const p = document.createElement("p");
        const year = document.createElement("p");
        cont.classList.add("film-card");
        img.classList.add("film-img");

        img.setAttribute("src", film.img_preview);
        img.style.width = "150px";

        p.textContent = film.title;
        year.textContent = film.year;

        cont.append(img, p, year);
        films.appendChild(cont);
    });
};

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = form.name.value;
    const year = form.year.value;
    const img = form.img_preview.value;
    const description = form.description.value;

    error.textContent = "";

    if (name.length <= 10) {
        error.textContent = "Имя фильма должно быть больше 10 символов";
        return;
    }

    if (year < 1900 || year > 2026) {
        error.textContent = "Год должен быть от 1900 до 2026";
        return;
    }

    if (!img.includes(".jpg") && !img.includes(".png") && !img.includes(".jpeg") && !img.includes(".webp")) {
        error.textContent = "Введите правильную ссылку на изображение";
        return;
    }

    const newFilm = {
        title: name,
        year: year,
        img_preview: img,
        description: description
    };

    await fetch("http://localhost:5000/films", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newFilm)
    });

    getFilms();
    form.reset();
});

getFilms();