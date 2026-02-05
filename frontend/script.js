// Конфигурация API
let API_BASE_URL = "http://localhost:8000";

// Инициализация
document.addEventListener('DOMContentLoaded', function() {
    // Загружаем данные при старте
    loadSolvedTasks();
    loadProgrammingTime();
    updateStats();

    // Сохраняем URL из localStorage если есть
    const savedUrl = localStorage.getItem('apiUrl');
    if (savedUrl) {
        API_BASE_URL = savedUrl;
        document.getElementById('apiUrl').value = savedUrl;
    }
});

// Переключение вкладок
function switchTab(tabIndex) {
    // Убираем активный класс у всех вкладок и контента
    document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));

    // Добавляем активный класс выбранной вкладке и контенту
    document.querySelectorAll('.tab')[tabIndex].classList.add('active');
    document.querySelectorAll('.tab-content')[tabIndex].classList.add('active');
}

// Обновление URL API
function updateApiUrl() {
    const newUrl = document.getElementById('apiUrl').value.trim();
    if (newUrl) {
        API_BASE_URL = newUrl;
        localStorage.setItem('apiUrl', newUrl);
        showMessage('taskMessage', 'URL API обновлен!', 'success');
        refreshAllData();
    }
}

// Показать сообщение
function showMessage(elementId, text, type) {
    const element = document.getElementById(elementId);
    element.textContent = text;
    element.className = 'message ' + type;

    setTimeout(() => {
        element.style.display = 'none';
    }, 5000);
}

// Добавить решенную задачу
// Добавить решенную задачу
async function addSolvedTask() {
    const task = {
        name: document.getElementById('taskName').value,
        tag: document.getElementById('taskTag').value,
        minutes: parseInt(document.getElementById('taskTimeMinutes').value)  // Изменили time_minutes на minutes
    };

    // Валидация
    if (!task.name || !task.tag || !task.minutes || isNaN(task.minutes)) {
        showMessage('taskMessage', 'Заполните все обязательные поля корректно!', 'error');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/add_task`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(task)
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`HTTP ${response.status}: ${errorText}`);
        }

        const data = await response.json();

        // Очистка формы
        document.getElementById('taskName').value = '';
        document.getElementById('taskTag').value = '';
        document.getElementById('taskTimeMinutes').value = '';

        showMessage('taskMessage', `Задача добавлена! ID: ${data.id}`, 'success');

        // Обновляем данные
        loadSolvedTasks();
        updateStats();

    } catch (error) {
        console.error('Ошибка при добавлении задачи:', error);
        showMessage('taskMessage', `Ошибка: ${error.message}`, 'error');
    }
}

// Добавить время программирования
async function addProgrammingTime() {
    const timeData = {
        name: document.getElementById('programmingName').value,
        minutes: parseInt(document.getElementById('programmingMinutes').value),
        tag: document.getElementById('programmingTag').value
    };

    // Валидация
    if (!timeData.name || !timeData.tag || !timeData.minutes || isNaN(timeData.minutes)) {
        showMessage('timeMessage', 'Заполните все обязательные поля корректно!', 'error');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/add_programming`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(timeData)
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`HTTP ${response.status}: ${errorText}`);
        }

        const data = await response.json();

        // Очистка формы
        document.getElementById('programmingName').value = '';
        document.getElementById('programmingMinutes').value = '';
        document.getElementById('programmingTag').value = '';

        showMessage('timeMessage', `Время программирования добавлено! ID: ${data.id}`, 'success');

        // Обновляем данные
        loadProgrammingTime();
        updateStats();

    } catch (error) {
        console.error('Ошибка при добавлении времени программирования:', error);
        showMessage('timeMessage', `Ошибка: ${error.message}`, 'error');
    }
}

