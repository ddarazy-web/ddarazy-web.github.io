const buttons = document.querySelectorAll('.strip button')
const picture = document.querySelector('#picture')
for(const button of buttons) button.onclick = () => {
  for(const item of buttons) item.setAttribute('aria-pressed', String(item === button))
  picture.src = button.querySelector('img').src
  picture.alt = document.querySelector('#place').textContent = button.getAttribute('aria-label')
  document.querySelector('#number').textContent = button.dataset.number
}
