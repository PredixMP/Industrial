(() => {
  const target = 'jj-thomazi/index.html';
  if (PredixDemoAuth.active()) {
    location.replace(target);
    return;
  }
  const form = document.getElementById('loginForm');
  const password = document.getElementById('password');
  const error = document.getElementById('error');
  const toggle = document.getElementById('togglePassword');
  toggle.addEventListener('click', () => {
    const show = password.type === 'password';
    password.type = show ? 'text' : 'password';
    toggle.textContent = show ? 'Ocultar' : 'Mostrar';
    toggle.setAttribute('aria-label', show ? 'Ocultar senha' : 'Mostrar senha');
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    error.hidden = true;
    try {
      if (PredixDemoAuth.login(document.getElementById('username').value,password.value)) {
        location.replace(target);
      } else {
        error.textContent = 'Usuário ou senha incorretos.';
        error.hidden = false;
        password.focus();
      }
    } catch {
      error.textContent = 'Não foi possível iniciar a sessão. Permita o armazenamento do navegador e tente novamente.';
      error.hidden = false;
    }
  });
})();
