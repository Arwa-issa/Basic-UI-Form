const STORAGE_KEY = 'intent3d_user';
const form = document.getElementById('userForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const optionSelect = document.getElementById('optionSelect');
const editBtn = document.getElementById('editBtn');

// ===== Toast =====
const toastContainer = document.getElementById('toast-container');
function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast-${type}`;
  toast.textContent = message;
  toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// ===== Validation =====
function validateName(name) {
  return /^[A-Za-z\s]{3,}$/.test(name);
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ✅ تعديل التحقق من الباسورد
function validatePassword(password) {
  // لازم يحتوي على حرف واحد على الأقل + رقم واحد على الأقل
  // ويكون الطول من 8 إلى 16
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d!@#$%^&*()_+\-=]{8,16}$/;
  return passwordRegex.test(password);
}

function validateOption(option) {
  return option.trim() !== '';
}

// ===== Save / Load =====
function saveToLocal(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function loadFromLocal() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : null;
}

// ===== Edit button =====
editBtn.addEventListener('click', () => {
  const saved = loadFromLocal();
  if (saved) {
    nameInput.value = saved.name;
    emailInput.value = saved.email;
    passwordInput.value = saved.password;
    optionSelect.value = saved.option;
    showToast('Loaded saved data ✅', 'success');
  } else {
    showToast('No saved data found ❌', 'error');
  }
});

// ===== Submit =====
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();
  const option = optionSelect.value;

  if (!validateName(name)) return showToast('❌ Invalid name', 'error');
  if (!validateEmail(email)) return showToast('❌ Invalid email', 'error');
  if (!validatePassword(password))
    return showToast('❌ Password must be 8–16 characters and include both letters and numbers.', 'error');
  if (!validateOption(option)) return showToast('❌ Choose an option', 'error');

  const user = { name, email, password, option };
  saveToLocal(user);

  showToast('✅ Data saved successfully!', 'success');
  form.reset();
});
