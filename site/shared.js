/* Pieces every Dafyn page uses: the package-manager tabs, copying, and the toast. */
(() => {
  const MANAGERS = [
    ['pnpm', 'pnpm add'],
    ['yarn', 'yarn add'],
    ['npm', 'npm install'],
    ['bun', 'bun add'],
    ['deno', 'deno add npm:'],
  ];
  const COPY_ICON =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="3"/><path d="M16 8V7a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h1"/></g></svg>';

  let toastTimer;
  const toast = (text) => {
    let el = document.querySelector('.toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'toast';
      el.setAttribute('role', 'status');
      document.body.append(el);
    }
    el.textContent = text;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-on'), 1600);
  };
  const copy = async (text, done = 'Copied') => {
    try {
      await navigator.clipboard.writeText(text);
      toast(done);
    } catch {
      toast('Copy failed: select the text instead');
    }
  };

  let manager = localStorage.getItem('dafyn-pm') || 'pnpm';
  const installLine = (pkg) => {
    const [, command] = MANAGERS.find(([name]) => name === manager);
    return command.endsWith(':') ? `${command}${pkg}` : `${command} ${pkg}`;
  };
  const renderManagers = () => {
    document.querySelectorAll('[data-pm]').forEach((box) => {
      const pkg = box.dataset.pm;
      const line = installLine(pkg);
      box.classList.add('pm');
      box.innerHTML =
        '<div class="pm-tabs" role="tablist" aria-label="Package manager">' +
        MANAGERS.map(([name]) => `<button class="pm-tab" type="button" role="tab" aria-selected="${name === manager}" data-manager="${name}">${name}</button>`).join('') +
        `</div><div class="pm-line"><code>${line}</code><button class="copy" type="button" data-copy="${line}" aria-label="Copy the install command">${COPY_ICON}</button></div>`;
    });
  };

  document.addEventListener('click', (event) => {
    const tab = event.target.closest('.pm-tab');
    if (tab) {
      manager = tab.dataset.manager;
      localStorage.setItem('dafyn-pm', manager);
      renderManagers();
    }
    const button = event.target.closest('[data-copy]');
    if (button && button.dataset.copy) {
      copy(button.dataset.copy, 'Copied');
    }
  });

  // Copy buttons on code blocks.
  const addCodeCopy = (root = document) =>
    root.querySelectorAll('pre.code:not([data-copyable])').forEach((pre) => {
      pre.dataset.copyable = '';
      pre.style.position = 'relative';
      const button = document.createElement('button');
      button.className = 'copy code-copy';
      button.type = 'button';
      button.setAttribute('aria-label', 'Copy the code');
      button.innerHTML = COPY_ICON;
      button.addEventListener('click', () => copy(pre.querySelector('code').textContent));
      pre.append(button);
    });

  window.Dafyn = { toast, copy, renderManagers, addCodeCopy, COPY_ICON };
  document.addEventListener('DOMContentLoaded', () => {
    renderManagers();
    addCodeCopy();
  });
})();
