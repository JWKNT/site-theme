// The links remain downloads. Show the drawing and its existing description
// beside the list, including when the visitor moves through it with Tab.
(() => {
  const list = document.querySelector('.symbol-set ul');
  const view = document.querySelector('.symbol-view');
  const wide = matchMedia('(min-width: 60rem)');
  let current;
  function show(link) {
    if (!wide.matches || !link || current === link) return;
    current?.removeAttribute('data-preview');
    current = link;
    link.setAttribute('data-preview', '');
    const image = link.querySelector('img').cloneNode(false);
    image.loading = 'eager';
    view.querySelector('div').replaceChildren(image);
    view.querySelector('strong').textContent = link.querySelector('.symbol-name').textContent;
    view.querySelector('span').textContent = link.title;
    view.hidden = false;
  }
  function refresh() {
    if (wide.matches) show(list.querySelector('a:focus') || list.querySelector('a'));
    else {
      current?.removeAttribute('data-preview');
      current = null;
      view.hidden = true;
    }
  }
  for (const event of ['focusin', 'pointermove']) {
    list.addEventListener(event, e => show(e.target.closest('a')));
  }
  wide.addEventListener('change', refresh);
  refresh();
})();
