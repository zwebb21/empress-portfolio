
    const desktopWindow = document.querySelector('#desktop-window');
    const windowTitle = document.querySelector('#window-title');
    const windowContent = document.querySelector('#window-content');
    const startButton = document.querySelector('#start-button');
    const startMenu = document.querySelector('#start-menu');
    let activeShortcut;
    let currentNote = '';

    function setStartMenu(open) {
      startMenu.hidden = !open;
      startButton.setAttribute('aria-expanded', String(open));
      if (open) startMenu.querySelector('button').focus();
    }

    document.querySelectorAll('[data-window]').forEach((shortcut) => {
      shortcut.addEventListener('click', () => {
        const template = document.getElementById(shortcut.dataset.window);
        activeShortcut = startMenu.contains(shortcut) ? startButton : shortcut;
        setStartMenu(false);
        windowTitle.textContent = template.dataset.title;
        windowContent.replaceChildren(template.content.cloneNode(true));
        const note = windowContent.querySelector('textarea');
        if (note) note.value = currentNote;
        desktopWindow.showModal();
        desktopWindow.scrollTop = 0;
      });
    });

    desktopWindow.addEventListener('close', () => activeShortcut?.focus());
    windowContent.addEventListener('input', (event) => {
      if (event.target.id === 'desktop-note') currentNote = event.target.value;
    });

    windowContent.addEventListener('click', (event) => {
      const fridge = event.target.closest('.fridge');
      if (!fridge) return;
      const isOpen = fridge.getAttribute('aria-expanded') === 'true';
      const image = fridge.querySelector('img');
      fridge.setAttribute('aria-expanded', String(!isOpen));
      image.src = isOpen ? 'assets/fridge.png' : 'assets/produce.png';
      image.alt = isOpen ? '' : 'Shelves filled with fruit';
      fridge.querySelector('span').textContent = isOpen ? 'Open the fridge' : 'Close the fridge';
    });

    startButton.addEventListener('click', () => {
      const open = startMenu.hidden;
      setStartMenu(open);
      if (!open) startButton.focus();
    });

    document.addEventListener('click', (event) => {
      if (!startMenu.hidden && !startMenu.contains(event.target) && !startButton.contains(event.target)) {
        setStartMenu(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !startMenu.hidden) {
        setStartMenu(false);
        startButton.focus();
      }
    });

    const clock = document.querySelector('#clock');
    function updateClock() {
      clock.textContent = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    }
    updateClock();
    setInterval(updateClock, 15000);
  