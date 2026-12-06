const form = document.querySelector("#registration");
const name = document.querySelector("#name");
const role = document.querySelector("#role");
const agree = document.querySelector("#agree");
const about = document.querySelector("#about");
const avatar = document.querySelector("#avatar");
const group = document.querySelector('input[name="group"]');
const result = document.querySelector("#result");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    result.classList.remove("error");

    if (name.value.trim() === "") {
        result.textContent = "Введите имя";
        result.classList.add("error");
        return;
    }

    if (!agree.checked) {
        result.textContent = "Согласитесь с правилами";
        result.classList.add("error");
        return;
    }

    const mode = document.querySelector('input[name="mode"]:checked');

    if (mode === null) {
        result.textContent = "Выберите режим";
        result.classList.add("error");
        return;
    }

    let text = "Заявка принята!\n";

    text += "Имя: " + name.value.trim() + "\n";
    text += "Роль: " + role.value + "\n";
    text += "Режим: " + mode.value + "\n";
    text += "Группа: " + group.value + "\n";
    text += "О себе: " + about.value + "\n";

    if (avatar.files.length > 0) {
        const file = avatar.files[0];

        text += "Файл: " + file.name + "\n";
        text += "Размер: " + file.size + " байт\n";
        text += "Тип: " + file.type;
    } else {
        text += "Файл не выбран";
    }

    result.textContent = text;
});

form.addEventListener("reset", function() {
    result.textContent = "Форма готова";
    result.classList.remove("error");
});
