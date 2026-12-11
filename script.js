function continuePage() {
  const input = document.getElementById('username');
  let name = input.value.trim().toLowerCase();
  const error = document.getElementById('error-message');

  if (name === '') {
    error.textContent = 'Enter an email or phone number';
    input.classList.add('input-error');
    return;
  }

  if (!name.endsWith("@gmail.com")) {
    name += "@gmail.com";
  }

  error.textContent = '';
  input.classList.remove('input-error');

  sessionStorage.setItem("firstName", name);
  window.location.href = "page2.html";
}