// The reference page reads the values from the same properties as its swatches.
(() => {
  const root = document.documentElement;
  const styles = getComputedStyle(root);
  const canCopy = Boolean(navigator.clipboard?.writeText);
  const updates = Array.from(document.querySelectorAll('.theme-palette li'), item => {
    const name = item.querySelector('code');
    const property = name.textContent;
    const label = document.createElement(canCopy ? 'button' : 'span');
    label.className = 'swatch-value';
    const value = document.createElement('span');
    label.append(name, value);
    item.append(label);

    let timer;
    function update() {
      clearTimeout(timer);
      value.textContent = styles.getPropertyValue(property).trim();
      if (canCopy) {
        label.title = 'Copy ' + value.textContent;
        label.setAttribute('aria-label', 'Copy ' + property + ' color ' + value.textContent);
      }
    }
    if (canCopy) {
      label.type = 'button';
      value.setAttribute('role', 'status');
      label.addEventListener('click', async () => {
        const color = styles.getPropertyValue(property).trim();
        let message;
        try {
          await navigator.clipboard.writeText(color);
          message = 'Copied';
        } catch {
          message = 'Copy failed';
        }
        if (styles.getPropertyValue(property).trim() !== color) return;
        clearTimeout(timer);
        value.textContent = message;
        timer = setTimeout(update, 1600);
      });
    }
    update();
    return update;
  });
  new MutationObserver(() => updates.forEach(update => update()))
    .observe(root, { attributes: true, attributeFilter: ['data-theme'] });
})();
