const USERS_KEY = 'registered_users';

function getUsers() {
  const data = localStorage.getItem(USERS_KEY);
  return data ? JSON.parse(data) : [];
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// ---- SIGNUP ----
const signupForm = document.getElementById('signupForm');
if (signupForm) {
  signupForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const username = document.getElementById('username').value.trim();
    const email    = document.getElementById('email').value.trim().toLowerCase();
    const password = document.getElementById('password').value;

    const users = getUsers();

    const alreadyExists = users.find(
      u => u.username.toLowerCase() === username.toLowerCase() || u.email === email
    );

    if (alreadyExists) {
      alert('❌Username / Email already taken!.');
      return;
    }

    users.push({ username, email, password });
    saveUsers(users);

    alert('✅ Account successfully created! Click login.');
    signupForm.reset();
    // Redirect karna ho to neeche wali line uncomment karo:
    // window.location.href = 'login.html';
  });
}

// ---- LOGIN ----
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const identifier = document.getElementById('identifier').value.trim().toLowerCase();
    const password   = document.getElementById('password').value;

    const users = getUsers();

    const user = users.find(
      u => (u.username.toLowerCase() === identifier || u.email === identifier)
           && u.password === password
    );

    if (user) {
      alert(`✅ Welcome back, ${user.username}! Login successful.`);
      // Redirect karna ho to neeche wali line uncomment karo:
      // window.location.href = 'dashboard.html';
    } else {
      alert('❌ Invalid credentials! Please check your Username/Email and Password.');
    }
  });
}
