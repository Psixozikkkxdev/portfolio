const filters = document.querySelectorAll('[data-filter]');
const services = document.querySelectorAll('[data-category]');

for (const filter of filters) {
  filter.addEventListener('click', () => {
    for (const button of filters) {
      button.setAttribute('aria-pressed', String(button === filter));
    }
    for (const service of services) {
      service.hidden = filter.dataset.filter !== 'all' &&
        filter.dataset.filter !== service.dataset.category;
    }
  });
}

const form = document.querySelector('form');
const dateInput = form.elements.date;
const feedback = form.querySelector('[role="status"]');
const today = new Date();
const month = String(today.getMonth() + 1).padStart(2, '0');
const day = String(today.getDate()).padStart(2, '0');
dateInput.min = [today.getFullYear(), month, day].join('-');

form.addEventListener('input', () => {
  feedback.textContent = '';
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const [year, month, day] = dateInput.value.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const formattedDate = new Intl.DateTimeFormat('ru', { dateStyle: 'long' }).format(date);
  feedback.textContent = 'Пробная запись: ' + form.elements.service.value + ' · ' + formattedDate + '.';
});
