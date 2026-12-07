// Lantern of the Last Keeper — shared constants for the whole game.
var GAME_WIDTH = 960;
var GAME_HEIGHT = 600;
var FLOOR_Y = 520;
var WALK_SPEED = 260;

var ROOM_ORDER = ['cottage', 'cliff', 'lamp'];

var ROOM_TITLES = {
  cottage: "The Keeper's Cottage",
  cliff: 'The Cliff Path',
  lamp: 'The Lamp Room'
};

var ITEM_DEFS = {
  key:   { name: 'Brass Key',  glyph: '\u{1F511}', blurb: 'A heavy brass key, warm from the fire.' },
  oil:   { name: 'Oil Can',    glyph: '\u{1F6E2}', blurb: 'A dented can, still half full of lamp oil.' },
  flint: { name: 'Flint',      glyph: '\u{1FAA8}', blurb: 'A sharp grey flint. It sparks when struck.' }
};
