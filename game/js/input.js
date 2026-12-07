// Lantern of the Last Keeper — input: mouse walks and uses, keyboard picks
// items and cycles hotspots. The cursor answers at once: pointer over a
// hotspot, a label over the spot, a walk target where you click.
function initInput() {
  canvas.addEventListener('mousemove', function (e) {
    var p = canvasPoint(e);
    var spot = spotAt(GameState.room, p.x, p.y);
    GameState.hoverSpot = spot ? spot.id : null;
    canvas.style.cursor = spot ? 'pointer' : 'default';
  });
  canvas.addEventListener('mouseleave', function () {
    GameState.hoverSpot = null;
    canvas.style.cursor = 'default';
  });
  canvas.addEventListener('click', function (e) {
    var p = canvasPoint(e);
    GameState.flags.clicks++;
    var spot = spotAt(GameState.room, p.x, p.y);
    if (spot) {
      GameState.targetX = null;
      walkToThen(spot.x, function () { spot.use(); });
    } else {
      GameState.targetX = Math.max(40, Math.min(GAME_WIDTH - 40, p.x));
    }
  });
  document.addEventListener('keydown', function (e) {
    var spots = spotsForRoom(GameState.room);
    if (e.key === 'Tab') {
      e.preventDefault();
      var i = spots.findIndex(function (s) { return s.id === GameState.focusSpot; });
      var next = spots[(i + 1) % spots.length];
      GameState.focusSpot = next.id;
      GameState.hoverSpot = next.id;
      say('NARA', next.hint);
    } else if (e.key === 'Enter' && GameState.focusSpot) {
      var spot = spots.find(function (s) { return s.id === GameState.focusSpot; });
      if (spot) walkToThen(spot.x, function () { spot.use(); });
    } else if (e.key >= '1' && e.key <= '3') {
      var item = GameState.inventory[Number(e.key) - 1];
      if (item) {
        GameState.selectedItem = GameState.selectedItem === item ? null : item;
        renderInventory();
        if (GameState.selectedItem) say('NARA', ITEM_DEFS[item].blurb);
      }
    } else if (e.key === 'Escape') {
      GameState.selectedItem = null;
      GameState.focusSpot = null;
      renderInventory();
    }
  });
}

function canvasPoint(e) {
  var rect = canvas.getBoundingClientRect();
  return {
    x: (e.clientX - rect.left) * (GAME_WIDTH / rect.width),
    y: (e.clientY - rect.top) * (GAME_HEIGHT / rect.height)
  };
}

var walkDone = null;

function walkToThen(x, done) {
  GameState.targetX = Math.max(40, Math.min(GAME_WIDTH - 40, x));
  walkDone = done;
}

function updateWalk(dt) {
  if (GameState.targetX === null) return;
  var dx = GameState.targetX - GameState.playerX;
  if (Math.abs(dx) < 4) {
    GameState.playerX = GameState.targetX;
    GameState.targetX = null;
    if (walkDone) {
      var done = walkDone;
      walkDone = null;
      done();
    }
    return;
  }
  GameState.facing = dx > 0 ? 1 : -1;
  GameState.playerX += Math.sign(dx) * WALK_SPEED * dt;
}
