console.log('JavaScript успешно подключен!');
const button = document.querySelector('#progress-btn');
const statusText = document.querySelector('#status-text');
const clickCounter = document.querySelector('#click-counter');

const goalForm = document.querySelector('#goal-form');
const goalInput = document.querySelector('#goal-input');

const savedGoal = localStorage.getItem('goalClicks');
let goalClicks = savedGoal !==null && Number(savedGoal) > 0 ? Number(savedGoal) : 5;
const savedClicks = localStorage.getItem('clickCount');
let clickCount = savedClicks !== null ? Number(savedClicks) : 0;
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
goalForm.addEventListener('submit', function(event) {
    event.preventDefault(); //запрещаем браузеру перезагружать страницу при отправки формы

    const newGoal = Number(goalInput.value); //берем текст из поля и превращаем в число

    if (newGoal > 0) {
        goalClicks = newGoal;
        localStorage.setItem('goalClicks', goalClicks);
        goalInput.value = '' //очищаем поле ввода
        renderUI(); // перерисовуем интерфейс под новую цель
    }
    });

    const btn = document.querySelector('#status-btn');
    const daystatusText = document.querySelector('#status-text');

    let isDone = false

    btn.addEventListener('click', () => {
        isDone = !isDone;

        if (isDone) {
            daystatusText.textContent = 'Статус: практика пошла бодро!';
            btn.textContent = ' Сбросить отметку';
        } else {
            daystatusText.textContent = 'Статус: пока не отмечено';
            btn.textContent = 'Отметить день';
        }
    });

    const clockEl = document.querySelector('#clock');

    function updateClock() {
        const now = new Date();
        clockEl.textContent = 'Время: ' + now.toLocaleTimeString('ru-RU');
    }

    updateClock();
    setInterval(updateClock, 1000);


