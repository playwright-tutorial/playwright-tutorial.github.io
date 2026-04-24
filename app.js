const manifest = await (await fetch('manifest.json')).json();

document.title = manifest.title;
document.getElementById('site-title').textContent = manifest.title;

const toc = document.getElementById('toc');
for (const ch of manifest.chapters) {
  const li = document.createElement('li');
  const a = document.createElement('a');
  a.href = `#/${ch.slug}`;
  a.textContent = `${ch.number}. ${ch.title}`;
  a.className = 'block px-2 py-1 rounded hover:bg-white/5 text-fg no-underline';
  a.dataset.slug = ch.slug;
  li.appendChild(a);
  toc.appendChild(li);
}

const sidebarToggle = document.getElementById('sidebar-toggle');
const sidebarContent = document.getElementById('sidebar-content');
const sidebarIcon = document.getElementById('sidebar-toggle-icon');
sidebarToggle.addEventListener('click', () => {
  const hidden = sidebarContent.classList.toggle('hidden');
  sidebarToggle.setAttribute('aria-expanded', String(!hidden));
  sidebarIcon.style.transform = hidden ? '' : 'rotate(180deg)';
});

window.addEventListener('hashchange', route);
route();

async function route() {
  const slug = location.hash.replace(/^#\//, '') || manifest.chapters[0].slug;
  const chapter = manifest.chapters.find(c => c.slug === slug) ?? manifest.chapters[0];

  const md = await (await fetch(chapter.file)).text();
  const content = document.getElementById('content');
  content.innerHTML = marked.parse(md);

  content.querySelectorAll('pre code').forEach(el => {
    if (window.hljs) hljs.highlightElement(el);
  });

  wrapTables(content);
  addCopyButtons(content);
  updateActiveSidebar(chapter.slug);
  updatePager(chapter);
  closeSidebarOnMobile();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function updateActiveSidebar(slug) {
  for (const a of document.querySelectorAll('#toc a')) {
    if (a.dataset.slug === slug) {
      a.classList.add('text-accent', 'font-semibold', 'bg-white/5');
      a.setAttribute('aria-current', 'page');
      a.scrollIntoView({ block: 'nearest' });
    } else {
      a.classList.remove('text-accent', 'font-semibold', 'bg-white/5');
      a.removeAttribute('aria-current');
    }
  }
}

function updatePager(chapter) {
  const idx = manifest.chapters.findIndex(c => c.slug === chapter.slug);
  const prevEl = document.getElementById('prev');
  const nextEl = document.getElementById('next');

  if (idx > 0) {
    const p = manifest.chapters[idx - 1];
    prevEl.href = `#/${p.slug}`;
    prevEl.textContent = `← ${p.title}`;
    prevEl.classList.remove('invisible');
  } else {
    prevEl.textContent = '';
    prevEl.removeAttribute('href');
    prevEl.classList.add('invisible');
  }

  if (idx < manifest.chapters.length - 1) {
    const n = manifest.chapters[idx + 1];
    nextEl.href = `#/${n.slug}`;
    nextEl.textContent = `${n.title} →`;
    nextEl.classList.remove('invisible');
  } else {
    nextEl.textContent = '';
    nextEl.removeAttribute('href');
    nextEl.classList.add('invisible');
  }
}

function closeSidebarOnMobile() {
  if (window.innerWidth >= 768) return;
  if (!sidebarContent.classList.contains('hidden')) {
    sidebarContent.classList.add('hidden');
    sidebarToggle.setAttribute('aria-expanded', 'false');
    sidebarIcon.style.transform = '';
  }
}

const CLIPBOARD_SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
const CHECK_SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';

function wrapTables(container) {
  container.querySelectorAll('table').forEach(table => {
    if (table.parentElement?.classList.contains('table-wrap')) return;
    const wrapper = document.createElement('div');
    wrapper.className = 'table-wrap overflow-x-auto';
    table.parentNode.insertBefore(wrapper, table);
    wrapper.appendChild(table);
  });
}

function addCopyButtons(container) {
  container.querySelectorAll('pre').forEach(pre => {
    if (pre.querySelector('.copy-btn')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy-btn absolute top-2 right-2 p-1.5 rounded bg-white/5 hover:bg-white/10 text-muted hover:text-fg transition';
    btn.setAttribute('aria-label', 'Copy code to clipboard');
    btn.innerHTML = CLIPBOARD_SVG;
    btn.addEventListener('click', async () => {
      const code = pre.querySelector('code');
      const text = code ? code.innerText : pre.innerText;
      try {
        await navigator.clipboard.writeText(text);
        btn.innerHTML = CHECK_SVG;
        btn.classList.add('text-accent');
        setTimeout(() => {
          btn.innerHTML = CLIPBOARD_SVG;
          btn.classList.remove('text-accent');
        }, 1500);
      } catch {
        btn.setAttribute('aria-label', 'Copy failed');
      }
    });
    pre.appendChild(btn);
  });
}
