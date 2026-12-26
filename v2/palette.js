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
  // Use the same palette properties for the example, the calculation and
  // the clipboard. Keep low-contrast pairs confined to the sample letters.
  const pair = document.querySelector('.color-pair');
  const text = pair.querySelector('#pair-text');
  const paper = pair.querySelector('#pair-paper');
  const sample = pair.querySelector('.pair-sample');
  const ratio = pair.querySelector('output');
  for (const token of document.querySelectorAll('.theme-palette code')) {
    const key = token.textContent;
    text.add(new Option(key, key));
    paper.add(new Option(key, key));
  }
  text.value = '--blue';
  paper.value = '--paper';
  // The design system uses six-digit sRGB tokens in both modes.
  function luminance(hex) {
    if (!/^#[a-f0-9]{6}$/i.test(hex)) return NaN;
    const [r,g,b] = hex.slice(1).match(/../g).map(byte => {
      const c = parseInt(byte,16) / 255;
      return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
    });
    return r * .2126 + g * .7152 + b * .0722;
  }
  function showPair() {
    sample.style.color = 'var(' + text.value + ')';
    sample.style.backgroundColor = 'var(' + paper.value + ')';
    const a = luminance(styles.getPropertyValue(text.value).trim());
    const b = luminance(styles.getPropertyValue(paper.value).trim());
    const value = (Math.max(a,b) + .05) / (Math.min(a,b) + .05);
    ratio.value = Number.isFinite(value) ? value.toFixed(2) + ' ∶ 1' : 'Unavailable';
  }
  pair.hidden = false;
  pair.addEventListener('change', showPair);
  window.JehlpUI?.enhance(pair);
  updates.push(showPair);
  showPair();
  new MutationObserver(() => updates.forEach(update => update()))
    .observe(root, { attributes: true, attributeFilter: ['data-theme'] });
})();
