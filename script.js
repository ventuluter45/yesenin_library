// Мобильное меню

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

if (menuButton && navigation) {

  menuButton.addEventListener('click', () => {

    const isOpen = navigation.classList.toggle('open');

    menuButton.setAttribute(
      'aria-expanded',
      String(isOpen)
    );

    menuButton.setAttribute(
      'aria-label',
      isOpen ? 'Закрыть меню' : 'Открыть меню'
    );

  });

  // Закрытие меню после перехода по ссылке

  navigation.querySelectorAll('a').forEach((link) => {

    link.addEventListener('click', () => {

      navigation.classList.remove('open');

      menuButton.setAttribute('aria-expanded', 'false');

      menuButton.setAttribute(
        'aria-label',
        'Открыть меню'
      );

    });

  });

}

// Автоматическое обновление года

const year = document.querySelector('#year');

if (year) {
  year.textContent = new Date().getFullYear();
}