(() => {
  const preview = document.querySelector('.showcase-wrap');
  const titles = [...preview.querySelectorAll('.note-title')];
  const paragraphs = [...preview.querySelectorAll('.note-p')];
  const firstTitle = titles[0].textContent;
  const firstParagraphs = paragraphs.map(p => p.textContent);
  const examples = [
    null,
    {
      title: 'Ideas from the reading room',
      paragraphs: [
        'A question worth keeping',
        'What makes an idea easy to rediscover? Start with a useful title and the context that made it interesting.',
        'Connect this thought to the reading list before the next book club.',
        'Bring the notebook on Friday.',
      ],
    },
    {
      title: 'A plan for the week',
      paragraphs: [
        'Make room for focused work.',
        'Choose one project to move forward and put the first small step on the calendar.',
        'Leave Friday afternoon open to review notes and make connections.',
        'Revisit this list at the end of the week.',
      ],
    },
  ];
  let index = 0;
  function move(step) {
    index = (index + step + examples.length) % examples.length;
    const entry = examples[index];
    titles.forEach(el => { el.textContent = entry ? entry.title : firstTitle; });
    paragraphs.forEach((el, i) => {
      el.textContent = entry ? entry.paragraphs[i % entry.paragraphs.length] : firstParagraphs[i];
    });
  }
  preview.querySelector('.prev').addEventListener('click', () => move(-1));
  preview.querySelector('.next').addEventListener('click', () => move(1));
})();
