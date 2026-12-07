// Lantern of the Last Keeper — boot and frame loop. A `?shot=N` query
// presets one of the four staged scenes so the maker can photograph it.
function applyShotPreset(n) {
  if (n === 1) {
    say('NARA', 'The storm took the light. If the lamp stays dark tonight, no ship finds the shore.');
  } else if (n === 2) {
    giveItem('key');
    giveItem('oil');
    GameState.playerX = 430;
    say('BRAM', 'Nara. The lamp is thirsty and the gate is rusted. Key for the gate, oil for the lamp, flint from the cliff rocks. Go on, girl.');
  } else if (n === 3) {
    setRoom('cliff');
    GameState.flags.gateOpen = true;
    GameState.flags.metBram = true;
    giveItem('flint');
    GameState.playerX = 620;
    GameState.hoverSpot = 'gate';
    say('NARA', 'The brass key turns — and the gate swings open! The lamp room at last.');
  } else if (n === 4) {
    setRoom('lamp');
    GameState.flags.gateOpen = true;
    GameState.flags.lampFilled = true;
    GameState.flags.lampLit = true;
    GameState.flags.puzzlesSolved = 3;
    GameState.won = true;
    GameState.playerX = 480;
    say('NARA', 'The lamp catches — gold floods the room, the beam sweeps the sea, and far below, a ship\u2019s horn answers!');
    // Staged photo only: the real game shows the win card on top of this.
    var stats = document.getElementById('win-stats');
    if (stats) stats.textContent = '3 puzzles solved \u00b7 the light held';
  }
}

function boot() {
  initRender();
  initInput();
  renderInventory();
  buildRoomBar();
  document.getElementById('again').addEventListener('click', resetGame);
  var params = new URLSearchParams(window.location.search);
  var shot = Number(params.get('shot') || 0);
  if (shot >= 1 && shot <= 4) applyShotPreset(shot);
  var last = performance.now();
  function frame(now) {
    var dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    updateWalk(dt);
    drawScene(now);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

document.addEventListener('DOMContentLoaded', boot);
