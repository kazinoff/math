// Основний JavaScript файл
document.addEventListener('DOMContentLoaded', function() {
    // Плавна прокрутка для навігації
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Анімація карток при скролі
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Спостерігаємо за картками розділів
    document.querySelectorAll('.chapter-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });

    // Обробка кліків по карткам
    document.querySelectorAll('.chapter-card:not(.coming-soon)').forEach(card => {
        card.addEventListener('click', function(e) {
            if (!e.target.closest('.chapter-link')) {
                const link = this.querySelector('.chapter-link');
                if (link) {
                    window.location.href = link.href;
                }
            }
        });
    });

    // Додаємо клас активного пункту меню при скролі
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', function() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Додаємо інтерактивність карткам
    document.querySelectorAll('.chapter-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (!this.classList.contains('coming-soon')) {
                this.style.cursor = 'pointer';
            }
        });
    });

    // Кнопка "Наверх" для всіх сторінок
    function initBackToTop() {
        const backToTopBtn = document.getElementById('backToTop');
        if (!backToTopBtn) return;
        
        function toggleBackToTop() {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        }
        
        function scrollToTop() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
        
        backToTopBtn.addEventListener('click', scrollToTop);
        window.addEventListener('scroll', toggleBackToTop);
    }

    initBackToTop();

    // Функція для перетворення звичайних дробів у класичне ділення
    function formatDivision(text) {
        return text.replace(/(\d+)\/(\d+)/g, 
            '<span class="division"><span class="numerator">$1</span><span class="denominator">$2</span></span>'
        );
    }

    // Функція для організації розташування елементів у завданнях
    function organizeExerciseLayout() {
        const exercises = document.querySelectorAll('.exercise');
        
        exercises.forEach(exercise => {
            // Знаходимо всі елементи всередині завдання
            const number = exercise.querySelector('.exercise-number');
            const textElements = exercise.querySelectorAll(':not(.exercise-number):not(.exercise-difficulty)');
            const difficulty = exercise.querySelector('.exercise-difficulty');
            
            if (number && difficulty && textElements.length > 0) {
                // Створюємо контейнер для впорядкованого відображення
                const contentContainer = document.createElement('div');
                contentContainer.className = 'exercise-content';
                
                // Створюємо контейнер для тексту
                const textContainer = document.createElement('div');
                textContainer.className = 'exercise-text-container';
                textContainer.style.flex = '1';
                
                // Переміщуємо всі текстові елементи (крім номера та складності) в новий контейнер
                textElements.forEach(element => {
                    if (!element.classList.contains('exercise-difficulty') && 
                        !element.classList.contains('exercise-number')) {
                        textContainer.appendChild(element.cloneNode(true));
                        element.remove();
                    }
                });
                
                // Додаємо елементи в правильному порядку
                contentContainer.appendChild(textContainer);
                contentContainer.appendChild(difficulty.cloneNode(true));
                exercise.removeChild(difficulty);
                
                // Вставляємо контейнер після номера
                number.parentNode.insertBefore(contentContainer, number.nextSibling);
            }
        });
    }

    // Застосувати до всіх формул при завантаженні
    function initDivisionFormatting() {
        // Форматуємо всі формули
        const formulas = document.querySelectorAll('.math-formula');
        formulas.forEach(formula => {
            formula.innerHTML = formatDivision(formula.innerHTML);
        });
        
        // Форматуємо приклади та вправи
        const examples = document.querySelectorAll('.example, .exercise, .exercise-solution, .answer-box, .definition-box');
        examples.forEach(element => {
            element.innerHTML = formatDivision(element.innerHTML);
        });

        // Форматуємо домашні завдання та завдання на уроці
        const homeworkExercises = document.querySelectorAll('.homework-exercise .exercise-text');
        homeworkExercises.forEach(element => {
            element.innerHTML = formatDivision(element.innerHTML);
        });

        const classExercises = document.querySelectorAll('.exercise');
        classExercises.forEach(element => {
            element.innerHTML = formatDivision(element.innerHTML);
        });

        // Форматуємо текст у всіх контейнерах з контентом
        const contentContainers = document.querySelectorAll('.chapter-content p, .chapter-content li, .chapter-content td, .chapter-content th');
        contentContainers.forEach(element => {
            element.innerHTML = formatDivision(element.innerHTML);
        });

        // ВИКЛИК НОВОЇ ФУНКЦІЇ ДЛЯ ОРГАНІЗАЦІЇ РОЗТАШУВАННЯ
        organizeExerciseLayout();
    }

    initDivisionFormatting();

    console.log('📚 Математичний підручник завантажено успішно!');
});

