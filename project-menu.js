async function loadProjectMenuTitles() {
  const items = document.querySelectorAll('.project-menu [data-portfolio-item-number]');
  if (!items.length) return;

  try {
    const response = await fetch('project-captions.json', { cache: 'no-store' });
    if (!response.ok) return;

    const captions = await response.json();
    const captionsByNumber = new Map(captions.map(caption => [String(caption.portfolioItemNumber), caption.header]));

    items.forEach(item => {
      const title = captionsByNumber.get(item.dataset.portfolioItemNumber);
      if (title) item.textContent = title;
    });
  } catch {}
}

loadProjectMenuTitles();

async function loadProjectMenuTitles() {
  const items = document.querySelectorAll('.project-menu [data-portfolio-item-number]');
  if (!items.length) return;

  try {
    const response = await fetch('project-captions.json', { cache: 'no-store' });
    if (!response.ok) return;

    const captions = await response.json();
    const captionsByNumber = new Map(captions.map(caption => [String(caption.portfolioItemNumber), caption.header]));

    items.forEach(item => {
      const title = captionsByNumber.get(item.dataset.portfolioItemNumber);
      if (title) item.textContent = title;
    });
  } catch {}
}

loadProjectMenuTitles();

document.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

  const isPrevious = event.key === 'ArrowLeft' || event.key === 'ArrowUp';
  const isNext = event.key === 'ArrowRight' || event.key === 'ArrowDown';
  if (!isPrevious && !isNext) return;

  const target = event.target;
  if (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

  const links = Array.from(document.querySelectorAll('.project-menu a'));
  if (!links.length) return;

  const currentIndex = links.findIndex(link => link.getAttribute('aria-current') === 'page');
  if (currentIndex === -1) return;

  const offset = isPrevious ? -1 : 1;
  const nextIndex = (currentIndex + offset + links.length) % links.length;

  event.preventDefault();
  window.location.assign(links[nextIndex].href);
});
