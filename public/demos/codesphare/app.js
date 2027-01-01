const STORAGE_KEY = 'codesphere_demo_state';
const FOLDER_MARKER = '.keep';

let state = loadState();
let currentWsId = null;
let activeFilePath = null;
let createMode = null; // 'file' | 'folder'
let createPrefix = '';
let confirmCallback = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    // ignore corrupt storage
  }
  return { user: null, workspaces: [] };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function cleanPath(path) {
  return path.trim().replace(/\\/g, '/').replace(/\/+/g, '/').replace(/^\/+|\/+$/g, '');
}

function getCurrentWs() {
  return state.workspaces.find((w) => w.id === currentWsId) || null;
}

function defaultFiles() {
  return [
    {
      path: 'index.html',
      content: '<!doctype html>\n<html>\n<head>\n  <meta charset="UTF-8" />\n  <title>Demo Project</title>\n</head>\n<body>\n  <h1>Halo dari CodeSphere Demo!</h1>\n  <p>Edit file ini lalu buka tab Preview.</p>\n</body>\n</html>',
    },
    {
      path: 'style.css',
      content: 'body {\n  font-family: system-ui, sans-serif;\n  padding: 32px;\n  background: #0f172a;\n  color: #f8fafc;\n}',
    },
    {
      path: 'script.js',
      content: 'console.log("Demo workspace ready!");',
    },
  ];
}

// ---------- Elements ----------
const loginView = document.getElementById('login-view');
const workspacesView = document.getElementById('workspaces-view');
const studioView = document.getElementById('studio-view');

const loginForm = document.getElementById('login-form');
const loginEmail = document.getElementById('login-email');
const loginPassword = document.getElementById('login-password');
const loginError = document.getElementById('login-error');
const userEmailLabel = document.getElementById('user-email-label');

const workspacesGrid = document.getElementById('workspaces-grid');
const newWsForm = document.getElementById('new-ws-form');
const newWsName = document.getElementById('new-ws-name');

const currentWsName = document.getElementById('current-ws-name');
const fileTreeEl = document.getElementById('file-tree');
const createItemForm = document.getElementById('create-item-form');
const createItemLabel = document.getElementById('create-item-label');
const createItemInput = document.getElementById('create-item-input');

const codeEditor = document.getElementById('code-editor');
const activeFilePathEl = document.getElementById('active-file-path');
const saveStatusEl = document.getElementById('save-status');
const previewFrame = document.getElementById('preview-frame');
const sidebarEl = document.getElementById('sidebar');

const confirmModal = document.getElementById('confirm-modal');
const confirmTitle = document.getElementById('confirm-title');
const confirmDesc = document.getElementById('confirm-desc');

// ---------- Modal ----------
function askConfirm(title, desc, onOk) {
  confirmTitle.textContent = title;
  confirmDesc.textContent = desc;
  confirmCallback = onOk;
  confirmModal.classList.remove('hidden');
}

document.getElementById('confirm-cancel-btn').onclick = () => {
  confirmModal.classList.add('hidden');
  confirmCallback = null;
};

document.getElementById('confirm-ok-btn').onclick = () => {
  const fn = confirmCallback;
  confirmModal.classList.add('hidden');
  confirmCallback = null;
  if (fn) fn();
};

// ---------- View Router ----------
function render() {
  if (!state.user) {
    loginView.classList.remove('hidden');
    workspacesView.classList.add('hidden');
    studioView.classList.add('hidden');
    return;
  }

  userEmailLabel.textContent = state.user.email;

  if (!getCurrentWs()) {
    loginView.classList.add('hidden');
    workspacesView.classList.remove('hidden');
    studioView.classList.add('hidden');
    renderWorkspaces();
    return;
  }

  loginView.classList.add('hidden');
  workspacesView.classList.add('hidden');
  studioView.classList.remove('hidden');
  renderStudio();
}

// ---------- Auth (Demo only; real auth = fullcode) ----------
loginForm.onsubmit = (e) => {
  e.preventDefault();
  const email = loginEmail.value.trim();
  const pass = loginPassword.value.trim();

  if (!email || !pass) {
    loginError.classList.remove('hidden');
    return;
  }

  loginError.classList.add('hidden');
  state.user = { email };
  saveState();
  render();
};

document.getElementById('logout-btn').onclick = () => {
  state.user = null;
  currentWsId = null;
  activeFilePath = null;
  saveState();
  render();
};

