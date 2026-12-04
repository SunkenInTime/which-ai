// The same scratchpad is available while comparing the five designs.
(() => {
  const dialog = document.querySelector('#quick-note');
  const note = dialog.querySelector('textarea');
  const status = dialog.querySelector('[role="status"]');
  const storageKey = 'second-brain.preview-note';
  let draft = '';

  function openNote(addition = '') {
    try {
      draft = localStorage.getItem(storageKey) ?? draft;
    } catch {
      // A temporary scratchpad also works with browser storage disabled.
    }
    note.value = [draft, addition].filter(Boolean).join('\n\n');
    status.textContent = 'Your scratchpad in this browser.';
    dialog.showModal();
    note.focus();
    note.setSelectionRange(note.value.length, note.value.length);
  }

  document.querySelectorAll('[href="#quick-note"], [data-open-note]').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      openNote();
    });
  });

  document.querySelectorAll('[data-capture]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const input = form.querySelector('input');
      if (input.value.trim()) {
        openNote(input.value.trim());
        input.value = '';
      }
    });
  });

  note.addEventListener('input', () => {
    draft = note.value;
    try {
      localStorage.setItem(storageKey, draft);
      status.textContent = 'Saved in this browser.';
    } catch {
      status.textContent = 'Kept for this visit. Browser storage is unavailable.';
    }
  });

  // A thought entered in a capture form is saved on Done as well.
  dialog.querySelector('form').addEventListener('submit', () => {
    note.dispatchEvent(new Event('input'));
  });
})();
