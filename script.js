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

