/* FCK - i18n_s6.js : texts for stage 6 (menu style, set pieces, lineup, competitions, pro career, 3D) */
(function (FCK) {
  'use strict';
  const de = {
    'hint.t.kickoff': 'Anstoß: Pass = kurz · Schuss halten = langer Ball · Stick = Richtung',
    'hint.t.throwin': 'Einwurf: Pass = kurz werfen · Schuss halten = weit · Stick = Richtung',
    'hint.t.goalkick': 'Abstoß: Pass = kurz · Schuss halten = lang · Stick = Richtung',
    'hint.t.corner': 'Ecke: Stick zielt · Schuss halten = Flanke · Pass = kurz',
    'hint.t.freekick': 'Freistoß: Stick zielt · Schuss halten = Schuss um die Mauer · Pass = Pass',
    'help.tip8': 'Wettbewerbe: jede Liga, jeden Pokal sowie Champions League, Europa League und Conference League kannst du spielen oder komplett simulieren.',
    'help.tip9': 'Profikarriere: Du steuerst nur deinen eigenen Spieler (oder das ganze Team). Training, Fähigkeitspunkte, Vertrag und Nationalmannschaft findest du im Profi-Hub.',
    'help.tip10': 'Ansicht: 3D oder 2D stellst du in den Einstellungen ein. Im Spiel wechselst du die Kamera mit B/Tab, mit Select am Controller oder mit dem Kamera-Knopf.',
    'hint.kickoff': 'Anstoß: A kurzer Pass · B halten für langen Ball · Stick = Richtung',
    'hint.throwin': 'Einwurf: A kurz werfen · B halten = weiter Einwurf · Stick = Richtung',
    'hint.goalkick': 'Abstoß: A kurz zum Verteidiger · B halten = langer Abstoß · Stick = Richtung',
    'hint.corner': 'Ecke: Stick zielt, B halten = Flanke, A = kurz ausspielen',
    'hint.freekick': 'Freistoß: Stick zielt · B halten = Schuss mit Effet um die Mauer · A = Pass',
    'home.career': 'Karriere', 'home.career.sub': 'Verein aus aller Welt, Saisons, Manager', 'home.g.play': 'Spielen', 'home.g.make': 'Erstellen', 'home.g.more': 'Mehr', 'setup.more': 'Regeln & Hilfen (optional)',
    'lu.hint': 'Spieler antippen, dann Platz oder Bankspieler antippen, um zu tauschen', 'lu.avg': 'Schnitt {v}', 'lu.title': 'Aufstellung', 'lu.fit0': 'Stammposition', 'lu.fit1': 'andere Position derselben Reihe', 'lu.fit2': 'fremde Position', 'lu.sub.hint': 'Spieler auf dem Feld antippen, dann einen Bankspieler', 'lu.view': 'Aufstellung ansehen', 'lu.auto': 'Automatisch', 'lu.manual': 'Eigene Aufstellung',
    'rs.kickoff': 'Anstoß', 'rs.throwin': 'Einwurf', 'rs.goalkick': 'Abstoß', 'rs.corner': 'Ecke', 'rs.freekick': 'Freistoß', 'rs.penalty': 'Elfmeter',
  };
  const en = {
    'hint.t.kickoff': 'Kick-off: Pass = short · hold Shot = long ball · stick = direction',
    'hint.t.throwin': 'Throw-in: Pass = short · hold Shot = long throw · stick = direction',
    'hint.t.goalkick': 'Goal kick: Pass = short · hold Shot = long · stick = direction',
    'hint.t.corner': 'Corner: stick aims · hold Shot = cross · Pass = short',
    'hint.t.freekick': 'Free kick: stick aims · hold Shot = curl round the wall · Pass = pass',
    'help.tip8': 'Competitions: you can play or fully simulate every league, every cup and the Champions League, Europa League and Conference League.',
    'help.tip9': 'Pro career: you control only your own player (or the whole team). Training, skill points, contract and national team are in the pro hub.',
    'help.tip10': 'View: choose 3D or 2D in settings. In a match switch the camera with B/Tab, the Select button on a controller or the camera button.',
    'hint.kickoff': 'Kick-off: A short pass · hold B for a long ball · stick = direction',
    'hint.throwin': 'Throw-in: A short throw · hold B for a long throw · stick = direction',
    'hint.goalkick': 'Goal kick: A short to a defender · hold B for a long kick · stick = direction',
    'hint.corner': 'Corner: stick aims, hold B to cross, A to play it short',
    'hint.freekick': 'Free kick: stick aims · hold B to shoot with curl round the wall · A = pass',
    'home.career': 'Career', 'home.career.sub': 'Club from all over the world, seasons, manager', 'home.g.play': 'Play', 'home.g.make': 'Create', 'home.g.more': 'More', 'setup.more': 'Rules & aids (optional)',
    'lu.hint': 'Tap a player, then a spot or a bench player to swap', 'lu.avg': 'Average {v}', 'lu.title': 'Line-up', 'lu.fit0': 'natural position', 'lu.fit1': 'other position in the same line', 'lu.fit2': 'out of position', 'lu.sub.hint': 'Tap a player on the pitch, then a bench player', 'lu.view': 'View line-up', 'lu.auto': 'Automatic', 'lu.manual': 'Custom line-up',
    'rs.kickoff': 'Kick-off', 'rs.throwin': 'Throw-in', 'rs.goalkick': 'Goal kick', 'rs.corner': 'Corner', 'rs.freekick': 'Free kick', 'rs.penalty': 'Penalty',
  };

  // first-start tutorial (tutorial.js)
  const tutDe = {
    'tut.title': 'So geht’s!', 'tut.next': 'Weiter', 'tut.skip': 'Überspringen', 'tut.go': 'Los geht’s!',
    'tut.move.t': 'Laufen', 'tut.move': 'Mit dem Stick (Handy), WASD oder den Pfeiltasten läufst du. Halte Shift oder die Schultertasten zum Sprinten.',
    'tut.pass.t': 'Passen', 'tut.pass': 'Taste A (Handy: Pass) spielt den Ball zum Mitspieler. Kurz drücken = kurzer Pass, lange halten = weiter Pass. Mit „Steil“ schickst du den Ball in den Lauf.',
    'tut.shot.t': 'Schießen', 'tut.shot': 'Taste B (Handy: Shot) schießt. Je länger du hältst, desto kräftiger – aber nicht zu lang! Zum Torwart gucken lohnt sich.',
    'tut.switch.t': 'Spieler wechseln', 'tut.switch': 'Wenn du den Ball nicht hast, wechselst du mit A (oder L auf dem Controller) zum nächsten Spieler am Ball. Beim Verteidigen: B grätscht.',
    'tut.modes.t': 'Was gibt’s noch?', 'tut.modes': 'Spiele ein Freundschaftsspiel, eine Karriere, den Managermodus, Ultimate Team mit Kartenpacks oder ein Turnier. Alles steht im Hauptmenü – probier es aus!',
    'tut.again': 'Kurzanleitung ansehen',
  };
  const tutEn = {
    'tut.title': 'How to play', 'tut.next': 'Next', 'tut.skip': 'Skip', 'tut.go': 'Let’s go!',
    'tut.move.t': 'Running', 'tut.move': 'Use the stick (phone), WASD or the arrow keys to run. Hold Shift or the shoulder buttons to sprint.',
    'tut.pass.t': 'Passing', 'tut.pass': 'Button A (phone: Pass) plays the ball to a team-mate. A short press is a short pass, hold it for a longer one. “Through” sends the ball into space.',
    'tut.shot.t': 'Shooting', 'tut.shot': 'Button B (phone: Shot) shoots. The longer you hold, the harder – but don’t overdo it! Look where the keeper is.',
    'tut.switch.t': 'Switching players', 'tut.switch': 'Without the ball, press A (or L on a controller) to switch to the player nearest the ball. When defending, B slides in for a tackle.',
    'tut.modes.t': 'What else is there?', 'tut.modes': 'Play a friendly, a career, manager mode, Ultimate Team with card packs, or a tournament. It is all in the main menu – give it a try!',
    'tut.again': 'Watch the quick guide',
  };
  Object.assign(FCK.I18N.de, de, tutDe);
  Object.assign(FCK.I18N.en, en, tutEn);
})((globalThis.FCK = globalThis.FCK || {}));
