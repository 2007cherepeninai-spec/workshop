let currentCard = null;

// Функция 1: Создание большой карточки из template
function createCard() {
    const template = document.getElementById('cardTemplate');
    const card = template.content.cloneNode(true);
    document.getElementById('cards').appendChild(card);


    const newBigCards = document.querySelectorAll('.card');
    const newBigCard = newBigCards[newBigCards.length - 1]

    const uploadImageBtn = newBigCard.querySelector('.upload-btn');
    uploadImageBtn.addEventListener('click', uploadImage);

    const uploadinput = newBigCard.querySelector('.file-input')
    uploadinput.addEventListener('change', handleImage);

    const addBtn = newBigCard.querySelector(".add-btn")
    addBtn.addEventListener("click", showForm);
}

// Функция 2: Создание маленького блока из template
function createBlock(title, text, color) {
    const template = document.getElementById('blockTemplate');
    const block = template.content.cloneNode(true);

    block.querySelector('h3').textContent = title;
    block.querySelector('p').textContent = text;
    block.querySelector('.block').style.borderColor = color;

    currentCard.appendChild(block);
}

// Загрузка изображения
function uploadImage(e) {
    e.target.nextElementSibling.click();
}

function handleImage(input) {
    const file = input.target.files[0];
    if (file) {
        const img = input.target.previousElementSibling.previousElementSibling;
        img.src = URL.createObjectURL(file);
        img.style.display = 'block';
        input.target.previousElementSibling.style.display = 'none';
    }
}

// Показать форму
function showForm(btn) {
    // Используем currentTarget вместо target, чтобы получить саму кнопку, а не img внутри неё
    currentCard = btn.currentTarget.nextElementSibling;
    document.getElementById('modal').classList.add('show');
}

// Закрыть форму
function closeModal() {
    document.getElementById('modal').classList.remove('show');
    document.getElementById('title').value = '';
    document.getElementById('text').value = '';
    currentCard = null;
}

// Обработчик формы (один раз при загрузке страницы)
document.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();

    const data = new FormData(e.target);
    const title = data.get("title");
    const desc = data.get("desc");
    const color = data.get("color");

    if (title && desc && currentCard) {
        createBlock(title, desc, color || "#3498db");
    }

    closeModal();
});

// Обработчик кнопки "Отмена"
const buttons = document.getElementById("modal").querySelectorAll('button');
buttons[1].addEventListener('click', (e) => {
    e.preventDefault(); // Предотвращаем submit формы
    closeModal();
});

const generalButton = document.getElementById('createBtn');
generalButton.addEventListener('click', createCard);

const savebtn = document.getElementById('saveBtn');
savebtn.addEventListener('click', () => {
    window.print();
});
