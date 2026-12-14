// 1. Расширение стандартного объекта Date новым методом через прототип
Date.prototype.toKeyString = function () {
    const year = this.getFullYear();
    const month = String(this.getMonth() + 1).padStart(2, '0');
    const day = String(this.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

// 2. Описание собственного пользовательского класса Органайзера
class Organizer {
    constructor() {
        // Стандартный объект Map для хранения списков дел (ключ — дата, значение — массив строк)
        this.tasksMap = new Map();
        this.today = new Date();
        this.currentYear = this.today.getFullYear();
        this.currentMonth = this.today.getMonth();
        this.selectedDate = new Date(this.today.getFullYear(), this.today.getMonth(), this.today.getDate());

        // Стандартный массив названий месяцев
        this.monthNames = [
            'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
            'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
        ];

        // Добавим пару демонстрационных дел на текущую дату и соседний день для наглядности
        const todayKey = this.today.toKeyString();
        this.addTask(todayKey, 'Сделать лабораторную работу №4 по ТРВП');

        const nextDay = new Date(this.today.getFullYear(), this.today.getMonth(), this.today.getDate() + 2);
        this.addTask(nextDay.toKeyString(), 'Поздравить кота с днём рождения');
    }

    // Получить массив дел на конкретную дату
    getTasks(dateKey) {
        return this.tasksMap.get(dateKey) || [];
    }

    // Добавить дело на выбранную дату
    addTask(dateKey, taskText) {
        const cleanText = String(taskText).trim();
        if (!cleanText) return;

        const currentTasks = this.getTasks(dateKey);
        currentTasks.push(cleanText);
        this.tasksMap.set(dateKey, currentTasks);
    }

    // Переключение на предыдущий месяц
    prevMonth() {
        this.currentMonth--;
        if (this.currentMonth < 0) {
            this.currentMonth = 11;
            this.currentYear--;
        }
    }

    // Переключение на следующий месяц
    nextMonth() {
        this.currentMonth++;
        if (this.currentMonth > 11) {
            this.currentMonth = 0;
            this.currentYear++;
        }
    }
}

// 3. Инициализация приложения и работа с DOM
document.addEventListener('DOMContentLoaded', () => {
    const organizer = new Organizer();

    const monthYearTitle = document.getElementById('month-year-title');
    const calendarBody = document.getElementById('calendar-body');
    const selectedDateTitle = document.getElementById('selected-date-title');
    const tasksContainer = document.getElementById('tasks-container');
    const addTaskForm = document.getElementById('add-task-form');
    const newTaskInput = document.getElementById('new-task-input');

    // Функция отрисовки списка дел для выбранной даты
    function renderTasks() {
        const key = organizer.selectedDate.toKeyString();
        const formattedDate = organizer.selectedDate.toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });

        selectedDateTitle.textContent = `Дела на ${formattedDate}`;
        const tasks = organizer.getTasks(key);

        tasksContainer.innerHTML = '';
        if (tasks.length === 0) {
            // Если ничего не запланировано — выводим фразу «Планов нет»
            const emptyMsg = document.createElement('p');
            emptyMsg.className = 'no-plans';
            emptyMsg.textContent = 'Планов нет';
            tasksContainer.appendChild(emptyMsg);
        } else {
            const ul = document.createElement('ul');
            ul.className = 'tasks-list';
            tasks.forEach(task => {
                const li = document.createElement('li');
                li.textContent = task;
                ul.appendChild(li);
            });
            tasksContainer.appendChild(ul);
        }
    }

    // Функция отрисовки таблицы месяца
    function renderCalendar() {
        monthYearTitle.textContent = `${organizer.monthNames[organizer.currentMonth]} ${organizer.currentYear}`;
        calendarBody.innerHTML = '';

        const firstDayOfMonth = new Date(organizer.currentYear, organizer.currentMonth, 1);
        const daysInMonth = new Date(organizer.currentYear, organizer.currentMonth + 1, 0).getDate();

        // Корректировка дня недели (в JS 0 — воскресенье, переводим в формат Пн=0 ... Вс=6)
        let startDayIndex = firstDayOfMonth.getDay() - 1;
        if (startDayIndex < 0) startDayIndex = 6;

        const todayKey = organizer.today.toKeyString();
        const selectedKey = organizer.selectedDate.toKeyString();

        let dateNum = 1;
        for (let row = 0; row < 6; row++) {
            const tr = document.createElement('tr');

            for (let col = 0; col < 7; col++) {
                const td = document.createElement('td');

                if ((row === 0 && col < startDayIndex) || dateNum > daysInMonth) {
                    td.classList.add('empty-cell');
                } else {
                    const cellDate = new Date(organizer.currentYear, organizer.currentMonth, dateNum);
                    const cellKey = cellDate.toKeyString();

                    td.textContent = dateNum;

                    // Выделение текущей даты красным фоном
                    if (cellKey === todayKey) {
                        td.classList.add('today');
                    }

                    // Обведение синей рамкой дат, для которых список дел не пустой
                    if (organizer.getTasks(cellKey).length > 0) {
                        td.classList.add('has-tasks');
                    }

                    // Подсветка выбранного пользователем дня
                    if (cellKey === selectedKey) {
                        td.classList.add('selected-day');
                    }

                    // Обработка щелчка по дате
                    td.addEventListener('click', () => {
                        organizer.selectedDate = cellDate;
                        renderCalendar();
                        renderTasks();
                    });

                    dateNum++;
                }
                tr.appendChild(td);
            }

            calendarBody.appendChild(tr);
            if (dateNum > daysInMonth) break;
        }
    }

    // Переключение месяцев по стрелкам
    document.getElementById('prev-month-btn').addEventListener('click', () => {
        organizer.prevMonth();
        renderCalendar();
    });

    document.getElementById('next-month-btn').addEventListener('click', () => {
        organizer.nextMonth();
        renderCalendar();
    });

    // Добавление нового дела для выбранной даты
    addTaskForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const key = organizer.selectedDate.toKeyString();
        organizer.addTask(key, newTaskInput.value);
        newTaskInput.value = '';
        renderCalendar();
        renderTasks();
    });

    // Первичная отрисовка при загрузке страницы
    renderCalendar();
    renderTasks();
});
