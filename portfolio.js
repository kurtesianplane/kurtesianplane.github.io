// Directory listing data (simulate file structure)
const directoryStructure = [
  { name: 'home', type: 'dir', date: '2026-02-21 14:07', size: '-' },
  { name: 'about', type: 'dir', date: '2026-02-21 14:07', size: '-' },
  { name: 'projects', type: 'dir', date: '2026-02-21 14:07', size: '-' },
  { name: 'skills', type: 'dir', date: '2026-02-21 14:07', size: '-' },
  { name: 'contact', type: 'dir', date: '2026-02-21 14:07', size: '-' },
  { name: 'portfolio_data.txt', type: 'file', date: '2026-02-21 14:07', size: '2.1 KB' },
  { name: 'portfolio.js', type: 'file', date: '2026-02-21 14:07', size: '3.2 KB' },
  { name: 'index.html', type: 'file', date: '2026-02-21 14:07', size: '6.5 KB' },
];

function renderDirectoryListing() {
  const pre = document.querySelector('.dir-listing');
  if (!pre) return;
  let out = '';
  out += '. (current directory)\n';
  out += '.. (parent directory)\n\n';
  out += 'Name'.padEnd(32) + 'Last modified'.padEnd(24) + 'Size\n';
  out += '-'.repeat(60) + '\n';
  directoryStructure.forEach(entry => {
    let name = entry.type === 'dir' ? entry.name + '/' : entry.name;
    let row = name.padEnd(32) + entry.date.padEnd(24) + entry.size;
    out += row + '\n';
  });
  pre.textContent = out;
  // Add the light/dark mode toggle link (not in folders)
  const toggle = document.createElement('span');
  toggle.innerHTML = '[ <a href="#" class="toggle-link" id="toggle_theme">toggle_theme</a> ]';
  pre.appendChild(document.createElement('br'));
  pre.appendChild(toggle);
  // Add click listeners
  setTimeout(() => {
    document.querySelectorAll('.dir-link').forEach(link => {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        showSection(this.dataset.section);
      });
    });
      const toggle = document.getElementById('toggle_theme');
      if (toggle) {
        toggle.addEventListener('click', function(e) {
          e.preventDefault();
          toggleTheme();
        });
      }
  }, 0);
  }

  function toggleTheme() {
    const body = document.body;
    if (body.classList.contains('dark')) {
      body.classList.remove('dark');
      body.classList.add('light');
    } else if (body.classList.contains('light')) {
      body.classList.remove('light');
      body.classList.add('dark');
    } else {
      // Default: switch to dark
      body.classList.add('dark');
    }
  }

function showSection(section) {
  // Hide directory
  document.getElementById('directory').style.display = 'none';
  // Hide all other sections
  ['home','about','projects','skills','contact'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  });
  // Show the requested section
  const sec = document.getElementById(section);
  if (sec) sec.style.display = 'block';
}

function showDirectory() {
  // Hide all sections
  ['home','about','projects','skills','contact'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  });
  // Show directory
  document.getElementById('directory').style.display = 'block';
}
async function loadPortfolioData() {
  const response = await fetch('portfolio_data.txt');
  return await response.json();
}

function updateHome(home) {
  document.querySelector('.home-box .hello').textContent = '> ' + (home.hello || '');
  document.querySelector('.home-box .intro .name').textContent = home.name || '';
  document.querySelector('.home-box .intro').innerHTML = `i am <span class="name">${home.name || ''}</span>, ${home.intro || ''}`;
  document.querySelector('.home-box .meta').innerHTML =
    `<p>last_updated: ${home.last_updated}</p><p>records_total: ${home.records_total}</p><p>uptime: ${home.uptime}</p>`;
}

function updateTable(section, data) {
  const table = document.querySelector(`.section#${section} .table`);
  if (!table) return;
  table.querySelectorAll('.row, .row-detail, .row-toggle').forEach(e => e.remove());
  data.forEach((item, idx) => {
    const rowId = `${section[0]}${idx+1}`;
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.className = 'row-toggle';
    input.id = rowId;
    table.appendChild(input);

    const label = document.createElement('label');
    label.className = 'row';
    label.setAttribute('for', rowId);
    // Add id field
    const idDiv = document.createElement('div');
    idDiv.className = 'id';
    idDiv.textContent = idx + 1;
    label.appendChild(idDiv);
    // Add field and value
    const fieldDiv = document.createElement('div');
    fieldDiv.className = 'field';
    fieldDiv.textContent = item.field || '';
    label.appendChild(fieldDiv);
    const valueDiv = document.createElement('div');
    valueDiv.className = 'value';
    valueDiv.textContent = item.value || '';
    label.appendChild(valueDiv);
    if (item.link) {
      const tag = document.createElement('span');
      tag.className = 'tag';
      tag.textContent = '[has_link]';
      valueDiv.appendChild(tag);
    }
    if (section === 'projects' && item.status) {
      const statusTag = document.createElement('span');
      statusTag.className = 'tag';
      statusTag.textContent = item.status === 'in progress' ? '[in progress]' : item.status === 'planned' ? '[planned]' : '';
      statusTag.style.marginLeft = '8px';
      statusTag.style.color = item.status === 'in progress' ? '#22c55e' : item.status === 'planned' ? '#3b82f6' : '';
      valueDiv.appendChild(statusTag);
    }
    table.appendChild(label);

    const detail = document.createElement('div');
    detail.className = 'row-detail';
    detail.innerHTML = `<div class="comment">-- row detail --</div>`;
    Object.keys(item).forEach(k => {
      if (k === 'link') {
        detail.innerHTML += `<p><span class="label">link: </span><a href="${item.link}" target="_blank">${item.link}</a></p>`;
      } else {
        detail.innerHTML += `<p><span class="label">${k}: </span><span class="val">${item[k]}</span></p>`;
      }
    });
    table.appendChild(detail);
  });
  // Update footer
  let footer = table.querySelector('.table-footer');
  if (!footer) {
    footer = document.createElement('div');
    footer.className = 'table-footer';
    table.appendChild(footer);
  }
  footer.textContent = `(${data.length} rows)`;
}

function updatePortfolioSections(data) {
  updateHome(data.home);
  updateTable('about', data.about);
  updateTable('projects', data.projects);
  updateTable('skills', data.skills);
  updateTable('contact', data.contact);
}

window.addEventListener('DOMContentLoaded', async () => {
  const data = await loadPortfolioData();
  updatePortfolioSections(data);
  renderDirectoryListing();
  // Add back-to-directory links to each section
  ['home','about','projects','skills','contact'].forEach(id => {
    const sec = document.getElementById(id);
    if (sec) {
      let back = document.createElement('div');
      back.innerHTML = '<a href="#" style="color:#0ff;text-decoration:underline;font-size:13px;display:inline-block;margin-bottom:12px;">&lt; Back to directory</a>';
      back.addEventListener('click', function(e) {
        e.preventDefault();
        showDirectory();
      });
      sec.insertBefore(back, sec.firstChild);
    }
  });
});
