
let currentUser = null;

function openAuth(type) {
    document.getElementById('authOverlay').style.display = 'flex';
    switchTab(type);
}

function closeAuth() {
    document.getElementById('authOverlay').style.display = 'none';
}

function switchTab(type) {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const loginTab = document.querySelector('.tab:nth-child(1)');
    const signupTab = document.querySelector('.tab:nth-child(2)');

    if (type === 'login') {
        loginForm.style.display = 'block';
        signupForm.style.display = 'none';
        loginTab.classList.add('active');
        signupTab.classList.remove('active');
    } else {
        loginForm.style.display = 'none';
        signupForm.style.display = 'block';
        loginTab.classList.remove('active');
        signupTab.classList.add('active');
    }
}

document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Simulate login
    if (email && password) {
        currentUser = { email: email, name: email.split('@')[0] };
        showWelcome();
        closeAuth();
    }
});

document.getElementById('signupForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;
    
    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }
    
    if (name && email && password) {
        currentUser = { email, name };
        showWelcome();
        closeAuth();
    }
});

function showWelcome() {
    document.getElementById('welcomeText').textContent = `Welcome, ${currentUser.name}!`;
    document.getElementById('userWelcome').style.display = 'flex';
}

function logout() {
    currentUser = null;
    document.getElementById('userWelcome').style.display = 'none';
}

// Close overlay when clicking outside
document.getElementById('authOverlay').addEventListener('click', function(e) {
    if (e.target === this) {
        closeAuth();
    }
});

// Enter key to submit
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        const activeForm = document.querySelector('.auth-form');
        if (activeForm) {
            activeForm.querySelector('.auth-btn').click();
        }
    }
});
