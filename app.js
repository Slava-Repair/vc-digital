'use strict';
const content = window.VC_CONTENT;
const whatsapp = `https://wa.me/${content.contact.international}`;
document.querySelectorAll('.contact-whatsapp').forEach(a => a.href = whatsapp);
document.querySelectorAll('.contact-email').forEach(a => {a.href = `mailto:${content.contact.email}`; if(a.closest('.contact-details')) a.textContent = content.contact.email;});
document.querySelectorAll('.contact-phone').forEach(a => {a.href = `tel:+${content.contact.international}`; a.textContent = content.contact.phone;});

const mobileToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
mobileToggle.addEventListener('click', () => {const open = mobileToggle.getAttribute('aria-expanded') !== 'true'; mobileToggle.setAttribute('aria-expanded', String(open)); mobileToggle.setAttribute('aria-label',open ? 'סגירת התפריט' : 'פתיחת התפריט'); navigation.classList.toggle('is-open',open);});
navigation.querySelectorAll('a').forEach(a => a.addEventListener('click',() => {mobileToggle.setAttribute('aria-expanded','false');mobileToggle.setAttribute('aria-label','פתיחת התפריט');navigation.classList.remove('is-open');}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){mobileToggle.setAttribute('aria-expanded','false');navigation.classList.remove('is-open');}});

const grid = document.querySelector('#portfolio-grid');
const dialog = document.querySelector('#detail-dialog');
const dialogContent = document.querySelector('#dialog-content');
let dialogTrigger;
const visualIcons = {
  film:'<svg viewBox="0 0 100 76"><rect x="13" y="9" width="74" height="58" rx="6"/><path d="M24 9v58m52-58v58M13 24h11m-11 14h11m-11 14h11m52-28h11M76 38h11M76 52h11"/><path class="play-path" d="m43 26 19 12-19 12z"/></svg>',
  photo:'<svg viewBox="0 0 100 76"><rect x="15" y="7" width="70" height="62" rx="5"/><circle cx="63" cy="25" r="7"/><path d="m15 57 23-23 22 22 11-11 14 14"/></svg>',
  wave:'<div class="wave-bars">'+Array.from({length:29},(_,i)=>`<i style="--h:${15+((i*31+i*i*7)%65)}%"></i>`).join('')+'</div>',
  web:'<svg viewBox="0 0 100 76"><rect x="9" y="10" width="82" height="56" rx="5"/><path d="M9 24h82m-72-7h1m7 0h1m7 0h1M21 36h25v19H21zm35 0h23M56 45h23m-23 9h17"/></svg>'
};
function openDialog(trigger, fill){dialogTrigger=trigger;dialogContent.replaceChildren();fill(dialogContent);dialog.showModal();document.body.classList.add('dialog-open');}
function closeDialog(){dialog.close();}
function setImageExpanded(expanded) {
  dialog.classList.toggle('image-expanded', expanded);
  const toggle = dialogContent.querySelector('.image-expand');
  if (toggle) {
    toggle.setAttribute('aria-pressed', String(expanded));
    toggle.setAttribute('aria-label', expanded ? 'חזרה לגודל רגיל' : 'הצגה במסך מלא');
    toggle.title = expanded ? 'חזרה לגודל רגיל' : 'הצגה במסך מלא';
    toggle.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (expanded ? 'M3 8h5V3m8 0v5h5M8 21v-5H3m18 0h-5v5' : 'M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5') + '"/></svg>';
  }
}
dialog.addEventListener('cancel', event => {
  if (dialog.classList.contains('image-expanded')) {
    event.preventDefault();
    setImageExpanded(false);
  }
});
function openPortfolioImage(trigger, item) {
  openDialog(trigger, container => {
    const title = document.createElement('h2');
    title.id = 'dialog-title';
    title.textContent = item.title;
    const viewer = document.createElement('div');
    viewer.className = 'image-viewer';
    const imageButton = document.createElement('button');
    imageButton.type = 'button';
    imageButton.className = 'image-surface';
    imageButton.setAttribute('aria-label', 'הגדלת התמונה: ' + item.title);
    const image = document.createElement('img');
    image.src = item.image;
    image.alt = item.alt || item.title;
    image.className = 'dialog-image';
    imageButton.append(image);
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'image-expand';
    toggle.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/></svg>';
    toggle.addEventListener('click', () => setImageExpanded(!dialog.classList.contains('image-expanded')));
    imageButton.addEventListener('click', () => setImageExpanded(!dialog.classList.contains('image-expanded')));
    viewer.append(imageButton, toggle);
    container.append(title, viewer);
    setImageExpanded(false);
  });
}
dialog.querySelector('.dialog-close').addEventListener('click',closeDialog);
dialog.addEventListener('close', () => {
  const video = dialogContent.querySelector('video');
  if (video) {
    video.pause();
    video.removeAttribute('src');
    video.load();
  }
  dialog.classList.remove('image-expanded');
  dialogContent.replaceChildren();
  document.body.classList.remove('dialog-open');
  dialogTrigger?.focus();
});
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog();}});

