(() => {
  const cards = [...document.querySelectorAll('.thought-notie')];
  const originalNotes = cards.map(card => [
    card.querySelector('.notie-title').textContent,
    card.querySelector('.notie-body').textContent,
  ]);
  const examples = {
    Thoughts: originalNotes,
    Ideas: [
      ['Pocket library', 'Keep one sentence from each book I finish.'],
      ['Walk and listen', 'Collect the sounds from my morning walk.'],
      ['Friday ritual', 'Revisit the ideas that kept coming up this week.'],
    ],
    People: [
      ['A good question', 'Ask the book club which passage stayed with them.'],
      ['Coffee with Sam', 'Bring the sketchbook we talked about last week.'],
      ['A recommendation', 'Send Alex the essay about creative routines.'],
    ],
    Places: [
      ['Corner bookshop', 'A small shelf of travel journals by the window.'],
      ['Park bench', 'The quiet spot near the old stone bridge.'],
      ['Weekend walk', 'Follow the canal path to the little café.'],
    ],
  };
  const tabs = [...document.querySelectorAll('.thought-tab')];
  tabs.forEach((tab, index) => {
    tab.tabIndex = index === 0 ? 0 : -1;
    tab.addEventListener('click', () => {
      const notes = examples[tab.textContent.trim()];
      cards.forEach((card, i) => {
        card.querySelector('.notie-title').textContent = notes[i][0];
        card.querySelector('.notie-body').textContent = notes[i][1];
      });
      tabs.forEach(item => { item.tabIndex = item === tab ? 0 : -1; });
    });
    tab.addEventListener('keydown', event => {
      const destinations = {
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      };
      if (Object.hasOwn(destinations, event.key)) {
        event.preventDefault();
        const next = tabs[destinations[event.key]];
        next.focus();
        next.click();
      }
    });
  });

  const profile = document.querySelector('.profile-card');
  const preference = matchMedia('(prefers-color-scheme: dark)');
  let mode = 'dark';
  function applyMode() {
    const light = mode === 'light' || (mode === 'system' && !preference.matches);
    profile.style.background = light ? 'var(--panel, #f3f3f3)' : '';
    profile.style.setProperty('--ink-white', light ? '#111' : '#fff');
    profile.querySelectorAll('[data-theme]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.theme === mode));
    });
  }
  profile.querySelectorAll('[data-theme]').forEach(button => {
    button.addEventListener('click', () => {
      mode = button.dataset.theme;
      applyMode();
    });
  });
  preference.addEventListener('change', applyMode);
  applyMode();
})();
