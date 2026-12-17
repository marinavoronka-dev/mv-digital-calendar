'use strict';

const demo = document.querySelector('#demo-content');
const scene = document.querySelector('#scene');
const treeCard = document.querySelector('#tree-card');
const treeOrnament = document.querySelector('#tree-ornament');
const steps = [...document.querySelectorAll('.steps li')];
const ornaments = { star: 'Звезда', snowflake: 'Снежинка', heart: 'Сердце' };
const recipients = { studio: 'Любимой студии', group: 'Нашей группе', friends: 'Юным артистам' };
const wish = 'Пусть в новом году будет больше радости, дружбы и маленьких чудес!';
let card = null;

const screens = {
  window: { step: 0, image: 'window', body: () => `
    <h3 tabindex="-1">Первое окошко</h3>
    <p>Посмотрите, какое задание может ждать семью за окошком календаря.</p>
    <button class="btn primary" data-next="task" type="button">Открыть окошко</button>` },
  task: { step: 0, image: 'window-open', body: () => `
    <p class="eyebrow">Пример задания</p>
    <h3 tabindex="-1">Оживите снежинку</h3>
    <p>Представьте, что снежинка залетела в комнату. Покажите по очереди, как она кружится, садится на ладонь и тает.</p>
    <button class="btn primary" data-next="compose" type="button">Отправить пожелание</button>` },
  compose: { step: 1, image: 'mailbox', body: () => `
    <h3 tabindex="-1">Почта чудес</h3>
    <p>Выберите, кому адресовать открытку и чем её украсить. Текст пожелания уже готов.</p>
    <form>
      <label>Адресат<select name="recipient">${options(recipients)}</select></label>
      <label>Украшение<select name="ornament">${options(ornaments)}</select></label>
      <button class="btn primary" type="submit">Отправить пожелание</button>
    </form>` },
  pending: { step: 1, image: 'mailbox', body: () => `
    <h3 tabindex="-1">Пожелание отправлено</h3>
    ${postcard('На проверке')}
    <button class="btn primary" data-next="moderator" type="button">Перейти к модератору</button>` },
  moderator: { step: 2, image: 'mailbox', body: () => `
    <h3 tabindex="-1">Экран модератора</h3>
    ${postcard('На проверке')}
    <button class="btn primary" data-next="approved" type="button">Одобрить открытку</button>` },
  approved: { step: 2, image: 'tree', body: () => `
    <h3 tabindex="-1">Открытка на общей ёлке</h3>
    <p>Теперь гости календаря могут открыть ваше пожелание на ёлке.</p>
    <div id="approved-card">${postcard('Одобрено')}</div>` }
};

function options(items) {
  return Object.entries(items).map(([key, label]) => `<option value="${key}">${label}</option>`).join('');
}

function postcard(status) {
  return `<div class="wish">
    <img src="./assets/${card.ornament}.webp" alt="${ornaments[card.ornament]}">
    <div><small>${status}</small><strong>${recipients[card.recipient]}</strong><p>${wish}</p></div>
  </div>`;
}

function show(name, focus = true) {
  const screen = screens[name];
  steps.forEach((step, index) => {
    if (index === screen.step) step.setAttribute('aria-current', 'step');
    else step.removeAttribute('aria-current');
  });
  scene.src = `./assets/${screen.image}.webp`;
  scene.alt = name === 'approved' ? 'Праздничная ёлка' : '';
  treeCard.hidden = name !== 'approved';
  if (!treeCard.hidden) treeOrnament.src = `./assets/${card.ornament}.webp`;
  demo.innerHTML = screen.body();
  if (focus) demo.querySelector('h3').focus();
}

demo.addEventListener('click', event => {
  const next = event.target.closest('[data-next]');
  if (next) show(next.dataset.next);
});

demo.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.target);
  const recipient = data.get('recipient');
  const ornament = data.get('ornament');
  if (!Object.hasOwn(recipients, recipient) || !Object.hasOwn(ornaments, ornament)) return;
  card = { recipient, ornament };
  show('pending');
});

treeCard.addEventListener('click', () => {
  const approvedCard = document.querySelector('#approved-card');
  approvedCard.tabIndex = -1;
  approvedCard.focus();
});

