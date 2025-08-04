function goToPasswordPage() {
  const username = document.getElementById("username").value.trim();
  if (username) {
    document.getElementById("userTitle").textContent = username;
    document.getElementById("formUsername").value = username;
    showPage("page2");
  }
}
function showPage(id) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}
const translations = {
  fr: {
    login_title: "Connexion",
    continue_btn: "Continuer",
    login_btn: "Connexion",
    forgot_password: "Mot de passe oublié ?",
    success_msg: "Connexion réussie !",
    reset_title: "Trop de tentatives",
    reset_msg: "Vous avez dépassé le nombre de tentatives.",
    reset_link: "Réinitialiser votre mot de passe"
  },
  en: {
    login_title: "Log In",
    continue_btn: "Continue",
    login_btn: "Log In",
    forgot_password: "Forgot password?",
    success_msg: "Login successful!",
    reset_title: "Too many attempts",
    reset_msg: "You have exceeded the number of attempts.",
    reset_link: "Reset your password"
  },
  es: {
    login_title: "Iniciar sesión",
    continue_btn: "Continuar",
    login_btn: "Iniciar sesión",
    forgot_password: "¿Olvidaste tu contraseña?",
    success_msg: "¡Inicio de sesión exitoso!",
    reset_title: "Demasiados intentos",
    reset_msg: "Has superado el número de intentos.",
    reset_link: "Restablece tu contraseña"
  }
};
let currentLang = "fr";
function changeLang(lang) {
  currentLang = lang;
  document.querySelectorAll("[data-text]").forEach(el => {
    const key = el.getAttribute("data-text");
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
}
window.onload = () => {
  changeLang("fr");
};
