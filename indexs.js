const btn = document.querySelector('.btn');

btn.addEventListener('click', function () {
  const modal = document.createElement('div');
  modal.classList.add('modal');

  modal.innerHTML = `
    <div class="modal-content">
      <span class="close">&times;</span>

      <h2 class="form-title">Реєстрація в Hogwarts</h2>

      <form>
        <input type="text" placeholder="Ім’я" required>
        <input type="email" placeholder="Email" required>
        <input type="password" placeholder="Пароль" required>
        <button type="submit">Зареєструватись</button>
      </form>
    </div>
  `;

  document.body.append(modal);

  const closeBtn = modal.querySelector('.close');

  closeBtn.addEventListener('click', function () {
    modal.remove();
  });

  modal.addEventListener('click', function (event) {
    if (event.target === modal) {
      modal.remove();
    }
  });

  const form = modal.querySelector('form');

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    alert('Реєстрація успішна!');
    modal.remove();
  });
});