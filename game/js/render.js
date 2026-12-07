// Lantern of the Last Keeper — painting: every room is drawn fresh on one
// canvas each frame, in a flat storybook style with one clear focal point.
var canvas = null;
var ctx = null;

function initRender() {
  canvas = document.getElementById('scene');
  ctx = canvas.getContext('2d');
}

function drawScene(now) {
  if (!ctx) return;
  var room = GameState.room;
  if (room === 'cottage') drawCottage(now);
  else if (room === 'cliff') drawCliff(now);
  else drawLampRoom(now);
  drawPlayer(now);
  drawHotspots(now);
}

function skyGradient(top, bottom) {
  var g = ctx.createLinearGradient(0, 0, 0, GAME_HEIGHT);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  return g;
}

function drawMoon(x, y, r) {
  ctx.save();
  ctx.fillStyle = '#f6e7b8';
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e3cd8f';
  ctx.beginPath(); ctx.arc(x - r * 0.3, y - r * 0.2, r * 0.22, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + r * 0.35, y + r * 0.3, r * 0.16, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawCottage(now) {
  ctx.fillStyle = skyGradient('#3a2b4d', '#1c1428');
  ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  // Window with moon and rain.
  ctx.fillStyle = '#0e1a33';
  ctx.fillRect(90, 70, 170, 190);
  ctx.strokeStyle = '#6b4f2a'; ctx.lineWidth = 10;
  ctx.strokeRect(90, 70, 170, 190);
  ctx.beginPath(); ctx.moveTo(175, 70); ctx.lineTo(175, 260); ctx.moveTo(90, 165); ctx.lineTo(260, 165);
  ctx.strokeStyle = '#6b4f2a'; ctx.lineWidth = 6; ctx.stroke();
  drawMoon(215, 120, 26);
  // Wooden floor.
  ctx.fillStyle = '#5a3d24';
  ctx.fillRect(0, FLOOR_Y, GAME_WIDTH, GAME_HEIGHT - FLOOR_Y);
  ctx.strokeStyle = '#4a3018'; ctx.lineWidth = 2;
  for (var i = 0; i < 8; i++) {
    ctx.beginPath(); ctx.moveTo(0, FLOOR_Y + 10 + i * 10); ctx.lineTo(GAME_WIDTH, FLOOR_Y + 10 + i * 10); ctx.stroke();
  }
  // Fireplace with a living fire.
  ctx.fillStyle = '#4a3423';
  ctx.fillRect(620, 240, 210, 280);
  ctx.fillStyle = '#2c1e12';
  ctx.beginPath(); ctx.arc(725, 470, 62, Math.PI, 0); ctx.fill();
  ctx.fillRect(663, 470, 124, 50);
  var flick = Math.sin(now / 130) * 8;
  ctx.fillStyle = '#ff9d2e';
  ctx.beginPath();
  ctx.moveTo(700, 500); ctx.quadraticCurveTo(690, 450 + flick, 725, 420 + flick);
  ctx.quadraticCurveTo(760, 450 - flick, 750, 500); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffd97a';
  ctx.beginPath();
  ctx.moveTo(712, 500); ctx.quadraticCurveTo(710, 465, 725, 448);
  ctx.quadraticCurveTo(742, 465, 738, 500); ctx.closePath(); ctx.fill();
  // Brass key glints on the mantel.
  if (!hasItem('key')) {
    ctx.save();
    ctx.translate(700, 300); ctx.rotate(-0.4);
    ctx.strokeStyle = '#ffd97a'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(10, 8); ctx.lineTo(34, 30); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(26, 22); ctx.lineTo(32, 16); ctx.moveTo(31, 27); ctx.lineTo(37, 21); ctx.stroke();
    ctx.restore();
  }
  // Workbench with the oil can.
  ctx.fillStyle = '#6b4426';
  ctx.fillRect(120, 420, 180, 16);
  ctx.fillRect(135, 436, 12, 84); ctx.fillRect(273, 436, 12, 84);
  if (!hasItem('oil')) {
    ctx.fillStyle = '#3d5a7a';
    ctx.fillRect(185, 380, 44, 42);
    ctx.fillStyle = '#2c4258';
    ctx.fillRect(205, 368, 10, 14);
    ctx.fillStyle = '#ffd97a';
    ctx.beginPath(); ctx.arc(229, 392, 4, 0, Math.PI * 2); ctx.fill();
  }
  // Old Bram dozing in his chair by the fire.
  ctx.fillStyle = '#7a4a2b';
  ctx.fillRect(380, 380, 110, 140);
  ctx.fillStyle = '#8a5a35';
  ctx.fillRect(370, 330, 130, 60);
  ctx.fillStyle = '#5d3a24';
  ctx.beginPath(); ctx.ellipse(430, 388, 46, 32, 0, Math.PI, 0); ctx.fill();
  ctx.fillRect(384, 388, 92, 14);
  ctx.fillStyle = '#e8c9a0';
  ctx.beginPath(); ctx.arc(430, 305, 30, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8e8e8';
  ctx.beginPath(); ctx.arc(430, 288, 30, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#3d2c1e';
  ctx.beginPath(); ctx.arc(422, 302, 3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(440, 302, 3, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#e8e8e8'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(415, 322); ctx.quadraticCurveTo(430, 330, 445, 322); ctx.stroke();
  // Rug and door.
  ctx.fillStyle = '#7a2e3a';
  ctx.beginPath(); ctx.ellipse(480, 545, 130, 22, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#ffd97a'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(480, 545, 100, 15, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#4a3018';
  ctx.fillRect(855, 300, 80, 220);
  ctx.fillStyle = '#ffd97a';
  ctx.beginPath(); ctx.arc(865, 415, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f3e6c8';
  ctx.font = 'bold 15px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('The Keeper\u2019s Cottage', 480, 36);
}

function drawCliff(now) {
  ctx.fillStyle = skyGradient('#1b2b4a', '#0d1526');
  ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  drawMoon(760, 90, 30);
  ctx.fillStyle = '#cdd8ea';
  for (var s = 0; s < 24; s++) {
    var sx = (s * 137) % GAME_WIDTH, sy = 40 + (s * 53) % 130;
    ctx.fillRect(sx, sy, 2, 2);
  }
  // The black sea with a slow swell.
  ctx.fillStyle = '#0a1a33';
  ctx.fillRect(0, 210, GAME_WIDTH, 180);
  ctx.strokeStyle = '#274b73'; ctx.lineWidth = 3;
  for (var w = 0; w < 4; w++) {
    ctx.beginPath();
    for (var x = 0; x <= GAME_WIDTH; x += 24) {
      var y = 250 + w * 34 + Math.sin((x + now / 22) / 90 + w) * 7;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  // Cliff rock the path runs along.
  ctx.fillStyle = '#3a3345';
  ctx.beginPath();
  ctx.moveTo(0, 390); ctx.lineTo(GAME_WIDTH, 360);
  ctx.lineTo(GAME_WIDTH, GAME_HEIGHT); ctx.lineTo(0, GAME_HEIGHT); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2c2636';
  ctx.beginPath(); ctx.ellipse(170, 470, 90, 34, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(820, 500, 110, 40, 0, 0, Math.PI * 2); ctx.fill();
  if (!hasItem('flint')) {
    ctx.fillStyle = '#8a8f9a';
    ctx.beginPath(); ctx.moveTo(150, 470); ctx.lineTo(170, 446); ctx.lineTo(192, 470); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffd97a';
    ctx.beginPath(); ctx.arc(170, 452, 3, 0, Math.PI * 2); ctx.fill();
  }
  // The rusted gate and the lighthouse stair behind it.
  ctx.fillStyle = '#1e1a26';
  ctx.fillRect(560, 180, 130, 200);
  ctx.strokeStyle = GameState.flags.gateOpen ? '#ffd97a' : '#8a5a2e';
  ctx.lineWidth = 7;
  ctx.strokeRect(560, 180, 130, 200);
  ctx.beginPath();
  for (var b = 0; b < 5; b++) {
    ctx.moveTo(580 + b * 22, 180); ctx.lineTo(580 + b * 22, 380);
  }
  ctx.stroke();
  ctx.fillStyle = '#f3e6c8';
  ctx.font = 'bold 15px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('The Cliff Path', 480, 36);
  ctx.fillStyle = '#8d7fa8'; ctx.font = '14px Georgia, serif';
  ctx.fillText(GameState.flags.gateOpen ? 'The gate stands open.' : 'The gate to the lamp room is rusted shut.', 625, 410);
}

function drawLampRoom(now) {
  var lit = GameState.flags.lampLit;
  ctx.fillStyle = skyGradient(lit ? '#4a3a1e' : '#241a33', lit ? '#2c2210' : '#120d1e');
  ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  // Storm window.
  ctx.fillStyle = lit ? '#3a2c12' : '#0e1a33';
  ctx.fillRect(80, 110, 130, 180);
  ctx.strokeStyle = '#6b4f2a'; ctx.lineWidth = 8; ctx.strokeRect(80, 110, 130, 180);
  if (!lit) drawMoon(150, 160, 20);
  // Brass floor and the great lamp.
  ctx.fillStyle = '#5a3d24';
  ctx.fillRect(0, FLOOR_Y, GAME_WIDTH, GAME_HEIGHT - FLOOR_Y);
  if (lit) {
    var glow = ctx.createRadialGradient(480, 260, 20, 480, 260, 320);
    glow.addColorStop(0, 'rgba(255, 217, 122, 0.55)');
    glow.addColorStop(1, 'rgba(255, 217, 122, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  }
  ctx.fillStyle = '#8a6a2e';
  ctx.fillRect(440, 470, 80, 50);
  ctx.beginPath(); ctx.ellipse(480, 480, 90, 18, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = lit ? '#ffe9a8' : '#2c3a4a';
  ctx.beginPath(); ctx.arc(480, 260, 88, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.arc(480, 260, 88, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(480, 172); ctx.lineTo(480, 348); ctx.moveTo(392, 260); ctx.lineTo(568, 260); ctx.stroke();
  if (lit) {
    ctx.fillStyle = '#fff6c9';
    ctx.beginPath(); ctx.arc(480, 260, 46, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255, 233, 150, 0.35)';
    ctx.beginPath(); ctx.moveTo(568, 260); ctx.lineTo(960, 120); ctx.lineTo(960, 400); ctx.closePath(); ctx.fill();
  } else if (GameState.flags.lampFilled) {
    ctx.fillStyle = '#6b5a2e';
    ctx.beginPath(); ctx.arc(480, 300, 34, 0, Math.PI); ctx.fill();
  }
  // Logbook on the sill and the stair down.
  ctx.fillStyle = '#7a2e3a';
  ctx.fillRect(770, 400, 64, 44);
  ctx.fillStyle = '#f3e6c8';
  ctx.fillRect(776, 406, 52, 32);
  ctx.strokeStyle = '#3a2c4d'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(782, 416); ctx.lineTo(822, 416); ctx.moveTo(782, 426); ctx.lineTo(822, 426); ctx.stroke();
  ctx.fillStyle = '#4a3018';
  ctx.fillRect(850, 420, 70, 100);
  ctx.fillStyle = '#f3e6c8';
  ctx.font = 'bold 15px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText(lit ? 'The Lamp Room — she burns!' : 'The Lamp Room', 480, 36);
}

function drawPlayer(now) {
  var x = GameState.playerX;
  var bob = GameState.targetX !== null ? Math.sin(now / 90) * 3 : Math.sin(now / 500) * 1.5;
  ctx.save();
  ctx.translate(x, FLOOR_Y + bob);
  ctx.scale(GameState.facing, 1);
  // Cloak.
  ctx.fillStyle = '#2e5d4a';
  ctx.beginPath();
  ctx.moveTo(-16, 0); ctx.quadraticCurveTo(-20, -58, 0, -66);
  ctx.quadraticCurveTo(20, -58, 16, 0); ctx.closePath(); ctx.fill();
  // Hood and face.
  ctx.fillStyle = '#24493a';
  ctx.beginPath(); ctx.arc(0, -72, 17, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8c9a0';
  ctx.beginPath(); ctx.arc(4, -70, 10, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3d2c1e';
  ctx.beginPath(); ctx.arc(7, -72, 2, 0, Math.PI * 2); ctx.fill();
  // Little lantern swinging in her hand.
  var swing = Math.sin(now / 240) * 5;
  ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(14, -40); ctx.lineTo(22 + swing, -28); ctx.stroke();
  ctx.fillStyle = '#ffd97a';
  ctx.beginPath(); ctx.arc(22 + swing, -22, 7, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255, 217, 122, 0.25)';
  ctx.beginPath(); ctx.arc(22 + swing, -22, 16, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawHotspots(now) {
  var spots = spotsForRoom(GameState.room);
  spots.forEach(function (s) {
    var active = GameState.hoverSpot === s.id || GameState.focusSpot === s.id;
    var pulse = 0.55 + Math.sin(now / 300 + s.x) * 0.2;
    ctx.save();
    ctx.strokeStyle = active ? '#ffd97a' : 'rgba(255, 217, 122, ' + pulse.toFixed(2) + ')';
    ctx.lineWidth = active ? 4 : 2.5;
    ctx.setLineDash([8, 6]);
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(255, 217, 122, 0.9)';
    ctx.beginPath(); ctx.arc(s.x, s.y - s.r - 8, 4, 0, Math.PI * 2); ctx.fill();
    if (active) {
      ctx.font = 'bold 16px Georgia, serif'; ctx.textAlign = 'center';
      var label = s.label + (GameState.selectedItem ? '  \u00b7  with ' + ITEM_DEFS[GameState.selectedItem].name : '');
      var w = ctx.measureText(label).width + 24;
      ctx.fillStyle = 'rgba(20, 14, 34, 0.9)';
      ctx.beginPath();
      ctx.roundRect(s.x - w / 2, s.y - s.r - 40, w, 26, 8);
      ctx.fill();
      ctx.fillStyle = '#ffd97a';
      ctx.fillText(label, s.x, s.y - s.r - 22);
    }
    ctx.restore();
  });
}
