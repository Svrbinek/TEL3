(() => {
  'use strict';
  const main = document.querySelector('main');
  if (!main) return;

  function showFailure() {
    let status = document.getElementById('math-status');
    // The catalog replaces the first lesson, including its original footer.
    if (!status) {
      status = document.createElement('p');
      status.id = 'math-status';
      status.setAttribute('role', 'status');
      main.append(status);
    }
    status.textContent = 'Matematickou sazbu se nepodařilo načíst. Zkontroluj připojení a obnov stránku.';
    status.hidden = false;
  }

  // Run after catalog.js has inserted the chosen lesson. Wait for MathJax's
  // first pass and serialize later calls (including rapidly opened details).
  let pending = Promise.resolve();
  function typeset(target) {
    pending = pending.then(async () => {
      const math = window.MathJax;
      if (!math?.startup?.promise) throw new Error('MathJax is unavailable');
      await math.startup.promise;
      if (typeof math.typesetPromise !== 'function') throw new Error('MathJax is not ready');
      if (!target.isConnected) return;
      await math.typesetPromise([target]);
      const status = document.getElementById('math-status');
      if (status) status.hidden = true;
    }).catch(showFailure);
    return pending;
  }

  typeset(main);
  // toggle does not bubble, so listen in the capture phase. Reprocessing an
  // already typeset formula is safe; MathJax leaves its existing output alone.
  main.addEventListener('toggle', event => {
    const target = event.target;
    if (target.tagName === 'DETAILS' && target.open) typeset(target);
  }, true);
})();
