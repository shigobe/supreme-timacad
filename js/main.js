// ============================================
// 1. СЛАЙД-ШОУ
// ============================================
let slideIndex = 1;
let slideTimer;

function showSlides(n) {
    let slides = document.getElementsByClassName("slide");
    let dots = document.getElementsByClassName("dot");

    if (n > slides.length) slideIndex = 1;
    if (n < 1) slideIndex = slides.length;

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    for (let i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }

    slides[slideIndex - 1].style.display = "block";
    dots[slideIndex - 1].className += " active";
}

function changeSlide(n) {
    clearInterval(slideTimer);
    showSlides(slideIndex += n);
    startAutoSlide();
}

function currentSlide(n) {
    clearInterval(slideTimer);
    showSlides(slideIndex = n);
    startAutoSlide();
}

function startAutoSlide() {
    slideTimer = setInterval(() => {
        showSlides(slideIndex += 1);
    }, 4000);
}

$(document).ready(function() {
    if (document.querySelector('.slide')) {
        showSlides(slideIndex);
        startAutoSlide();
    }
});

// ============================================
// 2. ПРИВЕТСТВИЕ ПО ВРЕМЕНИ СУТОК
// ============================================
function getGreeting() {
    const now = new Date();
    const hour = now.getHours();
    let timeText;

    if (hour >= 5 && hour < 12) {
        timeText = "Доброе утро";
    } else if (hour >= 12 && hour < 17) {
        timeText = "Добрый день";
    } else if (hour >= 17 && hour < 22) {
        timeText = "Добрый вечер";
    } else {
        timeText = "Доброй ночи";
    }

    return timeText + ", первокурсник! Добро пожаловать в кампус Тимирязевки!";
}

$(document).ready(function() {
    const greetingBlock = document.getElementById('greetingBlock');
    if (greetingBlock) {
        greetingBlock.innerHTML = getGreeting();
    }
});

// ============================================
// 3. АНИМАЦИЯ ПРИ СКРОЛЛЕ
// ============================================
function onEntry(entry) {
    entry.forEach(change => {
        if (change.isIntersecting) {
            change.target.classList.add('show');
        }
    });
}

const observer = new IntersectionObserver(onEntry, {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
});

$(document).ready(function() {
    document.querySelectorAll('.anim-item').forEach(el => {
        observer.observe(el);
    });
});

// ============================================
// 4. ВСПЛЫВАЮЩЕЕ ОКНО (ПОПАП)
// ============================================
function openPopup() {
    document.getElementById('popup').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closePopup() {
    document.getElementById('popup').classList.remove('active');
    document.body.style.overflow = 'auto';
}

$(document).ready(function() {
    const popup = document.getElementById('popup');
    if (popup) {
        popup.addEventListener('click', function(e) {
            if (e.target === this) {
                closePopup();
            }
        });
    }

    const subscribeForm = document.getElementById('subscribeForm');
    if (subscribeForm) {
        subscribeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            if (email) {
                alert('Спасибо за подписку, ' + email + '! Мы будем присылать вам новости кампуса.');
                closePopup();
                this.querySelector('input[type="email"]').value = '';
            }
        });
    }
});

// ============================================
// 5. БУРГЕР-МЕНЮ
// ============================================
$(document).ready(function() {
    $('.burger').click(function() {
        $('.nav-list').toggleClass('active');
    });

    $('.nav-list a').click(function() {
        $('.nav-list').removeClass('active');
    });
});

// ============================================
// 6. ДАННЫЕ ПО ИНФРАСТРУКТУРЕ (РЕАЛЬНЫЕ ОБЪЕКТЫ)
// ============================================
const infrastructureData = [{
        name: "Главный учебный корпус",
        description: "Основное здание университета. Здесь проходят лекции и семинары по большинству направлений.",
        image: "./images/main-building.jpg",
        address: "ул. Тимирязевская, д. 49"
    },
    {
        name: "Научная библиотека",
        description: "Одна из крупнейших сельскохозяйственных библиотек России. Более 1 млн книг, доступ к электронным ресурсам.",
        image: "./images/library.jpg",
        address: "ул. Тимирязевская, д. 47"
    },
    {
        name: "Спортивный комплекс",
        description: "Современный комплекс с бассейном, тренажёрным залом, залами для игровых видов спорта и единоборств.",
        image: "./images/sport.jpg",
        address: "ул. Прянишникова, д. 2"
    },
    {
        name: "Общежитие №1",
        description: "Блочного типа, рассчитано на 450 мест. Рядом — столовая и учебные корпуса.",
        image: "./images/dorm1.jpg",
        address: "ул. Тимирязевская, д. 51"
    },
    {
        name: "Общежитие №3",
        description: "Коридорного типа, 350 мест. В шаговой доступности — спортивный комплекс и парк.",
        image: "./images/dorm3.jpg",
        address: "ул. Прянишникова, д. 6"
    },
    {
        name: "Столовая №2",
        description: "Одна из самых популярных столовых кампуса. Вкусная и недорогая еда для студентов.",
        image: "./images/canteen.jpg",
        address: "ул. Прянишникова, д. 4"
    },
    {
        name: "Лабораторный корпус",
        description: "Здесь расположены научные лаборатории и исследовательские центры университета.",
        image: "./images/lab-building.jpg",
        address: "ул. Прянишникова, д. 3"
    },
    {
        name: "Учебный корпус №2",
        description: "Занятия по гуманитарным и экономическим дисциплинам.",
        image: "./images/building2.jpg",
        address: "ул. Прянишникова, д. 5"
    }
];

// Рендерим карточки на главной странице (первые 4)
$(document).ready(function() {
    const grid = document.getElementById('infraGrid');
    if (grid) {
        const previewData = infrastructureData.slice(0, 4);
        previewData.forEach(item => {
            const card = document.createElement('div');
            card.className = 'infra-card anim-item';
            card.innerHTML = `
                <img src="${item.image}" alt="${item.name}" 
                     onerror="this.style.display='none'">
                <div class="infra-card-body">
                    <h3>${item.name}</h3>
                    <p>${item.description}</p>
                    <div class="address">${item.address}</div>
                </div>
            `;
            grid.appendChild(card);
            observer.observe(card);
        });
    }

    const fullGrid = document.getElementById('infraGridFull');
    if (fullGrid) {
        infrastructureData.forEach(item => {
            const card = document.createElement('div');
            card.className = 'infra-card anim-item';
            card.innerHTML = `
                <img src="${item.image}" alt="${item.name}" 
                     onerror="this.style.display='none'">
                <div class="infra-card-body">
                    <h3>${item.name}</h3>
                    <p>${item.description}</p>
                    <div class="address">${item.address}</div>
                </div>
            `;
            fullGrid.appendChild(card);
            observer.observe(card);
        });
    }
});