document.querySelector('#reset').addEventListener('click', () => {
  card = null;
  show('window');
});
show('window', false);

const examples = {
  theater: [
    ['Семейная импровизация', 'Разыграйте встречу двух сказочных героев на зимней остановке.'],
    ['Загадка про сказочного героя', 'Кто ушёл с бала до полуночи и потерял хрустальную туфельку? Покажите ответ без слов.']
  ],
  dance: [
    ['Зимнее движение на восемь счётов', 'Сложите из шагов, поворотов и взмахов рук короткий танец снежинки.'],
    ['Семейное танцевальное эхо', 'Один показывает движение, остальные повторяют и добавляют своё.']
  ],
  art: [
    ['Эскиз ёлочной игрушки', 'Придумайте форму игрушки и нарисуйте узор, который хочется рассмотреть вблизи.'],
    ['Мини-открытка в трёх цветах', 'Выберите три цвета и нарисуйте пожелание на маленьком листе.']
  ],
  other: [
    ['Зимний звук', 'Найдите дома три предмета и сыграйте на них короткий зимний ритм.'],
    ['Семейная загадка', 'Спрячьте бумажную снежинку и придумайте три подсказки для поиска.']
  ]
};

const comicDescriptions = {
  theater: 'Девочка и папа играют в сказочную остановку, а кот занимает подушку-сугроб.',
  dance: 'Девочка и папа повторяют танцевальные движения, а кот поднимает лапу.',
  art: 'Девочка и папа рисуют открытку с варежкой, а девочка добавляет отпечаток кошачьей лапы.',
  other: 'Девочка и папа играют на бумаге, коробке и ключах, а кот мяукает в паузе.'
};
const comicLink = document.querySelector('#adapt-comic');
const comicImage = comicLink.querySelector('img');
const exampleList = document.querySelector('#examples');
function showExamples(direction) {
  const comicPath = './assets/comic-' + direction + '.webp';
  comicLink.setAttribute('href', comicPath);
  comicImage.alt = comicDescriptions[direction];
  comicImage.src = comicPath;
  comicLink.hidden = false;
  exampleList.innerHTML = examples[direction].map(([title, text]) =>
    `<article><h3>${title}</h3><p>${text}</p></article>`).join('');
}
document.querySelector('.directions').addEventListener('change', event => showExamples(event.target.value));
showExamples(document.querySelector('[name="direction"]:checked').value);

const lightbox = document.querySelector('#lightbox');
const fullImage = document.querySelector('#full-image');
const original = document.querySelector('#original');
document.querySelectorAll('.media').forEach(link => {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !lightbox.showModal) return;
    event.preventDefault();
    fullImage.src = link.href;
    fullImage.alt = link.querySelector('img').alt;
    original.href = link.href;
    lightbox.showModal();
  });
});

const brief = document.querySelector('#brief');
const submit = brief.querySelector('button[type="submit"]');
const status = document.querySelector('#brief-status');
const requiredFields = [...brief.querySelectorAll('[required]')];

requiredFields.forEach(field => {
  field.addEventListener('input', () => field.setCustomValidity(''));
});

brief.addEventListener('submit', async event => {
  event.preventDefault();
  for (const field of requiredFields) {
    if (!field.value.trim()) field.setCustomValidity('Заполните это поле.');
  }
  if (!brief.reportValidity()) return;
  if (location.protocol === 'file:') {
    status.textContent = 'В файловом превью отправка недоступна. Откройте страницу через сервер.';
    return;
  }

  const data = Object.fromEntries(new FormData(brief));
  const fields = brief.querySelector('fieldset');
  fields.disabled = true;
  submit.disabled = true;
  status.textContent = 'Отправляем заявку…';
  try {
    const response = await fetch('./api/brief', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify(data)
    });
    const result = await response.json();
    if (response.ok && result.ok) {
      brief.reset();
      status.textContent = 'Заявка отправлена на почту Марине. Она ответит по указанному контакту.';
    } else {
      status.textContent = result.error || 'Не удалось отправить заявку. Попробуйте ещё раз.';
    }
  } catch {
    status.textContent = 'Не удалось подтвердить отправку. Попробуйте ещё раз позже.';
  } finally {
    fields.disabled = false;
    submit.disabled = false;
  }
});

brief.hidden = false;

