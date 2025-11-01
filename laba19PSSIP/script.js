// script.js
// Демонстрация методов доступа к элементам DOM

// ===== 1. МЕТОД getElementById =====
// Получаем элементы по их уникальному идентификатору
function changeBoxColor() {
    const box1 = document.getElementById('box1');
    const box2 = document.getElementById('box2');
    
    // Изменяем цвет фона элементов
    box1.style.backgroundColor = box1.style.backgroundColor === 'lightblue' ? 'lightcoral' : 'lightblue';
    box2.style.backgroundColor = box2.style.backgroundColor === 'lightblue' ? 'lightcoral' : 'lightblue';
    
    // Выводим сообщение
    document.getElementById('output').innerText = 'Цвет элементов изменён с помощью getElementById!';
}

// ===== 2. МЕТОД getElementsByClassName =====
// Получаем коллекцию элементов по имени класса
function toggleBorder() {
    const specialBoxes = document.getElementsByClassName('special-box');
    
    // Работаем с коллекцией элементов
    for (let i = 0; i < specialBoxes.length; i++) {
        specialBoxes[i].classList.toggle('active');
    }
    
    document.getElementById('output').innerText = `Граница переключена для ${specialBoxes.length} элементов с помощью getElementsByClassName!`;
}

// ===== 3. МЕТОД querySelector =====
// Получаем первый элемент, соответствующий CSS-селектору
function changeText() {
    const uniqueElement = document.querySelector('#unique-element');
    
    // Изменяем текст и добавляем случайный цвет
    const colors = ['#ff7675', '#74b9ff', '#55efc4', '#fdcb6e'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    uniqueElement.textContent = 'Текст изменен! Случайный цвет: ' + randomColor;
    uniqueElement.style.backgroundColor = randomColor;
    
    document.getElementById('output').innerText = 'Текст изменен с помощью querySelector!';
}

// ===== 4. МЕТОД querySelectorAll =====

function highlightItems() {
    const listItems = document.querySelectorAll('.item-list li');

    listItems.forEach(item => {
        item.classList.toggle('highlighted');
    });
    
    document.getElementById('output').innerText = `Выделено ${listItems.length} элементов с помощью querySelectorAll!`;
}

function resizeBoxes() {
    const boxes = document.querySelectorAll('.box');
    
    boxes.forEach(box => {
        const currentWidth = parseInt(box.style.width) || 100;
        const newWidth = currentWidth === 100 ? 150 : 100;
        box.style.width = newWidth + 'px';
        box.style.lineHeight = newWidth + 'px';
    });
}

document.getElementById('changeColorBtn').addEventListener('click', changeBoxColor);
document.getElementById('toggleBorderBtn').addEventListener('click', toggleBorder);
document.getElementById('changeTextBtn').addEventListener('click', changeText);
document.getElementById('highlightItemsBtn').addEventListener('click', highlightItems);

document.querySelectorAll('.box').forEach(box => {
    box.addEventListener('dblclick', resizeBoxes);
});

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('output').innerText = 'Страница загружена! Используйте кнопки для демонстрации работы с DOM.';
});