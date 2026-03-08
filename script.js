const GRID_SIZE = 20;
const TILE_TYPES = ['grass', 'road', 'water'];
const STORAGE_KEY = 'trackbuilder_maps';


let mapData = Array.from({ length: GRID_SIZE }, () =>
  Array(GRID_SIZE).fill('grass')
);
let currentMapName = null;


const screenMenu   = document.getElementById('screen-menu');
const screenEditor = document.getElementById('screen-editor');
const gridEl       = document.getElementById('grid');
const loadList     = document.getElementById('load-list');
const savedMapsEl  = document.getElementById('saved-maps');
const mapNameDisplay = document.getElementById('map-name-display');



function showMenu() {
  screenMenu.classList.remove('hidden');
  screenEditor.classList.add('hidden');
  loadList.classList.add('hidden');
}

function showEditor() {
  screenMenu.classList.add('hidden');
  screenEditor.classList.remove('hidden');
  buildGrid();
}

document.getElementById('btn-back').addEventListener('click', showMenu);

document.getElementById('btn-new').addEventListener('click', () => {
  currentMapName = null;
  mapData = Array.from({ length: GRID_SIZE }, () =>
    Array(GRID_SIZE).fill('grass')
  );
  mapNameDisplay.textContent = 'Nová mapa';
  showEditor();
});



document.getElementById('btn-load').addEventListener('click', () => {
  renderSavedList();
  loadList.classList.remove('hidden');
});

document.getElementById('btn-load-cancel').addEventListener('click', () => {
  loadList.classList.add('hidden');
});

function getSavedMaps() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
}

function renderSavedList() {
  const maps = getSavedMaps();
  savedMapsEl.innerHTML = '';
  const names = Object.keys(maps);

  if (names.length === 0) {
    savedMapsEl.innerHTML = '<li style="color:#aaa;font-size:0.85rem">Žádné uložené mapy</li>';
    return;
  }

  names.forEach(name => {
    const li = document.createElement('li');

    const span = document.createElement('span');
    span.textContent = name;
    span.addEventListener('click', () => loadMap(name));

    const del = document.createElement('button');
    del.textContent = '✕';
    del.addEventListener('click', () => {
      const maps = getSavedMaps();
      delete maps[name];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(maps));
      renderSavedList();
    });

    li.appendChild(span);
    li.appendChild(del);
    savedMapsEl.appendChild(li);
  });
}

function loadMap(name) {
  const maps = getSavedMaps();
  mapData = maps[name];
  currentMapName = name;
  mapNameDisplay.textContent = name;
  loadList.classList.add('hidden');
  showEditor();
}



document.getElementById('btn-save').addEventListener('click', () => {
  const name = prompt('Název mapy:', currentMapName || '');
  if (!name) return;
  currentMapName = name;
  mapNameDisplay.textContent = name;

  const maps = getSavedMaps();
  maps[name] = mapData;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(maps));
  alert(`Mapa "${name}" uložena.`);
});



document.getElementById('btn-export').addEventListener('click', () => {
  const name = currentMapName || 'mapa';
  const data = JSON.stringify({ name, mapData }, null, 2);
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${name}.json`;
  a.click();
  URL.revokeObjectURL(url);
});



document.getElementById('btn-import').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const parsed = JSON.parse(ev.target.result);
      mapData = parsed.mapData;
      currentMapName = parsed.name || file.name.replace('.json', '');
      mapNameDisplay.textContent = currentMapName;
      buildGrid();
    } catch {
      alert('Neplatný soubor.');
    }
  };
  reader.readAsText(file);
  e.target.value = '';
});



function buildGrid() {
  gridEl.innerHTML = '';
  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      const tile = document.createElement('div');
      tile.classList.add('tile');
      tile.dataset.row = row;
      tile.dataset.col = col;
      tile.dataset.type = mapData[row][col];
      gridEl.appendChild(tile);
    }
  }
}

function syncTile(row, col) {
  const tile = gridEl.querySelector(`.tile[data-row="${row}"][data-col="${col}"]`);
  if (tile) tile.dataset.type = mapData[row][col];
}

function nextType(current) {
  const idx = TILE_TYPES.indexOf(current);
  return TILE_TYPES[(idx + 1) % TILE_TYPES.length];
}

function handleTileClick(tile) {
  const row = parseInt(tile.dataset.row);
  const col = parseInt(tile.dataset.col);
  mapData[row][col] = nextType(mapData[row][col]);
  syncTile(row, col);
}

gridEl.addEventListener('click', (e) => {
  const tile = e.target.closest('.tile');
  if (tile) handleTileClick(tile);
});

gridEl.addEventListener('contextmenu', (e) => e.preventDefault());


showMenu();