(() => {
  const total = document.getElementById('total');
  const remaining = document.getElementById('left');
  const round = document.getElementById('round');
  const grid = document.getElementById('grid');
  const next = document.getElementById('next');
  const copy = document.getElementById('copy');
  const kind = document.getElementById('kind');
  const hideCategory = document.getElementById('hidecat');
  const status = document.getElementById('status');
  const coreWords = WORDS.filter(word => word.core);
  const formatCount = new Intl.NumberFormat('zh-CN');
  const defaultStatus = '每组 4 个关键词。在重新洗牌前，每个词只会抽到一次。';

  let deck = [];
  let currentWords = [];
  let rounds = 0;
  let copyTimeout;

  function shuffleDeck() {
    deck = (kind.value === 'basic' ? coreWords : WORDS).slice();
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

    const category = document.createElement('div');
    category.className = 'cat';
    category.textContent = word.c;
    category.hidden = hideCategory.checked;

    tile.append(number, label, category);
    return tile;
  }

  function draw() {
    status.textContent = defaultStatus;
    if (deck.length < 4) {
      shuffleDeck();
      status.textContent = '剩余词语不足 4 个，已自动重新洗牌。';
    }

    currentWords = deck.splice(0, 4);
    rounds++;
    remaining.textContent = formatCount.format(deck.length);
    round.textContent = formatCount.format(rounds);
    grid.replaceChildren(...currentWords.map(renderWord));
  }

  function reset() {
    shuffleDeck();
    draw();
  }

  function copyWithSelection(text) {
    const selection = document.createElement('textarea');
    selection.value = text;
    document.body.append(selection);
    selection.select();

    try {
      return document.execCommand('copy');
    } catch {
      return false;
    } finally {
      selection.remove();
    }
  }

  async function copyWords() {
    const text = currentWords.map((word, index) => `${index + 1}. ${word.w}`).join('\n');
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      if (!copyWithSelection(text)) {
        window.prompt('请手动复制关键词', text);
        return;
      }
    }

    copy.textContent = '已复制 ✓';
    clearTimeout(copyTimeout);
    copyTimeout = setTimeout(() => {
      copy.textContent = '复制关键词';
    }, 1200);
  }

  kind.options[0].textContent = `全部 ${formatCount.format(WORDS.length)} 词`;
  kind.options[1].textContent = `仅日常核心词（${formatCount.format(coreWords.length)} 词）`;

  next.addEventListener('click', draw);
  kind.addEventListener('change', reset);
  hideCategory.addEventListener('change', () => {
    grid.querySelectorAll('.cat').forEach(category => {
      category.hidden = hideCategory.checked;
    });
  });
  copy.addEventListener('click', copyWords);

  reset();
})();
