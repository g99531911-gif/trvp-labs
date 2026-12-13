 document.addEventListener('DOMContentLoaded', () => {
    // 1. Выделение раздела документа при выборе пункта меню
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const sections = document.querySelectorAll('.page-section');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            const targetId = link.getAttribute('data-target');
            
            // Возвращаем фон всех разделов в начальное состояние
            sections.forEach(sec => sec.classList.remove('section-active'));

            // Меняем фон выбранного раздела
            const activeSection = document.getElementById(targetId);
            if (activeSection) {
                activeSection.classList.add('section-active');
            }
        });
    });

    // 2. Выделение тенью содержимого ячеек столбца при клике на название столбца
    const table = document.getElementById('species-table');
    const headerCells = table.querySelectorAll('thead th');
    let currentColIndex = -1;

    headerCells.forEach((th, colIndex) => {
        th.addEventListener('click', () => {
            const bodyRows = table.querySelectorAll('tbody tr');

            // Убираем тень со всех ячеек таблицы
            bodyRows.forEach(row => {
                Array.from(row.children).forEach(cell => cell.classList.remove('column-shadow'));
            });

            // Если нажали на уже выделенный столбец повторно — просто снимаем выделение
            if (currentColIndex === colIndex) {
                currentColIndex = -1;
                return;
            }

            // Выделяем тенью ячейки нового выбранного столбца
            currentColIndex = colIndex;
            bodyRows.forEach(row => {
                const targetCell = row.children[colIndex];
                if (targetCell) {
                    targetCell.classList.add('column-shadow');
                }
            });
        });
    });

    // 3. Отображение содержимого <aside> во всплывающем окне при нажатии
    const asideBlocks = document.querySelectorAll('aside');
    asideBlocks.forEach(aside => {
        aside.addEventListener('click', () => {
            alert(aside.innerText.trim());
        });
    });

    // 4. Обработка нажатий кнопок сброса и отправки опросной формы
    const form = document.getElementById('feedback-form');
    const inputs = form.querySelectorAll('input[type="text"], input[type="email"], textarea');

    // Функция изменения фона всех полей формы на 1 секунду (!important переопределяет стили Bootstrap)
    function highlightFieldsForOneSecond(color) {
        inputs.forEach(field => {
            field.style.setProperty('background-color', color, 'important');
        });
        setTimeout(() => {
            inputs.forEach(field => {
                field.style.removeProperty('background-color');
            });
        }, 1000);
    }

    // Кнопка сброса (<input type="reset">)
    form.addEventListener('reset', (event) => {
        const confirmed = confirm('Вы действительно хотите сбросить введённые данные?');
        if (confirmed) {
            // Сброс произойдёт автоматически, подсвечиваем поля красным на 1 секунду
            highlightFieldsForOneSecond('#f8d7da');
        } else {
            // Отменяем сброс и подсвечиваем поля зелёным на 1 секунду
            event.preventDefault();
            highlightFieldsForOneSecond('#d4edda');
        }
    });

    // Кнопка отправки (<input type="submit">)
    form.addEventListener('submit', (event) => {
        // Предотвращаем реальную отправку формы
        event.preventDefault();

        // Меняем фон каждого поля на синий на 1 секунду
        highlightFieldsForOneSecond('#cce5ff');

        // После 1 секунды выводим информационное окно
        setTimeout(() => {
            alert('Данные формы успешно отправлены!');
        }, 1000);
    });
});
