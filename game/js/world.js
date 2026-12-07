// Lantern of the Last Keeper — the world: three rooms, their hotspots and the
// three small puzzles that chain into the lit lamp. Hotspots are circles and
// rects on the canvas; each knows how to answer a click.
function spotsForRoom(room) {
  if (room === 'cottage') return [
    { id: 'key', label: 'Brass key', x: 700, y: 300, r: 34,
      hint: 'Something glints on the mantel.',
      use: function () {
        if (hasItem('key')) { say('NARA', 'Already in my satchel. Heavy, honest brass.'); return; }
        giveItem('key');
        say('NARA', 'The brass key! Bram always hung it above the fire. One down.');
      } },
    { id: 'oil', label: 'Oil can', x: 205, y: 430, r: 36,
      hint: 'A dented can under the workbench.',
      use: function () {
        if (hasItem('oil')) { say('NARA', 'The oil can is already mine. Half full — enough.'); return; }
        giveItem('oil');
        say('NARA', 'Lamp oil, half a can. The lamp drinks a lot, but this will do.');
      } },
    { id: 'bram', label: 'Old Bram', x: 430, y: 330, r: 52,
      hint: 'The old keeper dozes by the fire.',
      use: function () {
        var f = GameState.flags;
        if (!f.metBram) {
          f.metBram = true;
          say('BRAM', 'Nara. The lamp is thirsty and the gate is rusted. Key for the gate, oil for the lamp, flint from the cliff rocks. Go on, girl — the sea is waiting.');
        } else if (!f.gateOpen) {
          say('BRAM', 'Key opens the gate, Nara. The cliff rocks hide a flint — I dropped mine there years ago. Heh.');
        } else if (!f.lampLit) {
          say('BRAM', 'You opened the gate! Fill the lamp, strike the flint. I will watch the beam from here, like forty years ago.');
        } else {
          say('BRAM', 'There she burns. You did it, keeper.');
        }
      } },
    { id: 'door', label: 'Door to the cliff', x: 885, y: 380, r: 46,
      hint: 'The door out to the cliff path.',
      use: function () { tryGoRoom('cliff'); } }
  ];
  if (room === 'cliff') return [
    { id: 'gate', label: 'Rusted gate', x: 620, y: 330, r: 56,
      hint: 'A rusted iron gate bars the lamp room stair.',
      use: function () {
        var f = GameState.flags;
        if (f.gateOpen) { say('NARA', 'The gate stands open. The lamp room waits above.'); tryGoRoom('lamp'); return; }
        if (GameState.selectedItem === 'key' || hasItem('key')) {
          f.gateOpen = true;
          f.puzzlesSolved++;
          takeItem('key');
          say('NARA', 'The brass key turns — screaming rust — and the gate swings open! The lamp room at last.');
        } else {
          say('NARA', 'Rusted shut. No pulling this open by hand. It wants a key — a big brass one, I bet.');
        }
      } },
    { id: 'flint', label: 'Flint stone', x: 170, y: 470, r: 34,
      hint: 'A sharp grey stone among the cliff rocks.',
      use: function () {
        if (hasItem('flint')) { say('NARA', 'Got the flint already. Sharp enough to bite.'); return; }
        giveItem('flint');
        say('NARA', 'A flint! Just like Bram said — wedged between the rocks. Strike it right and it sparks.');
      } },
    { id: 'sea', label: 'The black sea', x: 480, y: 180, r: 60,
      hint: 'Waves chew the rocks far below.',
      use: function () {
        say('NARA', GameState.flags.lampLit
          ? 'Out there, a ship turns toward our light. Toward home.'
          : 'Somewhere out there a ship is blind in the storm, waiting for a light that is not burning. Not for long.');
      } },
    { id: 'back', label: 'Back to the cottage', x: 60, y: 380, r: 40,
      hint: 'The path back down to the cottage.',
      use: function () { tryGoRoom('cottage'); } }
  ];
  return [
    { id: 'lamp', label: 'The great lamp', x: 480, y: 260, r: 90,
      hint: 'The great lamp, dark in its brass cradle.',
      use: function () {
        var f = GameState.flags;
        if (f.lampLit) { say('NARA', 'She burns bright and steady. The beam sweeps the sea like a slow heartbeat.'); return; }
        if (!f.lampFilled) {
          if (GameState.selectedItem === 'oil' || hasItem('oil')) {
            f.lampFilled = true;
            f.puzzlesSolved++;
            takeItem('oil');
            say('NARA', 'Glug, glug — the lamp drinks the oil. Now it only needs a spark.');
          } else {
            say('NARA', 'The lamp is dry as bone. It needs oil before any spark will matter.');
          }
          return;
        }
        if (GameState.selectedItem === 'flint' || hasItem('flint')) {
          f.lampLit = true;
          f.puzzlesSolved++;
          takeItem('flint');
          winGame();
        } else {
          say('NARA', 'The lamp is full of oil, but I have nothing to strike a spark with. A flint — the cliff rocks!');
        }
      } },
    { id: 'logbook', label: "Keeper's logbook", x: 800, y: 420, r: 38,
      hint: 'A salt-stained logbook on the sill.',
      use: function () {
        GameState.flags.readLogbook = true;
        say('BRAM', GameState.flags.lampLit
          ? '"...and the light held through the worst of it." — Bram wrote that forty years ago. Tonight, so did I.'
          : '"Night of the great storm: oil low, gate rusted, flint lost on the cliff. If you read this, keeper — you already know the way."');
      } },
    { id: 'window', label: 'Storm window', x: 140, y: 200, r: 52,
      hint: 'Rain lashes the storm window.',
      use: function () {
        say('NARA', GameState.flags.lampLit
          ? 'Through the rain, the beam cuts clean across the water. Beautiful.'
          : 'Rain hammers the glass. Below, the sea is black and the ships are blind. Hurry, Nara.');
      } },
    { id: 'stairs', label: 'Stairs down', x: 880, y: 480, r: 40,
      hint: 'The stair winds back down to the cliff.',
      use: function () { tryGoRoom('cliff'); } }
  ];
}

function spotAt(room, x, y) {
  var spots = spotsForRoom(room);
  for (var i = 0; i < spots.length; i++) {
    var s = spots[i];
    var dx = x - s.x, dy = y - s.y;
    if (dx * dx + dy * dy <= s.r * s.r) return s;
  }
  return null;
}

function winGame() {
  GameState.won = true;
  var mins = Math.max(1, Math.round((Date.now() - GameState.startedAt) / 60000));
  say('NARA', 'The lamp catches — gold floods the room, the beam sweeps the sea, and far below, a ship\u2019s horn answers!');
  var stats = document.getElementById('win-stats');
  if (stats) stats.textContent = GameState.flags.puzzlesSolved + ' puzzles solved \u00b7 ' + mins + ' min \u00b7 the light held';
  var win = document.getElementById('win');
  if (win) win.hidden = false;
}
