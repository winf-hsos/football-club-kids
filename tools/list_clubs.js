// node tools/list_clubs.js > clubs.json : lists all world clubs (name, country, league, tier) for tools/tm_values.py
globalThis.window = { localStorage: null }; globalThis.FCK = {};
const fs = require('fs'), path = require('path');
['util', 'data', 'squad', 'natdata', 'names', 'crest', 'i18n', 'i18n_career', 'worlddata', 'world'].forEach((f) => (0, eval)(fs.readFileSync(path.join(__dirname, '..', 'js', f + '.js'), 'utf8')));
const W = FCK.World.build();
console.log(JSON.stringify(W.clubs.filter((c) => !c.fake).map((c) => ({ name: c.name, cc: c.country, league: c.lname, tier: c.tier }))));
