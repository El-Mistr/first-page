console.log('JavaScript успешно подключен!');
const button = document.querySelector('#progress-btn');
const statusText = document.querySelector('#status-text');
const clickCounter = document.querySelector('#click-counter');

const goalClicks = 5;

const savedClicks = localStorage.getItem('clickCount');
let clickCount = savedClicks !==null ? Number(savedClicks) : 0;
let isCompleted = clickCount >=goalClicks;

function renderUI() {
    clickCounter.textContent = `Нажатий: ${clickCount}`;

    if (clickCount >= goalClicks) {
        statusText.textContent = 'Статус: выполнено!';
        statusText.style.color = 'green';
        statusText.style.fontWeight = 'bold';
        isCompleted = true;
    } else {
        statusText.textContent = 'Статус: в процессе';
        statusText.style.color = 'red';
        statusText.style.fontWeight = 'normal';
        isCompleted = false;
    }
}

renderUI();

button.addEventListener('click', function() {
    clickCount++;
    localStorage.setItem('clickCount', clickCount);
    renderUI();
});
const resetButton = document.querySelector('#reset-btn');

resetButton.addEventListener('click', function() {
    clickCount = 0;
    localStorage.removeItem('clickCount');
    renderUI();
});
