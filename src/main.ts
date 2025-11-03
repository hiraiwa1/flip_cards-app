import './style.css'


const shuffle = (list: number[]) => {
  let i = list.length;

  while (i) {
    let j = Math.floor(Math.random() * i);
    let t = list[--i];
    list[i] = list[j];
    list[j] = t;
  }
  return list;
}

let timerId = NaN;
let flipTimer = NaN;
let score = 0;
let prevCard: null | HTMLDivElement = null;
let startTime: null | Date = null;

const setCard = (cardList: number[], table: HTMLDivElement) => {

  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 5; j++) {
      const card = document.createElement('div');
      card.className = 'card';
      card.dataset.number = `${cardList[i * 5 + j]}`;
      card.style.cssText = `--card-num: "${cardList[i * 5 + j]}";`;
      card.addEventListener('click', flip);

      table?.appendChild(card);
    }
  }

}

function init() {
  let table = document.querySelector<HTMLDivElement>('.js-board');
  if(!table) return;

  let cardList = []

  for (let i = 0; i < 10; i++) {
    cardList.push(i);
    cardList.push(i);
  }

  cardList = shuffle(cardList);

  setCard(cardList, table)

  startTime = new Date();
  timerId = setInterval(tick, 1000);
}

function tick () {
  const timeEl = document.querySelector('.js-time');
  if(!timeEl) return;
  if(!startTime) {
    timeEl.textContent = 'timer Error!!!';
    return;
  }

  const now = new Date();
  const elapsed = Math.floor((now.getTime() - startTime.getTime()) / 1000);
  timeEl.textContent = `${elapsed}`;
}

function flip(event: Event) {
  const target = event.target as HTMLDivElement;
  if(flipTimer || target?.classList.contains('back')) return;

  let num = target.getAttribute('data-number');
  target.className = 'card back';

  if(prevCard === null) {
    prevCard = target;
    return;
  }

  if(prevCard.getAttribute('data-number') === num) {
    ++score;
    if(score === 10) {
      clearInterval(timerId);
      document.body.classList.add('is-complete');
      const totalTimeEl = document.querySelector('.js-total-time');
      if(startTime && totalTimeEl) {
        const totalTime = Math.floor((new Date().getTime() - startTime.getTime()) / 1000);
        totalTimeEl.textContent = `${totalTime}`;
      }

      const btn = document.querySelector('.js-rstart-btn');
      if(btn) {
        console.log(btn);

        btn.addEventListener('click', (event) => {
          event.preventDefault();
          window.location.reload();
        })
      }

    }

    prevCard = null;
    clearTimeout(flipTimer);
  }
  else {
    flipTimer = setTimeout(() => {
      target.className = 'card';

      if(prevCard) {
        prevCard.className = 'card';
        prevCard = null;
        flipTimer = NaN;
      }

    }, 1000);
  }
}

init();