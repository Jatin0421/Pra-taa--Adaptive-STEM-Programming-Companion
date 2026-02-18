const session = checkAuth();
if (!session) {
    window.location.href = 'index.html';
}

const urlParams = new URLSearchParams(window.location.search);
const currentSubject = urlParams.get('subject');

if (!currentSubject || !questionBank[currentSubject]) {
    window.location.href = 'dashboard.html';
}

let learningState = getLearningState(session.email);
let currentQuestion = null;
let selectedOption = null;
let questionCount = 0;

document.getElementById('quizSubject').textContent =
    currentSubject.charAt(0).toUpperCase() + currentSubject.slice(1);

function updateUI() {
    document.getElementById('difficultyBadge').textContent =
        learningState.difficulty.charAt(0).toUpperCase() + learningState.difficulty.slice(1);
    document.getElementById('correctCount').textContent = learningState.correctAnswers;
    document.getElementById('wrongCount').textContent = learningState.wrongAnswers;
    document.getElementById('accuracyDisplay').textContent = learningState.accuracy + '%';
    document.getElementById('questionCounter').textContent = `Question ${questionCount + 1}`;
}

function loadQuestion() {
    const questions = questionBank[currentSubject][learningState.difficulty];
    if (!questions || questions.length === 0) {
        alert('No questions available for this difficulty level.');
        window.location.href = 'dashboard.html';
        return;
    }

    currentQuestion = questions[Math.floor(Math.random() * questions.length)];
    selectedOption = null;

    document.getElementById('questionText').textContent = currentQuestion.question;

    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';

    currentQuestion.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.textContent = option;
        optionDiv.addEventListener('click', () => selectOption(index, optionDiv));
        optionsContainer.appendChild(optionDiv);
    });

    document.getElementById('feedbackSection').style.display = 'none';
    document.getElementById('submitBtn').style.display = 'inline-block';
    document.getElementById('nextBtn').style.display = 'none';

    questionCount++;
    updateUI();
}

function selectOption(index, element) {
    document.querySelectorAll('.option').forEach(opt => opt.classList.remove('selected'));
    element.classList.add('selected');
    selectedOption = index;
}

function submitAnswer() {
    if (selectedOption === null) {
        alert('Please select an answer');
        return;
    }

    const isCorrect = selectedOption === currentQuestion.correct;

    if (isCorrect) {
        learningState.correctAnswers++;
    } else {
        learningState.wrongAnswers++;
    }

    learningState.accuracy = calculateAccuracy(learningState.correctAnswers, learningState.wrongAnswers);
    learningState.level = calculateLevel(learningState.correctAnswers);
    learningState.difficulty = updateDifficulty(learningState.difficulty, isCorrect);

    learningState.history.push({
        subject: currentSubject,
        question: currentQuestion.question,
        correct: isCorrect,
        timestamp: new Date().toISOString()
    });

    saveLearningState(session.email, learningState);

    showFeedback(isCorrect);
}

function showFeedback(isCorrect) {
    const options = document.querySelectorAll('.option');
    options.forEach((opt, index) => {
        opt.style.pointerEvents = 'none';
        if (index === currentQuestion.correct) {
            opt.classList.add('correct');
        } else if (index === selectedOption && !isCorrect) {
            opt.classList.add('wrong');
        }
    });

    const feedbackSection = document.getElementById('feedbackSection');
    const feedbackMessage = document.getElementById('feedbackMessage');
    const explanation = document.getElementById('explanation');

    feedbackSection.style.display = 'block';

    if (isCorrect) {
        feedbackMessage.textContent = 'Correct!';
        feedbackMessage.className = 'feedback-message correct';
    } else {
        feedbackMessage.textContent = 'Incorrect';
        feedbackMessage.className = 'feedback-message incorrect';
    }

    explanation.textContent = currentQuestion.explanation;

    document.getElementById('submitBtn').style.display = 'none';
    document.getElementById('nextBtn').style.display = 'inline-block';

    updateUI();
}

function skipQuestion() {
    loadQuestion();
}

document.getElementById('submitBtn').addEventListener('click', submitAnswer);
document.getElementById('nextBtn').addEventListener('click', loadQuestion);
document.getElementById('skipBtn').addEventListener('click', skipQuestion);

loadQuestion();