// ---------- Workspaces ----------
function renderWorkspaces() {
  workspacesGrid.innerHTML = '';

  if (state.workspaces.length === 0) {
    workspacesGrid.innerHTML = '<div class="card sub">Belum ada workspace. Klik "+ Workspace Baru" untuk mulai.</div>';
    return;
  }

  state.workspaces.forEach((ws) => {
    const fileCount = ws.files.filter((f) => !f.path.endsWith('/' + FOLDER_MARKER) && f.path !== FOLDER_MARKER).length;
    const card = document.createElement('div');
    card.className = 'card ws-card';
    card.innerHTML = `
      <div class="row-between">
        <strong></strong>
        <button type="button" class="icon-btn del" title="Hapus workspace">Hapus</button>
      </div>
      <div class="small muted">${fileCount} file · localStorage</div>
    `;
    card.querySelector('strong').textContent = ws.name;
    card.onclick = () => openWorkspace(ws.id);
    card.querySelector('.del').onclick = (e) => {
      e.stopPropagation();
      askConfirm(`Hapus "${ws.name}"?`, 'Workspace ini akan dihapus dari localStorage.', () => {
        state.workspaces = state.workspaces.filter((w) => w.id !== ws.id);
        saveState();
        renderWorkspaces();
      });
    };
    workspacesGrid.appendChild(card);
  });
}

document.getElementById('open-new-ws-btn').onclick = () => {
  newWsForm.classList.remove('hidden');
  newWsName.focus();
};

document.getElementById('cancel-new-ws-btn').onclick = () => {
  newWsForm.classList.add('hidden');
  newWsName.value = '';
};

newWsForm.onsubmit = (e) => {
  e.preventDefault();
  const name = newWsName.value.trim();
  if (!name) return;

  const ws = {
    id: 'ws_' + Date.now(),
    name,
    files: defaultFiles(),
  };
  state.workspaces.push(ws);
  saveState();
  newWsName.value = '';
  newWsForm.classList.add('hidden');
  openWorkspace(ws.id);
};

function openWorkspace(id) {
  currentWsId = id;
  const ws = getCurrentWs();
  const firstFile = ws && ws.files.find((f) => !f.path.endsWith('/' + FOLDER_MARKER) && f.path !== FOLDER_MARKER);
  activeFilePath = firstFile ? firstFile.path : null;
  switchTab('code');
  render();
}

document.getElementById('back-ws-btn').onclick = () => {
  currentWsId = null;
  activeFilePath = null;
  render();
};

document.getElementById('delete-ws-btn').onclick = () => {
  const ws = getCurrentWs();
  if (!ws) return;
  askConfirm(`Hapus "${ws.name}"?`, 'Workspace dan semua file lokal akan dihapus.', () => {
    state.workspaces = state.workspaces.filter((w) => w.id !== ws.id);
    currentWsId = null;
    activeFilePath = null;
    saveState();
    render();
  });
};

// ---------- Tabs ----------
function switchTab(name) {
  document.querySelectorAll('.tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === name);
  });
  document.getElementById('tab-code').classList.toggle('hidden', name !== 'code');
  document.getElementById('tab-preview').classList.toggle('hidden', name !== 'preview');
  document.getElementById('tab-settings').classList.toggle('hidden', name !== 'settings');
  sidebarEl.classList.toggle('hidden', name === 'settings');
  if (name === 'preview') updatePreview();
}

document.querySelectorAll('.tab').forEach((btn) => {
  btn.onclick = () => switchTab(btn.dataset.tab);
});

// ---------- File & Folder Tree ----------
function openCreateForm(mode, prefix = '') {
  createMode = mode;
  createPrefix = prefix;
  createItemLabel.textContent = (mode === 'folder' ? 'Folder baru' : 'File baru') + (prefix ? ` di ${prefix}/` : '');
  createItemInput.placeholder = mode === 'folder' ? 'nama-folder' : 'nama-file.js';
  createItemInput.value = '';
  createItemForm.classList.remove('hidden');
  createItemInput.focus();
}

document.getElementById('new-file-btn').onclick = () => openCreateForm('file', '');
document.getElementById('new-folder-btn').onclick = () => openCreateForm('folder', '');
document.getElementById('cancel-item-btn').onclick = () => {
  createItemForm.classList.add('hidden');
};

createItemForm.onsubmit = (e) => {
  e.preventDefault();
  const ws = getCurrentWs();
  const raw = cleanPath(createItemInput.value);
  if (!ws || !raw) return;

  const fullPath = createPrefix ? `${createPrefix}/${raw}` : raw;

  if (createMode === 'folder') {
    const marker = `${fullPath}/${FOLDER_MARKER}`;
    if (!ws.files.some((f) => f.path === marker || f.path.startsWith(fullPath + '/'))) {
      ws.files.push({ path: marker, content: '' });
    }
  } else {
    if (!ws.files.some((f) => f.path === fullPath)) {
      ws.files.push({ path: fullPath, content: '' });
    }
    activeFilePath = fullPath;
    switchTab('code');
  }

  saveState();
  createItemForm.classList.add('hidden');
  renderStudio();
};

