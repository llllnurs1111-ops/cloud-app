const rules = [
  { test: p => p.length >= 12, tip: "Сделайте не менее 12 символов" },
  { test: p => /[a-zа-яё]/.test(p), tip: "Добавьте строчные буквы" },
  { test: p => /[A-ZА-ЯЁ]/.test(p), tip: "Добавьте заглавные буквы" },
  { test: p => /[0-9]/.test(p), tip: "Добавьте цифры" },
  { test: p => /[^A-Za-zА-Яа-яЁё0-9]/.test(p), tip: "Добавьте спецсимволы" }
];

const passwordInput = document.getElementById("password");
const showPassword = document.getElementById("showPassword");
const result = document.getElementById("result");
const lengthOutput = document.getElementById("length");
const tips = document.getElementById("tips");

showPassword.addEventListener("change", () => {
  passwordInput.type = showPassword.checked ? "text" : "password";
});

document.getElementById("check").addEventListener("click", () => {
  const password = passwordInput.value;
  const popularPasswords = ["123456", "qwerty", "password"];

  lengthOutput.textContent = "Длина пароля: " + password.length + " символов";

  if (popularPasswords.includes(password.toLowerCase())) {
    result.textContent = "Очень популярный пароль";
    result.style.color = "red";
    tips.innerHTML = "<li>Не используйте распространённые пароли.</li>";
    return;
  }

  const failed = rules.filter(rule => !rule.test(password));
  const score = rules.length - failed.length;

  if (password.length === 0) {
    result.textContent = "Введите тестовый пароль";
    result.style.color = "#b45309";
  } else if (score <= 2) {
    result.textContent = "Слабый пароль";
    result.style.color = "red";
  } else if (score <= 4) {
    result.textContent = "Средний пароль";
    result.style.color = "orange";
  } else {
    result.textContent = "Надёжный пароль";
    result.style.color = "green";
  }

  tips.innerHTML = failed.map(rule => "<li>" + rule.tip + "</li>").join("");
});
