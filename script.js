const quizData = [
    {
        category: "Space",
        questions: [
            { q: "Which planet is known as the Red Planet?", a: ["Mars", "Venus", "Jupiter"], correct: 0 },
            { q: "What is the largest planet?", a: ["Earth", "Saturn", "Jupiter"], correct: 2 },
            { q: "What is the closest planet to the Sun?", a: ["Mercury", "Venus", "Earth"], correct: 0 },
            { q: "What galaxy is Earth located in?", a: ["Andromeda", "Milky Way", "Sombrero"], correct: 1 },
            { q: "Who was the first person to walk on the moon?", a: ["Yuri Gagarin", "Buzz Aldrin", "Neil Armstrong"], correct: 2 },
            { q: "What is the hottest planet in our solar system?", a: ["Mercury", "Venus", "Mars"], correct: 1 },
            { q: "What is the name of the first artificial Earth satellite?", a: ["Sputnik 1", "Apollo 11", "Voyager 1"], correct: 0 },
            { q: "How many moons does Mars have?", a: ["1", "2", "4"], correct: 1 },
            { q: "What is the Great Red Spot on Jupiter?", a: ["A giant storm", "A massive crater", "A volcanic eruption"], correct: 0 },
            { q: "What force keeps the planets in orbit around the Sun?", a: ["Magnetism", "Gravity", "Friction"], correct: 1 }
        ]
    },
    {
        category: "Tech",
        questions: [
            { q: "Who founded Apple?", a: ["Gates", "Jobs", "Zuck"], correct: 1 },
            { q: "What does HTML stand for?", a: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language"], correct: 0 },
            { q: "Which company developed the Android operating system?", a: ["Apple", "Microsoft", "Google"], correct: 2 },
            { q: "What does CPU stand for?", a: ["Central Process Unit", "Computer Personal Unit", "Central Processing Unit"], correct: 2 },
            { q: "Who is the CEO of Tesla?", a: ["Jeff Bezos", "Elon Musk", "Bill Gates"], correct: 1 },
            { q: "What was the first commercially successful video game?", a: ["Pac-Man", "Pong", "Tetris"], correct: 1 },
            { q: "What does HTTP stand for?", a: ["HyperText Transfer Protocol", "HyperText Transmission Protocol", "Hyperlink Transfer Technology"], correct: 0 },
            { q: "Which programming language is known as the 'mother of all languages'?", a: ["Python", "C", "Java"], correct: 1 },
            { q: "What year was the first iPhone released?", a: ["2005", "2007", "2009"], correct: 1 },
            { q: "Which company acquired GitHub in 2018?", a: ["Google", "Amazon", "Microsoft"], correct: 2 }
        ]
    },
    {
        category: "History",
        questions: [
            { q: "Who was the first President of the United States?", a: ["Thomas Jefferson", "Abraham Lincoln", "George Washington"], correct: 2 },
            { q: "In which year did World War II end?", a: ["1945", "1939", "1918"], correct: 0 },
            { q: "Who painted the Mona Lisa?", a: ["Vincent van Gogh", "Leonardo da Vinci", "Pablo Picasso"], correct: 1 },
            { q: "What ancient civilization built the Machu Picchu?", a: ["Maya", "Inca", "Aztec"], correct: 1 },
            { q: "Who was the first female Prime Minister of the UK?", a: ["Margaret Thatcher", "Theresa May", "Queen Elizabeth II"], correct: 0 },
            { q: "In what year did the Titanic sink?", a: ["1912", "1905", "1920"], correct: 0 },
            { q: "Which empire was ruled by Julius Caesar?", a: ["Roman Empire", "Ottoman Empire", "British Empire"], correct: 0 },
            { q: "Who discovered penicillin?", a: ["Marie Curie", "Alexander Fleming", "Louis Pasteur"], correct: 1 },
            { q: "What was the name of the ship that brought the Pilgrims to America?", a: ["Santa Maria", "Mayflower", "Endeavour"], correct: 1 },
            { q: "Who was known as the 'Maid of Orléans'?", a: ["Catherine the Great", "Marie Antoinette", "Joan of Arc"], correct: 2 }
        ]
    },
    {
        category: "Geography",
        questions: [
            { q: "What is the capital of France?", a: ["Berlin", "Madrid", "Paris"], correct: 2 },
            { q: "Which is the longest river in the world?", a: ["Amazon", "Nile", "Yangtze"], correct: 1 },
            { q: "What is the largest ocean on Earth?", a: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean"], correct: 2 },
            { q: "Which country has the most population?", a: ["USA", "India", "China"], correct: 1 },
            { q: "What is the smallest country in the world?", a: ["Monaco", "Vatican City", "San Marino"], correct: 1 },
            { q: "Mount Everest is located in which mountain range?", a: ["Andes", "Alps", "Himalayas"], correct: 2 },
            { q: "Which continent is the Sahara Desert located on?", a: ["Asia", "Africa", "South America"], correct: 1 },
            { q: "What is the capital of Australia?", a: ["Sydney", "Melbourne", "Canberra"], correct: 2 },
            { q: "Which country is known as the Land of the Rising Sun?", a: ["China", "South Korea", "Japan"], correct: 2 },
            { q: "How many continents are there?", a: ["5", "6", "7"], correct: 2 }
        ]
    },
    {
        category: "Science",
        questions: [
            { q: "What is the chemical symbol for water?", a: ["H2O", "CO2", "O2"], correct: 0 },
            { q: "What gas do plants absorb from the atmosphere?", a: ["Oxygen", "Carbon Dioxide", "Nitrogen"], correct: 1 },
            { q: "What is the hardest natural substance on Earth?", a: ["Gold", "Iron", "Diamond"], correct: 2 },
            { q: "How many bones are in the adult human body?", a: ["206", "256", "300"], correct: 0 },
            { q: "What part of the cell is known as the powerhouse?", a: ["Nucleus", "Ribosome", "Mitochondria"], correct: 2 },
            { q: "What is the speed of light?", a: ["300,000 km/s", "150,000 km/s", "1,000,000 km/s"], correct: 0 },
            { q: "Which planet is known for its rings?", a: ["Jupiter", "Saturn", "Uranus"], correct: 1 },
            { q: "What is the main organ of the circulatory system?", a: ["Lungs", "Brain", "Heart"], correct: 2 },
            { q: "What process do plants use to make food?", a: ["Respiration", "Photosynthesis", "Digestion"], correct: 1 },
            { q: "What is the closest star to Earth?", a: ["Sirius", "Alpha Centauri", "The Sun"], correct: 2 }
        ]
    }
];

let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let timerInterval;
let timeLeft = 60;
let currentCategoryIndex = 0;

// Initialize Categories
function init() {
    const list = document.getElementById('category-list');
    const highScore = localStorage.getItem('quiz-high-score') || 0;
    document.getElementById('high-score').innerText = highScore;

    list.innerHTML = '';
    quizData.forEach((cat, index) => {
        const btn = document.createElement('button');
        btn.className = 'btn btn-primary btn-lg btn-category';
        btn.innerText = cat.category;
        btn.onclick = () => startQuiz(index);
        list.appendChild(btn);
    });

    displayHistory();
}

function displayHistory() {
    const historyContainer = document.getElementById('history-container');
    const historyList = document.getElementById('history-list');
    const history = JSON.parse(localStorage.getItem('quiz-history')) || [];
    
    if (history.length > 0) {
        historyContainer.classList.remove('d-none');
        historyList.innerHTML = history.slice(-5).reverse().map(h => `<li class="list-group-item d-flex justify-content-between align-items-center border-bottom border-dark"><span><strong>${h.category}:</strong> ${h.score}/${h.total}</span> <span class="text-muted" style="font-size:0.8rem;">${h.date}</span></li>`).join('');
    } else {
        historyContainer.classList.add('d-none');
        historyList.innerHTML = '';
    }
}

function resetHistory() {
    localStorage.removeItem('quiz-history');
    localStorage.removeItem('quiz-high-score');
    document.getElementById('high-score').innerText = '0';
    displayHistory();
}

function startQuiz(index) {
    currentCategoryIndex = index;
    currentQuestions = quizData[index].questions;
    currentIndex = 0;
    score = 0;
    timeLeft = 60;
    document.getElementById('timer').innerText = `01:00`;
    clearInterval(timerInterval);
    timerInterval = setInterval(updateTimer, 1000);

    document.getElementById('home-screen').classList.add('d-none');
    document.getElementById('quiz-screen').classList.remove('d-none');
    showQuestion();
}

function updateTimer() {
    timeLeft--;
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    document.getElementById('timer').innerText = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    
    if (timeLeft <= 0) {
        clearInterval(timerInterval);
        showResults();
    }
}

function showQuestion() {
    const q = currentQuestions[currentIndex];
    document.getElementById('question-text').innerText = q.q;
    document.getElementById('progress').innerText = `Question ${currentIndex + 1}/${currentQuestions.length}`;

    const optionsDiv = document.getElementById('answer-options');
    optionsDiv.innerHTML = '';

    q.a.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = 'btn btn-outline-light btn-lg btn-option text-start';
        btn.innerText = opt;
        btn.onclick = () => handleAnswer(i);
        optionsDiv.appendChild(btn);
    });
}

function handleAnswer(selected) {
    if (selected === currentQuestions[currentIndex].correct) score++;

    currentIndex++;
    if (currentIndex < currentQuestions.length) {
        showQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    clearInterval(timerInterval);
    document.getElementById('quiz-screen').classList.add('d-none');
    document.getElementById('result-screen').classList.remove('d-none');
    document.getElementById('final-score').innerText = `${score}/${currentQuestions.length}`;

    // Track Progress
    const categoryName = quizData[currentCategoryIndex].category;
    let history = JSON.parse(localStorage.getItem('quiz-history')) || [];
    history.push({ score: score, total: currentQuestions.length, category: categoryName, date: new Date().toLocaleDateString() });
    localStorage.setItem('quiz-history', JSON.stringify(history));

    const saved = localStorage.getItem('quiz-high-score') || 0;
    if (score > saved) {
        localStorage.setItem('quiz-high-score', score);
    }
}

function resetQuiz() {
    location.reload();
}

init();