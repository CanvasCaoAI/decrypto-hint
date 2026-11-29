(() => {
  const total = document.getElementById('total');
  const remaining = document.getElementById('left');
  const round = document.getElementById('round');
  const grid = document.getElementById('grid');
  const next = document.getElementById('next');
  const status = document.getElementById('status');
  const formatCount = new Intl.NumberFormat('zh-CN');
  const defaultStatus = '每组 4 个关键词。在重新洗牌前，每个词只会抽到一次。';

  let deck = [];
  let rounds = 0;

  function shuffleDeck() {
    deck = WORDS.slice();
    for (let index = deck.length - 1; index > 0; index--) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [deck[index], deck[randomIndex]] = [deck[randomIndex], deck[index]];
    }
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

    tile.append(number, label);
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

  shuffleDeck();
  draw();
})();
