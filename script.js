const GRID_SIZE = 20;
const TILE_TYPES = ['grass', 'road', 'water'];

let mapData = Array.from({ length: GRID_SIZE }, () =>
  Array(GRID_SIZE).fill('grass')
);

const gridEl = document.getElementById('grid');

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

buildGrid();
console.log('mapData inicializován:', mapData);