document.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;

  const target = event.target;
  if (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

  const selector = event.key === 'ArrowLeft' ? '.project-previous' : '.project-next';
  const link = document.querySelector(selector);
  if (!link) return;

  event.preventDefault();
  window.location.assign(link.href);
});
