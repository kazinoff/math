// Навігація між розділами
document.addEventListener('DOMContentLoaded', function() {
    // Плавна прокрутка для внутрішніх посилань
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Підсвічування поточної секції
    const sections = document.querySelectorAll('.content-section');
    const navLinks = document.querySelectorAll('.chapter-nav a');

    function highlightCurrentSection() {
        let current = '';
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', highlightCurrentSection);
});

// Калькулятор прогресій
function updateCalculator() {
    const type = document.getElementById('calcType').value;
    const label = document.getElementById('paramLabel');
    
    if (type === 'nth') {
        label.textContent = 'Різниця (d)/Знаменник (q):';
    } else if (type === 'sum') {
        label.textContent = 'Різниця (d)/Знаменник (q):';
    } else {
        label.textContent = 'Останній член:';
    }
    
    calculateProgression();
}

function calculateProgression() {
    const type = document.getElementById('calcType').value;
    const a1 = parseFloat(document.getElementById('calcA1').value) || 1;
    const param = parseFloat(document.getElementById('calcParam').value) || 1;
    const n = parseInt(document.getElementById('calcN').value) || 1;

    let result = '';

    if (type === 'nth') {
        const progressionType = document.getElementById('progressionType')?.value || 'arithmetic';
        if (progressionType === 'arithmetic') {
            const an = a1 + (n - 1) * param;
            result = `<strong>aₙ = ${a1} + (${n} - 1) × ${param} = ${an}</strong>`;
        } else {
            const bn = a1 * Math.pow(param, n - 1);
            result = `<strong>bₙ = ${a1} × ${param}<sup>${n-1}</sup> = ${bn}</strong>`;
        }
    } else if (type === 'sum') {
        const progressionType = document.getElementById('progressionType')?.value || 'arithmetic';
        if (progressionType === 'arithmetic') {
            const an = a1 + (n - 1) * param;
            const sn = n * (a1 + an) / 2;
            result = `<strong>Sₙ = ${n}/2 × (${a1} + ${an}) = ${sn}</strong>`;
        } else {
            const sn = a1 * (Math.pow(param, n) - 1) / (param - 1);
            result = `<strong>Sₙ = ${a1} × (${param}<sup>${n}</sup> - 1)/(${param} - 1) = ${sn}</strong>`;
        }
    } else {
        const progressionType = document.getElementById('progressionType')?.value || 'arithmetic';
        if (progressionType === 'arithmetic') {
            const d = (param - a1) / (n - 1);
            result = `<strong>d = (${param} - ${a1})/(${n} - 1) = ${d}</strong>`;
        } else {
            const q = Math.pow(param / a1, 1 / (n - 1));
            result = `<strong>q = (${param}/${a1})<sup>1/${n-1}</sup> = ${q.toFixed(4)}</strong>`;
        }
    }

    document.getElementById('calcResult').innerHTML = result;
}

// Ініціалізація калькулятора
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('calcType')) {
        updateCalculator();
    }
});