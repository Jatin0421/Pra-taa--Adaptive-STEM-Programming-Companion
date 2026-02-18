const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const errorMessage = document.getElementById('errorMessage');

if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            localStorage.setItem('session', JSON.stringify({ email: user.email, name: user.name }));
            window.location.href = 'dashboard.html';
        } else {
            errorMessage.textContent = 'Invalid email or password';
            errorMessage.style.display = 'block';
        }
    });
}

if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const grade = document.getElementById('grade').value;

        const users = JSON.parse(localStorage.getItem('users') || '[]');

        if (users.find(u => u.email === email)) {
            errorMessage.textContent = 'Email already registered';
            errorMessage.style.display = 'block';
            return;
        }

        users.push({ name, email, password, grade });
        localStorage.setItem('users', JSON.stringify(users));

        errorMessage.style.display = 'none';
        alert('Account created successfully! Please login.');
        window.location.href = 'index.html';
    });
}
