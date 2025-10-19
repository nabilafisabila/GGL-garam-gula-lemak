// Fungsi untuk animasi umum (jika diperlukan)
document.addEventListener('DOMContentLoaded', function() {
    // Fade-in animasi sudah di CSS, tambahkan logika lain jika perlu
});

// Data kuis
const quizData = [
    {
        question: "Apa yang dimaksud dengan GGL?",
        options: ["Gula, Garam, Lemak", "Gizi, Gerak, Lari", "Garam, Gula, Lembut"],
        answer: 0
    },
    // Tambahkan 4-9 soal lainnya sesuai tema
    {
        question: "Dampak berlebihan gula adalah?",
        options: ["Diabetes", "Kekurangan energi", "Kulit sehat"],
        answer: 0
    },
    // ... (total 5-10 soal)
];

let currentQuestion = 0;
let score = 0;

function loadQuiz() {
    const quizContainer = document.getElementById('quiz-container');
    if (currentQuestion < quizData.length) {
        const q = quizData[currentQuestion];
        quizContainer.innerHTML = `
            <h3>${q.question}</h3>
            ${q.options.map((opt, i) => `<div class="form-check">
                <input class="form-check-input" type="radio" name="answer" value="${i}">
                <label class="form-check-label">${opt}</label>
            </div>`).join('')}
        `;
        document.getElementById('submit-btn').style.display = 'block';
    } else {
        showResult();
    }
}

function showResult() {
    const resultDiv = document.getElementById('result');
    const percentage = (score / quizData.length) * 100;
    let message = percentage >= 80 ? "Hebat! Kamu paham tentang GGL 🎉" : "Coba lagi, pelajari lebih lanjut!";
    resultDiv.innerHTML = `<h4>Nilaimu: ${percentage}% - ${message}</h4>`;
    document.getElementById('submit-btn').style.display = 'none';
}

document.getElementById('submit-btn').addEventListener('click', function() {
    const selected = document.querySelector('input[name="answer"]:checked');
    if (selected) {
        if (parseInt(selected.value) === quizData[currentQuestion].answer) {
            score++;
        }
        currentQuestion++;
        loadQuiz();
    }
});

// Load kuis jika di halaman kuis
if (document.getElementById('quiz-container')) {
    loadQuiz();
}