// Утиліти
const Utils = {
    // Форматування часу
    formatTime(minutes) {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        if (hours > 0) {
            return `${hours} год ${mins} хв`;
        }
        return `${mins} хв`;
    },

    // Локалізація дати
    formatDate(date) {
        return new Date(date).toLocaleDateString('uk-UA', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    },

    // Математичні утиліти
    solveQuadratic(a, b, c) {
        const discriminant = b * b - 4 * a * c;
        if (discriminant < 0) return null;
        
        const x1 = (-b + Math.sqrt(discriminant)) / (2 * a);
        const x2 = (-b - Math.sqrt(discriminant)) / (2 * a);
        
        return { x1, x2 };
    },

    // Прогресії
    arithmeticNth(a1, d, n) {
        return a1 + (n - 1) * d;
    },

    arithmeticSum(a1, an, n) {
        return (n * (a1 + an)) / 2;
    },

    geometricNth(b1, q, n) {
        return b1 * Math.pow(q, n - 1);
    },

    geometricSum(b1, q, n) {
        if (q === 1) return b1 * n;
        return b1 * (Math.pow(q, n) - 1) / (q - 1);
    }
};

// Менеджер графіків
const GraphManager = {
    // Ініціалізація графіка параболи
    initParabolaChart() {
        const ctx = document.getElementById('parabolaChart');
        if (!ctx) return;
        
        this.parabolaChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: [],
                datasets: [{
                    label: 'Парабола',
                    data: [],
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: { title: { display: true, text: 'x' } },
                    y: { title: { display: true, text: 'y' } }
                }
            }
        });
        this.updateParabola();
    },

    // Оновлення параболи
    updateParabola() {
        if (!this.parabolaChart) return;
        
        const a = parseFloat(document.getElementById('parabolaA')?.value) || 1;
        const b = parseFloat(document.getElementById('parabolaB')?.value) || 0;
        const c = parseFloat(document.getElementById('parabolaC')?.value) || 0;

        const labels = [];
        const data = [];
        
        for (let x = -10; x <= 10; x += 0.5) {
            labels.push(x);
            data.push(a * x * x + b * x + c);
        }

        this.parabolaChart.data.labels = labels;
        this.parabolaChart.data.datasets[0].data = data;
        this.parabolaChart.data.datasets[0].label = `y = ${a}x² + ${b}x + ${c}`;
        this.parabolaChart.update();

        // Оновлення властивостей
        this.updateParabolaProperties(a, b, c);
    },

    // Оновлення властивостей параболи
    updateParabolaProperties(a, b, c) {
        const propertiesEl = document.getElementById('parabolaProperties');
        if (!propertiesEl) return;

        const x0 = -b / (2 * a);
        const y0 = a * x0 * x0 + b * x0 + c;
        const discriminant = b * b - 4 * a * c;
        
        let zeros = '';
        if (discriminant > 0) {
            const x1 = (-b + Math.sqrt(discriminant)) / (2 * a);
            const x2 = (-b - Math.sqrt(discriminant)) / (2 * a);
            zeros = `x₁ = ${x1.toFixed(2)}, x₂ = ${x2.toFixed(2)}`;
        } else if (discriminant === 0) {
            zeros = `x = ${x0.toFixed(2)}`;
        } else {
            zeros = 'Немає дійсних коренів';
        }

        propertiesEl.innerHTML = `
            <strong>Властивості параболи:</strong><br>
            • Вершина: (${x0.toFixed(2)}, ${y0.toFixed(2)})<br>
            • Нулі: ${zeros}<br>
            • Напрям гілок: ${a > 0 ? 'вгору' : 'вниз'}<br>
            • Дискримінант: ${discriminant.toFixed(2)}
        `;
    },

    // Ініціалізація графіка прогресій
    initProgressionChart() {
        const ctx = document.getElementById('progressionChart');
        if (!ctx) return;
        
        this.progressionChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: [],
                datasets: [{
                    label: 'Прогресія',
                    data: [],
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: { title: { display: true, text: 'Номер члена' } },
                    y: { title: { display: true, text: 'Значення' } }
                }
            }
        });
        this.updateProgressionChart();
    },

    // Оновлення графіка прогресій
    updateProgressionChart() {
        if (!this.progressionChart) return;

        const type = document.getElementById('progressionType')?.value || 'arithmetic';
        const a1 = parseFloat(document.getElementById('firstTerm')?.value) || 1;
        const d = parseFloat(document.getElementById('difference')?.value) || 1;
        const n = parseInt(document.getElementById('termsCount')?.value) || 10;

        const labels = [];
        const data = [];

        for (let i = 1; i <= n; i++) {
            labels.push(i);
            if (type === 'arithmetic') {
                data.push(a1 + (i - 1) * d);
            } else {
                data.push(a1 * Math.pow(d, i - 1));
            }
        }

        this.progressionChart.data.labels = labels;
        this.progressionChart.data.datasets[0].data = data;
        this.progressionChart.data.datasets[0].label = type === 'arithmetic' 
            ? `Арифметична: a₁=${a1}, d=${d}` 
            : `Геометрична: b₁=${a1}, q=${d}`;
        this.progressionChart.update();

        // Оновлення таблиці
        this.updateProgressionTable(type, a1, d, n, data);
    },

    // Оновлення таблиці прогресій
    updateProgressionTable(type, a1, d, n, data) {
        const tableEl = document.getElementById('progressionTable');
        if (!tableEl) return;

        let tableHTML = `
            <table>
                <tr>
                    <th>n</th>
                    <th>Значення</th>
                    <th>Формула</th>
                </tr>
        `;

        for (let i = 0; i < n; i++) {
            const value = data[i];
            let formula = '';
            
            if (type === 'arithmetic') {
                formula = `${a1} + ${i} × ${d} = ${value}`;
            } else {
                formula = `${a1} × ${d}<sup>${i}</sup> = ${value}`;
            }

            tableHTML += `
                <tr>
                    <td><strong>${i + 1}</strong></td>
                    <td><strong>${value}</strong></td>
                    <td>${formula}</td>
                </tr>
            `;
        }

        tableHTML += `</table>`;
        tableEl.innerHTML = tableHTML;
    }
};

// Ініціалізація при завантаженні
document.addEventListener('DOMContentLoaded', function() {
    // Ініціалізація графіків, якщо вони є на сторінці
    if (document.getElementById('parabolaChart')) {
        GraphManager.initParabolaChart();
    }
    
    if (document.getElementById('progressionChart')) {
        GraphManager.initProgressionChart();
    }
});

// Глобальний доступ
window.GraphManager = GraphManager;
window.Utils = Utils;