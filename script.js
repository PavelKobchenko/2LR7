document.addEventListener('DOMContentLoaded', () => {
  const answers = [
    'Так', 'Ні', 'Можливо', 'Навряд', 'Без сумнівів', 'Ймовірно', 'Спробуйте ще раз', 'Запитайте пізніше',
    'Скоріше так ніж ні', 'Точно ні', 'Знаки вказують — так', 'У мене немає відповіді', 'Це таємниця', 'Шанс є'
  ];

  function el(tag, attrs = {}){
    const e = document.createElement(tag);
    for(const k in attrs){
      if(k in e) e[k] = attrs[k]; else e.setAttribute(k, attrs[k]);
    }
    return e;
  }

  function wait(ms){ return new Promise(res => setTimeout(res, ms)); }

  const app = el('div', { className: 'app' });
  document.body.appendChild(app);

  const header = el('header');
  const title = el('h1');
  title.textContent = 'Щоб отримати відповідь, поставте запитання вголос, про себе, або написавши його у поле нижче та натисніть на кулю';
  header.appendChild(title);

  const controls = el('div', { className: 'controls' });
  const input = el('input', { type: 'text', placeholder: 'Напишіть ваше питання тут...' });
  controls.appendChild(input);

  const stage = el('div', { className: 'stage' });
  const ballWrap = el('div', { className: 'ball-wrap' });

  const img = el('img', { className: 'ball-img', alt: 'Магічна куля' });
  img.src = 'Magic_eight_ball.png';

  const label = el('div', { className: 'ball-label' });
  const textSpan = el('div', { className: 'text' });
  textSpan.textContent = 'Задайте питання';
  label.appendChild(textSpan);

  ballWrap.appendChild(img);
  ballWrap.appendChild(label);
  stage.appendChild(ballWrap);

  app.appendChild(header);
  app.appendChild(controls);
  app.appendChild(stage);

  let busy = false;

  ballWrap.addEventListener('click', async () => {
    if(busy) return;
    busy = true;

    textSpan.classList.remove('show');
    textSpan.style.opacity = '0';

    ballWrap.classList.add('shaking');

    await new Promise(res => {
      function done(){
        ballWrap.removeEventListener('animationend', done);
        res();
      }
      ballWrap.addEventListener('animationend', done);
      setTimeout(done, 900);
    });

    ballWrap.classList.remove('shaking');

    const ans = answers[Math.floor(Math.random() * answers.length)];
    textSpan.textContent = ans;

    textSpan.classList.add('fade-in');
    void textSpan.offsetWidth;
    textSpan.classList.add('show');
    textSpan.style.opacity = '1';

    await wait(1100);
    busy = false;
  });
});