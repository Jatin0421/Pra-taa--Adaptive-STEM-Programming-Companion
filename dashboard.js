const session = checkAuth();
if (!session) {
    window.location.href = 'index.html';
}

const userData = getUserData(session.email);
const learningState = getLearningState(session.email);

document.getElementById('studentName').textContent = userData.name;
document.getElementById('studentGrade').textContent = userData.grade;
document.getElementById('studentLevel').textContent = learningState.level;
document.getElementById('studentAccuracy').textContent = learningState.accuracy + '%';
document.getElementById('studentDifficulty').textContent =
    learningState.difficulty.charAt(0).toUpperCase() + learningState.difficulty.slice(1);

const progressValue = Math.min((learningState.correctAnswers * 10), 100);
document.getElementById('progressFill').style.width = progressValue + '%';
document.getElementById('progressText').textContent = progressValue + '%';

document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem('session');
    window.location.href = 'index.html';
});

const subjectCards = document.querySelectorAll('.subject-card');
subjectCards.forEach(card => {
    card.addEventListener('click', () => {
        const subject = card.getAttribute('data-subject');
        window.location.href = `quiz.html?subject=${subject}`;
    });
});
