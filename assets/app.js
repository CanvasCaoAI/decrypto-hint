(() => {
  const total = document.getElementById('total');
  const remaining = document.getElementById('left');
  const round = document.getElementById('round');
  const grid = document.getElementById('grid');
  const next = document.getElementById('next');
  const status = document.getElementById('status');
  const challenge = document.getElementById('challenge');
  const nextChallenge = document.getElementById('next-challenge');
  const tabs = [...document.querySelectorAll('.tabs [role="tab"]')];
  const formatCount = new Intl.NumberFormat('zh-CN');
  const defaultStatus = '每组 4 个关键词。在重新洗牌前，每个词只会抽到一次。';

  let deck = [];
  let rounds = 0;
  let challengeDeck = [];

  function shuffled(items) {
    const result = items.slice();
    for (let index = result.length - 1; index > 0; index--) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [result[index], result[randomIndex]] = [result[randomIndex], result[index]];
    }
    return result;
  }

  function shuffleDeck() {
    deck = shuffled(WORDS);
    rounds = 0;
    total.textContent = formatCount.format(deck.length);
  }

  function renderWord(word, index) {
    const tile = document.createElement('div');
    tile.className = 'tile';

    const number = document.createElement('div');
    number.className = 'no';
    number.textContent = `关键词 ${index + 1}`;

    const label = document.createElement('div');
    label.className = 'word';
    label.textContent = word.w;

    const category = document.createElement('div');
    category.className = 'category';
    category.textContent = word.c;

    tile.append(number, label, category);
    return tile;
  }

  function draw() {
    status.textContent = defaultStatus;
    if (deck.length < 4) {
      shuffleDeck();
      status.textContent = '剩余词语不足 4 个，已自动重新洗牌。';
    }

    const currentWords = deck.splice(0, 4);
    rounds++;
    remaining.textContent = formatCount.format(deck.length);
    round.textContent = formatCount.format(rounds);
    grid.replaceChildren(...currentWords.map(renderWord));
  }

  next.addEventListener('click', draw);
  nextChallenge.addEventListener('click', () => {
    if (challengeDeck.length === 0) {
      challengeDeck = shuffled(CHALLENGES);
      const lastIndex = challengeDeck.length - 1;
      if (lastIndex > 0 && challengeDeck[lastIndex] === challenge.textContent) {
        [challengeDeck[0], challengeDeck[lastIndex]] = [challengeDeck[lastIndex], challengeDeck[0]];
      }
    }

    challenge.textContent = challengeDeck.pop();
    nextChallenge.textContent = '下一张挑战卡';
  });

  function selectTab(activeTab) {
    for (const tab of tabs) {
      const selected = tab === activeTab;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !selected;
    }
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', event => {
      let target;
      switch (event.key) {
        case 'ArrowLeft':
          target = tabs[(index + tabs.length - 1) % tabs.length];
          break;
        case 'ArrowRight':
          target = tabs[(index + 1) % tabs.length];
          break;
        case 'Home':
          target = tabs[0];
          break;
        case 'End':
          target = tabs[tabs.length - 1];
          break;
        default:
          return;
      }
      event.preventDefault();
      selectTab(target);
      target.focus();
    });
  });

  shuffleDeck();
  draw();
})();