function openPortfolioVideo(trigger, item) {
  openDialog(trigger, container => {
    const title = document.createElement('h2');
    title.id = 'dialog-title';
    title.textContent = item.title;
    container.append(title);

    if (item.type === 'video') {
      const video = document.createElement('video');
      video.className = 'video-frame local-video';
      video.setAttribute('aria-labelledby', title.id);
      video.controls = true;
      video.playsInline = true;
      video.preload = 'metadata';
      video.src = item.src;
      if (item.image) video.poster = item.image;
      container.append(video);
      return;
    }

    const id = String(item.youtubeId || '');
    if (!/^[a-zA-Z0-9_-]{11}$/.test(id)) {
      const message = document.createElement('p');
      message.textContent = 'הסרטון אינו זמין כרגע.';
      container.append(message);
      return;
    }
    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`;
    frame.title = item.title;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture';
    frame.allowFullscreen = true;
    frame.className = 'video-frame';
    container.append(frame);
  });
}

function renderPortfolio(filter='all'){
  grid.dataset.filter = filter;
  grid.replaceChildren();
  content.portfolio.filter(item=>filter==='all'||item.category===filter).forEach(item=>{
    const article=document.createElement('article');article.className=`work-card work-${item.category}`;article.dataset.category=item.category;
    const isVideo = item.type === 'video' || item.type === 'youtube';
    const isSite = item.type === 'site';
    const visual = document.createElement(isSite ? 'a' : item.type === 'image' || isVideo ? 'button' : 'div');
    visual.className = `work-visual ${item.type === 'placeholder' ? 'placeholder visual-' + item.visual : 'has-image'}`;
    if(item.type==='image'){
      visual.type='button';visual.setAttribute('aria-label',`פתיחה: ${item.title}`);
      const img=document.createElement('img');img.src=item.image;img.alt=item.alt||item.title;img.loading='lazy';img.width=item.width??1254;img.height=item.height??1254;visual.append(img);
      const expand=document.createElement('span');expand.className='expand-mark';expand.textContent='+';expand.setAttribute('aria-hidden','true');visual.append(expand);
      visual.addEventListener('click', () => openPortfolioImage(visual, item));
    } else if(isVideo){
      visual.type = 'button';
      visual.setAttribute('aria-label', `צפייה: ${item.title}`);
      if (item.image) {
        const img = document.createElement('img');
        img.src = item.image;
        img.alt = '';
        img.loading = 'lazy';
        visual.append(img);
      }
      const play = document.createElement('span');
      play.className = 'video-play';
      play.setAttribute('aria-hidden', 'true');
      play.textContent = '▶';
      visual.append(play);
      visual.addEventListener('click', () => openPortfolioVideo(visual, item));
    } else if (isSite) {
      visual.href = item.url;
      visual.classList.add('site-visual');
      visual.setAttribute('aria-label', `לאתר ${item.title}`);
      const address = document.createElement('span');
      address.className = 'site-address';
      address.dir = 'ltr';
      address.textContent = new URL(item.url).hostname;
      const image = document.createElement('img');
      image.src = item.image;
      image.alt = item.alt;
      image.loading = 'lazy';
      visual.append(address, image);
    } else {visual.setAttribute('aria-hidden','true');visual.innerHTML=visualIcons[item.visual]||visualIcons.photo;const badge=document.createElement('span');badge.className='coming-badge';badge.textContent='העבודות יעלו בקרוב';visual.append(badge);}
    const info=document.createElement('div');info.className='work-info';const label=document.createElement('span');label.className='work-label';label.textContent=item.label;const h3=document.createElement('h3');h3.textContent=item.title;const description=document.createElement('p');description.textContent=item.description;info.append(label,h3,description);
    if (isSite) {
      const details = document.createElement('ul');
      details.className = 'work-details';
      item.details.forEach(text => {
        const detail = document.createElement('li');
        detail.textContent = text;
        details.append(detail);
      });
      const link = document.createElement('a');
      link.href = item.url;
      link.className = 'button button-outline work-site-link';
      link.textContent = `לאתר ${item.title}`;
      info.append(details, link);
    }
    if (item.pdf) {
      const link = document.createElement('a');
      link.href = item.pdf;
      link.target = '_blank';
      link.rel = 'noopener';
      link.className = 'button button-outline work-site-link';
      link.textContent = 'לפתיחת קובץ ה־PDF';
      link.style.marginBlockStart = '1rem';
      info.append(link);
    }
    article.append(visual,info);grid.append(article);
  });
}
const portfolioFilters = [...document.querySelectorAll('.portfolio-filters .filter')];
function selectPortfolioFilter(filter) {
  portfolioFilters.forEach(button => {
    const active = button.dataset.filter === filter;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  renderPortfolio(filter);
}
portfolioFilters.forEach(button => {
  button.addEventListener('click', () => selectPortfolioFilter(button.dataset.filter));
});
document.querySelectorAll('.service-detail').forEach(button=>button.addEventListener('click',()=>{const service=content.services[button.dataset.service];openDialog(button,container=>{const eyebrow=document.createElement('p');eyebrow.className='eyebrow';eyebrow.textContent='שירותי VC Digital';const title=document.createElement('h2');title.id='dialog-title';title.textContent=service.title;const intro=document.createElement('p');intro.textContent=service.intro;const ul=document.createElement('ul');service.items.forEach(text=>{const li=document.createElement('li');li.textContent=text;ul.append(li);});const note=document.createElement('p');note.className='dialog-note';note.textContent=service.note;const link=document.createElement('a');link.className='button button-primary';link.textContent='בואו נדבר בוואטסאפ';link.href=`${whatsapp}?text=${encodeURIComponent('היי סלבה! אשמח לפרטים על השירות: '+service.title+'.')}`;link.target='_blank';link.rel='noopener noreferrer';container.append(eyebrow,title,intro,ul,note,link);});}));
const portfolioParams = new URLSearchParams(location.search);
const linkedFilter = portfolioParams.get('portfolio') ?? (portfolioParams.get('view') === 'room-to-shine' ? 'web' : 'all');
selectPortfolioFilter(portfolioFilters.some(button => button.dataset.filter === linkedFilter) ? linkedFilter : 'all');
document.querySelector('#year').textContent=String(new Date().getFullYear());

