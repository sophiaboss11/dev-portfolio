async function loadProjectCaptions() {
  const cards = document.querySelectorAll('.project-card[data-portfolio-item-number]');
  if (!cards.length) return;

  try {
    const response = await fetch('project-captions.json', { cache: 'no-store' });
    if (!response.ok) throw new Error(`Request failed with status ${response.status}`);

    const captions = await response.json();
    const captionsByNumber = new Map(captions.map(caption => [String(caption.portfolioItemNumber), caption]));

    cards.forEach(card => {
      const caption = captionsByNumber.get(card.dataset.portfolioItemNumber);
      if (!caption) return;

      const title = card.querySelector('.project-title');
      const description = card.querySelector('.project-description');
      if (!title || !description) return;

      title.textContent = caption.header;
      description.textContent = caption.description;
      card.setAttribute('aria-label', `Open ${caption.header}`);

      const image = card.querySelector('img');
      if (image) image.alt = caption.header;
    });
  } catch (error) {
    console.error('Could not load project captions from project-captions.json.', error);
  }
}

loadProjectCaptions();

async function loadProjectCaptions() {
  const cards = document.querySelectorAll('.project-card[data-portfolio-item-number]');
  if (!cards.length) return;

  try {
    const response = await fetch('project-captions.json', { cache: 'no-store' });
    if (!response.ok) throw new Error(`Request failed with status ${response.status}`);

    const captions = await response.json();
    const captionsByNumber = new Map(captions.map(caption => [String(caption.portfolioItemNumber), caption]));

    cards.forEach(card => {
      const caption = captionsByNumber.get(card.dataset.portfolioItemNumber);
      if (!caption) return;

      const title = card.querySelector('.project-title');
      const description = card.querySelector('.project-description');
      if (!title || !description) return;

      title.textContent = caption.header;
      description.innerHTML = caption.description;
      card.setAttribute('aria-label', `Open ${caption.header}`);

      const image = card.querySelector('img');
      if (image) image.alt = caption.header;
    });
  } catch (error) {
    console.error('Could not load project captions from project-captions.json.', error);
  }
}

loadProjectCaptions();

const filters=document.querySelectorAll('.filter'),cards=document.querySelectorAll('.project-card'),copyButtons=document.querySelectorAll('.copy-button'),contactHandles=document.querySelectorAll('.contact-footer-handle'),closeButtons=document.querySelectorAll('.contact-close'),contactMenus=document.querySelectorAll('.contact-menu'),contactPanels=document.querySelectorAll('.contact-panel'); let savedPosition=null; try{savedPosition=JSON.parse(localStorage.getItem('contactWidgetPosition'));}catch{} if(savedPosition&&Number.isFinite(savedPosition.left)&&Number.isFinite(savedPosition.top)){contactPanels.forEach(p=>{p.style.left=`${savedPosition.left}px`;p.style.top=`${savedPosition.top}px`;p.classList.add('is-dragged');});} filters.forEach(f=>f.addEventListener('click',()=>{const s=f.dataset.filter;filters.forEach(b=>b.classList.toggle('is-selected',b===f));cards.forEach(c=>{c.hidden=s!=='all'&&!c.dataset.category.split(' ').includes(s);});})); copyButtons.forEach(b=>b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);}catch{const i=document.createElement('textarea');i.value=b.dataset.copy;i.style.position='fixed';i.style.opacity='0';document.body.appendChild(i);i.select();document.execCommand('copy');i.remove();}const l=b.querySelector('.copy-text'),o=l.innerHTML;l.textContent='Copied!';setTimeout(()=>l.innerHTML=o,1200);})); contactHandles.forEach(h=>h.addEventListener('pointerdown',e=>{const p=h.closest('.contact-panel'),r=p.getBoundingClientRect(),startX=e.clientX,startY=e.clientY,ox=startX-r.left,oy=startY-r.top;let dragging=false;const move=m=>{if(!dragging){if(Math.hypot(m.clientX-startX,m.clientY-startY)<3)return;dragging=true;p.classList.add('is-dragged');p.style.left=`${r.left}px`;p.style.top=`${r.top}px`;}p.style.left=`${m.clientX-ox}px`;p.style.top=`${m.clientY-oy}px`;},stop=()=>{if(p.hasPointerCapture(e.pointerId))p.releasePointerCapture(e.pointerId);p.removeEventListener('pointermove',move);p.removeEventListener('pointerup',stop);p.removeEventListener('pointercancel',stop);if(dragging)localStorage.setItem('contactWidgetPosition',JSON.stringify({left:parseFloat(p.style.left),top:parseFloat(p.style.top)}));};p.setPointerCapture(e.pointerId);p.addEventListener('pointermove',move);p.addEventListener('pointerup',stop);p.addEventListener('pointercancel',stop);e.preventDefault();})); closeButtons.forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();const p=b.closest('.contact-panel');p.classList.add('is-closed');p.classList.remove('is-dragged');p.style.left='';p.style.top='';localStorage.removeItem('contactWidgetPosition');})); contactMenus.forEach(m=>m.addEventListener('mouseenter',()=>{m.querySelector('.contact-panel').classList.remove('is-closed');}));
