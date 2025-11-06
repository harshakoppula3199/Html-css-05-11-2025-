// auth.js - Simple localStorage-based registration and login

// Hash password using SHA-256 for basic protection
async function hashPassword(password) {
  const data = new TextEncoder().encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

function getUsers() {
  return JSON.parse(localStorage.getItem('users') || '[]');
}
function saveUsers(users) {
  localStorage.setItem('users', JSON.stringify(users));
}
function getCurrentUser() {
  return JSON.parse(localStorage.getItem('currentUser') || 'null');
}
function logoutUser() {
  localStorage.removeItem('currentUser');
  window.location.href = "login.html";
}

async function registerUser(name, email, password) {
  const users = getUsers();
  if (users.some(u => u.email === email)) {
    alert("Email already registered!");
    return;
  }
  const passwordHash = await hashPassword(password);
  users.push({ name, email, passwordHash });
  saveUsers(users);
  alert("Registration successful! Please login.");
  window.location.href = "login.html";
}

async function loginUser(email, password) {
  const users = getUsers();
  const passwordHash = await hashPassword(password);
  const user = users.find(u => u.email === email && u.passwordHash === passwordHash);
  if (!user) {
    alert("Invalid credentials!");
    return;
  }
  localStorage.setItem('currentUser', JSON.stringify(user));
  window.location.href = "index.html";
}

function protectPage() {
  if (!getCurrentUser()) {
    window.location.href = "login.html";
  }
}

window.auth = { registerUser, loginUser, getCurrentUser, logoutUser, protectPage };
