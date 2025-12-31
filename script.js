let account = null;

document.getElementById('signupForm').addEventListener('submit', function(event) {
  event.preventDefault();

  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  account = { username, password };

  alert('Cuenta creada exitosamente. Ahora puedes iniciar sesión.');
  window.location.href = 'login.html';
});

document.getElementById('loginForm').addEventListener('submit', function(event) {
  event.preventDefault();

  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  window.location.href = 'index2.html';
});
