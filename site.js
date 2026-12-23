const switcher = document.querySelector('#language');
function translate(en) {
  document.documentElement.lang = en ? 'en' : 'ko';
  switcher.textContent = en ? '한국어' : 'EN';
  switcher.lang = en ? 'ko' : 'en';
  for (const el of document.querySelectorAll('[data-en]')) {
    el.dataset.ko ??= el.textContent;
    el.textContent = en ? el.dataset.en : el.dataset.ko;
  }
  document.querySelectorAll('[data-lang]').forEach(el => el.hidden = el.dataset.lang !== document.documentElement.lang);
  document.querySelectorAll('a[href^="privacy.html"],a[href^="./"]').forEach(el => {
    el.href = el.getAttribute('href').split('?')[0] + (en ? '?lang=en' : '?lang=ko');
  });
}
const language = new URLSearchParams(location.search).get('lang');
translate(language ? language === 'en' : !navigator.language.startsWith('ko'));
switcher.onclick = () => {
  translate(document.documentElement.lang === 'ko');
  history.replaceState(null, '', '?lang=' + document.documentElement.lang + location.hash);
};
const photos = document.querySelectorAll('.photo img');
if (photos.length) {
  const captions = document.querySelectorAll('figcaption strong span');
  let selected = 0;
  function step(delta) {
    selected = (selected + delta + photos.length) % photos.length;
    photos.forEach((photo, i) => photo.hidden = captions[i].hidden = i !== selected);
    document.querySelector('#counter').textContent = '0' + (selected + 1) + ' / 02';
  }
  document.querySelector('#prev').onclick = () => step(-1);
  document.querySelector('#next').onclick = () => step(1);
  const frame = document.querySelector('.photo');
  let start;
  frame.ontouchstart = e => start = e.touches.length === 1 ? e.touches[0].clientX : null;
  frame.ontouchend = e => {
    const dx = e.changedTouches[0].clientX - start;
    if (start !== null && Math.abs(dx) > 55) step(dx < 0 ? 1 : -1);
    start = null;
  };
}
