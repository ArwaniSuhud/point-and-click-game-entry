// Lantern of the Last Keeper — the game's memory: where Nara is, what she
// carries, what she has already done. The old keeper remembers everything.
var GameState = {
  room: 'cottage',
  playerX: 480,
  targetX: null,
  facing: 1,
  selectedItem: null,
  inventory: [],
  flags: {
    metBram: false,
    gateOpen: false,
    lampFilled: false,
    lampLit: false,
    readLogbook: false,
    clicks: 0,
    puzzlesSolved: 0
  },
  dialogue: {
    speaker: 'NARA',
    line: 'The storm took the light. If the lamp stays dark tonight, no ship finds the shore.'
  },
  hoverSpot: null,
  focusSpot: null,
  won: false,
  startedAt: Date.now()
};

function hasItem(id) {
  return GameState.inventory.indexOf(id) !== -1;
}

function giveItem(id) {
  if (!hasItem(id)) GameState.inventory.push(id);
  renderInventory();
}

function takeItem(id) {
  var i = GameState.inventory.indexOf(id);
  if (i !== -1) GameState.inventory.splice(i, 1);
  if (GameState.selectedItem === id) GameState.selectedItem = null;
  renderInventory();
}

function say(speaker, line) {
  GameState.dialogue.speaker = speaker;
  GameState.dialogue.line = line;
  var speakerEl = document.getElementById('speaker');
  var lineEl = document.getElementById('line');
  if (speakerEl) speakerEl.textContent = speaker;
  if (lineEl) lineEl.textContent = line;
}

function setRoom(id) {
  GameState.room = id;
  GameState.targetX = null;
  GameState.hoverSpot = null;
  GameState.focusSpot = null;
  GameState.playerX = id === 'lamp' ? 700 : 480;
  buildRoomBar();
  renderInventory();
}

function resetGame() {
  GameState.room = 'cottage';
  GameState.playerX = 480;
  GameState.targetX = null;
  GameState.selectedItem = null;
  GameState.inventory = [];
  GameState.flags = {
    metBram: false, gateOpen: false, lampFilled: false,
    lampLit: false, readLogbook: false, clicks: 0, puzzlesSolved: 0
  };
  GameState.won = false;
  GameState.startedAt = Date.now();
  var win = document.getElementById('win');
  if (win) win.hidden = true;
  say('NARA', 'The storm took the light. If the lamp stays dark tonight, no ship finds the shore.');
  setRoom('cottage');
}

function renderInventory() {
  var slots = document.getElementById('slots');
  if (!slots) return;
  slots.innerHTML = '';
  var ids = Object.keys(ITEM_DEFS);
  for (var s = 0; s < 3; s++) {
    var slot = document.createElement('div');
    slot.className = 'slot';
    var id = GameState.inventory[s];
    if (id && ITEM_DEFS[id]) {
      slot.dataset.item = id;
      var glyph = document.createElement('span');
      glyph.className = 'glyph';
      glyph.textContent = ITEM_DEFS[id].glyph;
      var name = document.createElement('span');
      name.textContent = ITEM_DEFS[id].name;
      slot.appendChild(glyph);
      slot.appendChild(name);
      if (GameState.selectedItem === id) slot.classList.add('selected');
      slot.title = ITEM_DEFS[id].blurb;
      slot.addEventListener('click', function () {
        var item = this.dataset.item;
        GameState.selectedItem = GameState.selectedItem === item ? null : item;
        renderInventory();
        if (GameState.selectedItem) say('NARA', ITEM_DEFS[item].blurb);
      });
    } else {
      slot.classList.add('empty');
      slot.textContent = '\u2014';
    }
    slots.appendChild(slot);
  }
}

function buildRoomBar() {
  var bar = document.getElementById('roombar');
  if (!bar) return;
  bar.innerHTML = '';
  ROOM_ORDER.forEach(function (id) {
    var b = document.createElement('button');
    b.textContent = ROOM_TITLES[id];
    if (id === GameState.room) b.classList.add('active');
    if (id === 'cliff' && GameState.room === 'lamp') b.disabled = false;
    b.addEventListener('click', function () { tryGoRoom(id); });
    bar.appendChild(b);
  });
}

function tryGoRoom(id) {
  if (id === GameState.room) return;
  if (id === 'lamp' && !GameState.flags.gateOpen) {
    say('BRAM', 'The lamp room waits past the rusted gate, girl. The cliff path first.');
    return;
  }
  setRoom(id);
  say('NARA', roomIntro(id));
}

function roomIntro(id) {
  if (id === 'cottage') return 'Home smells of woodsmoke and old oil. Everything I need is somewhere in here.';
  if (id === 'cliff') return 'Wind off the black sea. The gate to the lamp room stands rusted shut ahead.';
  return 'The great lamp squats dark in its brass cradle. One light, and the ships come home.';
}
