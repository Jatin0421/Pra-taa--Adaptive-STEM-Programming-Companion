function checkAuth() {
    const session = localStorage.getItem('session');
    if (!session) {
        window.location.href = 'index.html';
        return null;
    }
    return JSON.parse(session);
}

function getUserData(email) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    return users.find(user => user.email === email);
}

function updateUserData(email, updates) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(user => user.email === email);
    if (userIndex !== -1) {
        users[userIndex] = { ...users[userIndex], ...updates };
        localStorage.setItem('users', JSON.stringify(users));
        return users[userIndex];
    }
    return null;
}

function getLearningState(email) {
    const key = `learningState_${email}`;
    const defaultState = {
        correctAnswers: 0,
        wrongAnswers: 0,
        accuracy: 0,
        difficulty: 'easy',
        level: 1,
        history: [],
        subjectProgress: {}
    };
    const state = localStorage.getItem(key);
    return state ? JSON.parse(state) : defaultState;
}

function saveLearningState(email, state) {
    const key = `learningState_${email}`;
    localStorage.setItem(key, JSON.stringify(state));
}

function calculateLevel(correctAnswers) {
    return Math.floor(correctAnswers / 5) + 1;
}

function calculateAccuracy(correct, wrong) {
    const total = correct + wrong;
    if (total === 0) return 0;
    return Math.round((correct / total) * 100);
}

function updateDifficulty(currentDifficulty, isCorrect) {
    const levels = ['easy', 'medium', 'hard'];
    const currentIndex = levels.indexOf(currentDifficulty);

    if (isCorrect && currentIndex < 2) {
        return levels[currentIndex + 1];
    } else if (!isCorrect && currentIndex > 0) {
        return levels[currentIndex - 1];
    }
    return currentDifficulty;
}