function buildTree(files) {
  const root = { children: {} };
  files.forEach((file) => {
    const parts = cleanPath(file.path).split('/');
    let cur = root;
    parts.forEach((part, idx) => {
      if (idx === parts.length - 1) {
        if (part === FOLDER_MARKER) return;
        cur.children[part] = { type: 'file', name: part, path: file.path };
      } else {
        if (!cur.children[part]) {
          cur.children[part] = {
            type: 'folder',
            name: part,
            path: parts.slice(0, idx + 1).join('/'),
            children: {},
          };
        }
        cur = cur.children[part];
      }
    });
  });
  return root;
}

function renderTreeNodes(container, children, depth) {
  const ws = getCurrentWs();
  const items = Object.values(children).sort((a, b) => {
    if (a.type !== b.type) return a.type === 'folder' ? -1 : 1;
    return a.name.localeCompare(b.name);
  });

  items.forEach((node) => {
    const row = document.createElement('div');
    row.className = 'tree-row' + (node.path === activeFilePath ? ' active' : '');
    row.style.paddingLeft = `${8 + depth * 14}px`;

    const name = document.createElement('span');
    name.className = 'tree-name';
    name.textContent = (node.type === 'folder' ? '📁 ' : '📄 ') + node.name;
    row.appendChild(name);

    const actions = document.createElement('div');
    actions.className = 'btn-group';

    if (node.type === 'folder') {
      const addFileBtn = document.createElement('button');
      addFileBtn.type = 'button';
      addFileBtn.className = 'icon-btn';
      addFileBtn.textContent = '+';
      addFileBtn.title = 'Buat file di folder ini';
      addFileBtn.onclick = (e) => {
        e.stopPropagation();
        openCreateForm('file', node.path);
      };
      actions.appendChild(addFileBtn);
    }

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'icon-btn del';
    delBtn.textContent = '×';
    delBtn.title = 'Hapus';
    delBtn.onclick = (e) => {
      e.stopPropagation();
      if (node.type === 'folder') {
        askConfirm(`Hapus folder "${node.path}"?`, 'Semua file di dalam folder ini akan dihapus.', () => {
          ws.files = ws.files.filter((f) => !f.path.startsWith(node.path + '/'));
          if (activeFilePath && activeFilePath.startsWith(node.path + '/')) activeFilePath = null;
          saveState();
          renderStudio();
        });
      } else {
        askConfirm(`Hapus file "${node.path}"?`, 'File ini akan dihapus dari localStorage.', () => {
          ws.files = ws.files.filter((f) => f.path !== node.path);
          if (activeFilePath === node.path) activeFilePath = null;
          saveState();
          renderStudio();
        });
      }
    };
    actions.appendChild(delBtn);

    row.appendChild(actions);

    if (node.type === 'file') {
      row.onclick = () => {
        activeFilePath = node.path;
        switchTab('code');
        renderStudio();
      };
    }

    container.appendChild(row);
    if (node.type === 'folder') {
      renderTreeNodes(container, node.children, depth + 1);
    }
  });
}

function renderStudio() {
  const ws = getCurrentWs();
  if (!ws) return;

  currentWsName.textContent = ws.name;
  fileTreeEl.innerHTML = '';
  const tree = buildTree(ws.files);
  renderTreeNodes(fileTreeEl, tree.children, 0);

  const file = ws.files.find((f) => f.path === activeFilePath);
  if (file) {
    activeFilePathEl.textContent = file.path;
    codeEditor.value = file.content;
    codeEditor.disabled = false;
  } else {
    activeFilePathEl.textContent = 'Pilih file...';
    codeEditor.value = '';
    codeEditor.disabled = true;
  }
}

// Auto-save to localStorage
codeEditor.oninput = () => {
  const ws = getCurrentWs();
  const file = ws && ws.files.find((f) => f.path === activeFilePath);
  if (!file) return;
  file.content = codeEditor.value;
  saveState();
  saveStatusEl.textContent = 'Tersimpan di localStorage';
};

// ---------- Live Preview ----------
function updatePreview() {
  const ws = getCurrentWs();
  if (!ws) return;
  const htmlFile = ws.files.find((f) => f.path === 'index.html');
  const cssFile = ws.files.find((f) => f.path === 'style.css');
  const jsFile = ws.files.find((f) => f.path === 'script.js');

  let html = htmlFile ? htmlFile.content : '<p>Buat file index.html untuk melihat preview.</p>';
  if (cssFile) {
    html = html.includes('</head>')
      ? html.replace('</head>', `<style>${cssFile.content}</style></head>`)
      : `<style>${cssFile.content}</style>${html}`;
  }
  if (jsFile) {
    html = html.includes('</body>')
      ? html.replace('</body>', `<script>${jsFile.content}<\/script></body>`)
      : `${html}<script>${jsFile.content}<\/script>`;
  }
  previewFrame.srcdoc = html;
}

document.getElementById('reload-preview-btn').onclick = updatePreview;

// ---------- Boot ----------
render();