// Загрузить решенные задачи
// Загрузить решенные задачи
async function loadSolvedTasks() {
    try {
        const response = await fetch(`${API_BASE_URL}/get_tasks`);

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`HTTP ${response.status}: ${errorText}`);
        }

        const tasks = await response.json();
        const container = document.getElementById('tasksList');

        if (!tasks || tasks.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div>📁</div>
                    <p>Нет данных. Добавьте первую задачу!</p>
                </div>
            `;
            return;
        }

        // Сортируем по дате создания (новые сверху)
        tasks.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

        container.innerHTML = tasks.map(task => {
            // Разделяем тэги по запятой и создаем элементы для каждого
            const tags = task.tag ? task.tag.split(',').map(t => t.trim()).filter(t => t) : [];
            const tagsHtml = tags.map(tag => `<span class="tag">${tag}</span>`).join('');

            return `
                <div class="card">
                    <h3>${task.name}</h3>
                    <p><strong>Тэги:</strong> ${tagsHtml || 'нет тэгов'}</p>
                    <p><strong>Время решения:</strong> ${task.minutes} минут</p>  <!-- Изменили task.time_minutes на task.minutes -->
                    <p><small>Добавлено: ${new Date(task.created_at).toLocaleDateString('ru-RU')} ${new Date(task.created_at).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}</small></p>
                </div>
            `;
        }).join('');

    } catch (error) {
        console.error('Ошибка загрузки задач:', error);
        document.getElementById('tasksList').innerHTML = `
            <div class="empty-state">
                <div>❌</div>
                <p>Ошибка загрузки: ${error.message}</p>
                <p>Проверьте URL API и запущен ли бэкенд</p>
            </div>
        `;
    }
}

// Загрузить время программирования
async function loadProgrammingTime() {
    try {
        const response = await fetch(`${API_BASE_URL}/get_programming`);

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`HTTP ${response.status}: ${errorText}`);
        }

        const times = await response.json();
        const container = document.getElementById('timeList');

        if (!times || times.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div>⏰</div>
                    <p>Нет данных. Добавьте первое время программирования!</p>
                </div>
            `;
            return;
        }

        // Сортируем по дате (новые сверху)
        times.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

        container.innerHTML = times.map(time => {
            // Разделяем тэги по запятой и создаем элементы для каждого
            const tags = time.tag ? time.tag.split(',').map(t => t.trim()).filter(t => t) : [];
            const tagsHtml = tags.map(tag => `<span class="tag">${tag}</span>`).join('');

            return `
                <div class="card">
                    <h3>${time.name}</h3>
                    <p><strong>Тэги:</strong> ${tagsHtml || 'нет тэгов'}</p>
                    <p><strong>Время программирования:</strong> ${time.minutes} минут (${(time.minutes / 60).toFixed(1)} часов)</p>
                    <p><small>Добавлено: ${new Date(time.created_at).toLocaleDateString('ru-RU')} ${new Date(time.created_at).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}</small></p>
                </div>
            `;
        }).join('');

    } catch (error) {
        console.error('Ошибка загрузки времени программирования:', error);
        document.getElementById('timeList').innerHTML = `
            <div class="empty-state">
                <div>❌</div>
                <p>Ошибка загрузки: ${error.message}</p>
                <p>Проверьте URL API и запущен ли бэкенд</p>
            </div>
        `;
    }
}

// Обновить статистику
async function updateStats() {
    try {
        const [tasksResponse, timeResponse] = await Promise.all([
            fetch(`${API_BASE_URL}/get_tasks`).then(r => r.ok ? r.json() : []),
            fetch(`${API_BASE_URL}/get_programming`).then(r => r.ok ? r.json() : [])
        ]);

        const tasks = tasksResponse || [];
        const times = timeResponse || [];

        // Общее количество задач
        document.getElementById('tasksCount').textContent = tasks.length;

        // Общее время программирования в часах
        const totalProgrammingHours = Math.round(times.reduce((sum, t) => sum + t.minutes, 0) / 60);
        document.getElementById('timeCount').textContent = totalProgrammingHours;

        // Общее время (минуты): задачи + время программирования
        const totalTaskMinutes = tasks.reduce((sum, t) => sum + t.minutes, 0);
        const totalProgrammingMinutes = times.reduce((sum, t) => sum + t.minutes, 0);
        const totalAllMinutes = totalTaskMinutes + totalProgrammingMinutes;

        document.getElementById('totalTime').textContent = totalAllMinutes;

    } catch (error) {
        console.error('Ошибка загрузки статистики:', error);
    }
}

// Обновить все данные
function refreshAllData() {
    loadSolvedTasks();
    loadProgrammingTime();
    updateStats();
}

// Экспортируем функции для использования в консоли (если нужно)
window.switchTab = switchTab;
window.updateApiUrl = updateApiUrl;
window.addSolvedTask = addSolvedTask;
window.addProgrammingTime = addProgrammingTime;
window.loadSolvedTasks = loadSolvedTasks;
window.loadProgrammingTime = loadProgrammingTime;
window.refreshAllData = refreshAllData;
window.clearAllData = clearAllData;