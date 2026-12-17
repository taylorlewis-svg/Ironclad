{
  /* ---------- helpers ---------- */
  const $ = s => document.querySelector(s);
  const esc = s =>
    String(s ?? '').replace(
      /[&<>"']/g,
      c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
    );
  const pad = n => String(n).padStart(2, '0');
  const ds = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const pd = s => {
    const [a, b, c] = s.split('-').map(Number);
    return new Date(a, b - 1, c);
  };
  const addD = (s, n) => {
    const d = pd(s);
    d.setDate(d.getDate() + n);
    return ds(d);
  };
  const today = () => ds(new Date());
  const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    WDL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const fdate = s => {
    const d = pd(s);
    return WD[d.getDay()] + ', ' + MON[d.getMonth()] + ' ' + d.getDate();
  };
  const sdate = s => {
    const d = pd(s);
    return MON[d.getMonth()] + ' ' + d.getDate();
  };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const slug = n =>
    n
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  const clone = o => JSON.parse(JSON.stringify(o));
  const LB = 2.20462,
    KM = 1.60934;

  /* ---------- library ---------- */
  const MUS = {
    chest: 'Chest',
    back: 'Back',
    shoulders: 'Shoulders',
    biceps: 'Biceps',
    triceps: 'Triceps',
    forearms: 'Forearms',
    abs: 'Abs',
    lowerback: 'Lower back',
    quads: 'Quads',
    glutes: 'Glutes',
    hamstrings: 'Hamstrings',
    hips: 'Hips',
    calves: 'Calves'
  };
  const TARGETS0 = {
    chest: [8, 10],
    back: [8, 10],
    shoulders: [6, 8],
    biceps: [4, 8],
    triceps: [4, 8],
    forearms: [2, 4],
    abs: [4, 6],
    lowerback: [0, 4],
    quads: [4, 6],
    glutes: [4, 6],
    hamstrings: [4, 6],
    hips: [0, 0],
    calves: [4, 6]
  };
  /* pattern: [id, name, muscle, your lifts, more lifts, extra muscle]. Lift spec: "Name", "Name=old-id" keeps logged history, trailing * = bodyweight lift */
  const PATS = [
    [
      'flat',
      'Flat press',
      'chest',
      [
        'Barbell Bench Press',
        'Dumbbell Bench Press',
        'Plate-Loaded Chest Press Machine',
        'Chest Press Machine=machine-chest-press',
        'Smith Machine Bench Press'
      ],
      ['Cable Chest Press']
    ],
    [
      'incline',
      'Incline press',
      'chest',
      [
        'Incline Barbell Press=incline-barbell-bench-press',
        'Incline Dumbbell Press',
        'RPAC Incline Chest Press Machine=incline-machine-press',
        'JON Plate-Loaded Chest Press Machine=plate-loaded-incline-press',
        'Smith Machine Incline Press'
      ],
      ['Cable Incline Press']
    ],
    [
      'lat',
      'Lateral raise',
      'shoulders',
      ['Dumbbell Lateral Raise', 'Cable Lateral Raise', 'Cuffed Cable Lateral Raise', 'Lateral Raise Machine'],
      []
    ],
    [
      'tri',
      'Triceps',
      'triceps',
      [
        'V-Bar Cable Tricep Extension=v-bar-extension',
        'Straight Bar Cable Tricep Extension',
        'Cuffed Tricep Extension'
      ],
      [
        'Rope Pushdown',
        'Overhead Cable Extension',
        'Skull Crusher',
        'Dumbbell Overhead Extension',
        'Close-Grip Bench Press'
      ]
    ],
    [
      'fly',
      'Chest fly',
      'chest',
      ['Pec Deck', 'Cable Fly', 'Incline Cable Fly', 'Dumbbell Fly'],
      ['Low-to-High Cable Fly']
    ],
    [
      'dip',
      'Finisher',
      'chest',
      ['Dips*', 'Dip Machine=machine-dip', 'Push-ups*', 'Decline Push-ups*', 'Dumbbell Fly'],
      ['Assisted Dip']
    ],
    [
      'ohp',
      'Shoulder press',
      'shoulders',
      ['Dumbbell Shoulder Press', 'Machine Shoulder Press', 'Plate-Loaded Shoulder Press', 'Barbell Overhead Press'],
      ['Smith Machine Shoulder Press']
    ],
    [
      'vpull',
      'Vertical pull',
      'back',
      [
        'Wide-Grip Pull-up*',
        'Pull-up*',
        'Lat Pulldown',
        'MAG Grip Lat Pulldown',
        'Single-Arm Pulldown Machine',
        'Close-Grip Lat Pulldown',
        'Chin-up*'
      ],
      ['Assisted Pull-up']
    ],
    [
      'row',
      'Mid back row',
      'back',
      [
        'Barbell Row',
        'Wide-Grip Cable Row',
        'Barbell Kelso Shrug',
        'Wide-Grip Cable Kelso Shrug',
        'Wide Row Machine',
        'Plate-Loaded Wide Row Machine',
        'Chest-Supported T-Bar Row'
      ],
      ['Dumbbell Row', 'Machine Row', 'Cable Row']
    ],
    [
      'crow',
      'Close-grip row',
      'back',
      [
        'MAG Underhand Cable Row=close-grip-cable-row',
        'Lat Pullover',
        'Underhand Barbell Row',
        'Neutral-Grip Cable Row',
        'Underhand Cable Row',
        'Machine Close-Grip Cable Row'
      ],
      []
    ],
    [
      'curl',
      'Biceps curl',
      'biceps',
      [
        'Dumbbell Curl',
        'Seated Dumbbell Curl',
        'Dumbbell Preacher Curl',
        'EZ-Bar Preacher Curl',
        'Incline Dumbbell Curl',
        'Cable Curl',
        'Cable Bayesian Curl',
        'EZ-Bar Curl'
      ],
      ['Barbell Curl']
    ],
    [
      'hammer',
      'Hammer curl',
      'biceps',
      ['Dumbbell Hammer Curl=hammer-curl', 'Cross-Body Hammer Curl', 'Cable Hammer Curl', 'Cuffed Cable Hammer Curl'],
      []
    ],
    [
      'rear',
      'Rear delt',
      'shoulders',
      ['Cable Rear Delt Fly', 'Cuffed Cable Rear Delt Fly', 'Rear Delt Fly Machine'],
      ['Dumbbell Rear Delt Fly', 'Face Pull']
    ],
    [
      'forearm',
      'Forearms',
      'forearms',
      ['Cable Forearm Curl', 'Reverse Dumbbell Wrist Curl', 'Behind-the-Back Barbell Wrist Curl'],
      ['Wrist Curl', 'Reverse Curl']
    ],
    [
      'squat',
      'Squat pattern',
      'quads',
      [
        'Barbell Squat=barbell-back-squat',
        'RPAC Hack Squat=hack-squat',
        'Pendulum Squat',
        'Leg Press',
        'Goblet Squat',
        'Smith Machine Squat'
      ],
      ['Front Squat', 'Belt Squat'],
      'glutes'
    ],
    [
      'hinge',
      'Hinge',
      'hamstrings',
      [
        'Romanian Deadlift (RDL)=romanian-deadlift',
        'Deadlift',
        'Machine RDL',
        'Dumbbell RDL=dumbbell-romanian-deadlift'
      ],
      ['Stiff-Leg Deadlift', 'Good Morning']
    ],
    [
      'quadacc',
      'Quad accessory',
      'quads',
      ['Leg Extension', 'Lunges=walking-lunge', 'Goblet Squat'],
      ['Bulgarian Split Squat', 'Step-up']
    ],
    [
      'hamacc',
      'Hamstring accessory',
      'hamstrings',
      ['Seated Leg Curl', 'Lying Leg Curl=prone-leg-curl', 'Standing Leg Curl'],
      ['Nordic Curl']
    ],
    [
      'calf',
      'Calves',
      'calves',
      [
        'Standing Calf Raise Machine',
        'Seated Calf Raise Machine=seated-calf-raise',
        'Smith Machine Calf Raise',
        'Leg Press Calf Raise',
        'North-Rec Calf Raise Machine=calf-raise-machine'
      ],
      []
    ],
    ['glute', 'Hip', 'hips', ['Hip Abduction Machine', 'Hip Adduction Machine'], ['Hip Thrust', 'Glute Kickback']],
    [
      'abs',
      'Abs',
      'abs',
      ['Ab Crunch Machine', 'Decline Sit-up*', 'Cable Crunch', 'Crunches', 'Hanging Leg Raise'],
      ['Oblique Rotation Machine', 'Cable Woodchopper', 'Side Plank']
    ],
    ['lowback', 'Lower back', 'lowerback', ['Back Extension Machine', '45-Degree Back Extension'], []]
  ];
  /* body region for the add-lift picker; anything not listed (abs, lower back) is core */
  const LOWER = new Set(['squat', 'hinge', 'quadacc', 'hamacc', 'calf', 'glute']),
    UPPER = new Set([
      'flat',
      'incline',
      'lat',
      'tri',
      'fly',
      'dip',
      'ohp',
      'vpull',
      'row',
      'crow',
      'curl',
      'hammer',
      'rear',
      'forearm'
    ]);
  const regionOf = p => (LOWER.has(p) ? 'lower' : UPPER.has(p) ? 'upper' : 'core');
  /* dips (any lift with "dip" in its name) count toward triceps, whatever pattern they sit in */
  const isDip = n => /\bdips?\b/i.test(n);
  const PAT = {},
    EXB = {};
  for (const [id, n, mu, mine, more, mu2] of PATS) {
    const ids = l =>
      l.map(x => {
        let bw = x.endsWith('*');
        if (bw) x = x.slice(0, -1);
        const [nm, old] = x.split('=');
        const eid = old || slug(nm);
        if (!EXB[eid]) EXB[eid] = { id: eid, n: nm, pat: id, mu: isDip(nm) ? 'triceps' : mu, mu2, bw };
        return eid;
      });
    PAT[id] = { id, n, mu, l: ids(mine), more: ids(more) };
  }
  const DS = (n, l) => ({ n, p: l.map(x => x[0]), x: l.map(x => x[1] || '') });
  const DAYS0 = {
    push: DS('Push', [
      ['flat', 'barbell-bench-press'],
      ['incline', 'incline-dumbbell-press'],
      ['lat', 'lateral-raise-machine'],
      ['tri', 'v-bar-extension'],
      ['dip', 'dips']
    ]),
    pull: DS('Pull', [
      ['vpull', 'wide-grip-pull-up'],
      ['row', 'barbell-row'],
      ['curl', 'dumbbell-preacher-curl'],
      ['crow', 'close-grip-cable-row'],
      ['hammer', 'hammer-curl'],
      ['rear', 'rear-delt-fly-machine'],
      ['forearm', 'cable-forearm-curl']
    ]),
    legs: DS('Legs', [
      ['squat', 'barbell-back-squat'],
      ['hinge', 'romanian-deadlift'],
      ['calf', 'standing-calf-raise-machine']
    ]),
    upper: DS('Upper', [
      ['vpull', 'lat-pulldown'],
      ['incline', 'plate-loaded-incline-press'],
      ['row', 'barbell-row'],
      ['ohp', 'dumbbell-shoulder-press'],
      ['curl', 'dumbbell-preacher-curl'],
      ['lat', 'lateral-raise-machine'],
      ['tri', 'v-bar-extension']
    ]),
    lower: DS('Lower', [
      ['squat', 'hack-squat'],
      ['hamacc', 'seated-leg-curl'],
      ['quadacc', 'leg-extension'],
      ['calf', 'seated-calf-raise']
    ]),
    rest: { n: 'Rest', p: [], x: [] }
  };
  /* listed in rows of two for the theme sheet: light themes on the left, dark on the right */
  const THEMES = [
    ['auto', 'Auto (match phone)'],
    ['graphite', 'Graphite & Red'],
    ['chalk', 'Chalk (light)'],
    ['steel', 'Steel Blue'],
    ['ember', 'Ember (light)'],
    ['amethyst', 'Amethyst'],
    ['blush', 'Blush & Lavender'],
    ['forest', 'Forest & Brass'],
    ['sage', 'Sage & Apricot'],
    ['black', 'Blackout']
  ];
  const ANV =
    '<svg viewBox="90 268 392 182" aria-hidden="true"><path fill="currentColor" d="M96 300H380Q440 302 476 276Q462 322 400 336L380 344Q362 348 354 362L344 392Q352 404 388 412L394 446H148L154 412Q190 404 198 392L188 362Q180 348 162 344L96 340Z"/></svg>';
  const GRIP = (dl, day) =>
    `<span class="grip" data-dl="${dl}"${day ? ` data-day="${esc(day)}"` : ''} role="img" aria-label="Hold, then drag to reorder" title="Hold, then drag to reorder"><svg viewBox="0 0 12 20" aria-hidden="true"><g fill="currentColor"><circle cx="3" cy="4" r="1.6"/><circle cx="9" cy="4" r="1.6"/><circle cx="3" cy="10" r="1.6"/><circle cx="9" cy="10" r="1.6"/><circle cx="3" cy="16" r="1.6"/><circle cx="9" cy="16" r="1.6"/></g></svg></span>`;
  const WEEK0 = ['push', 'pull', 'legs', 'rest', 'upper', 'lower', 'rest'];
  const CARDIO = [
    ['run', 'Run', 1],
    ['walk', 'Walk', 1],
    ['incline', 'Incline walk', 0],
    ['stairs', 'Stair stepper', 0],
    ['bike', 'Biking', 1],
    ['elliptical', 'Elliptical', 0],
    ['rower', 'Rowing', 1],
    ['swim', 'Swimming', 1],
    ['hike', 'Hiking', 1],
    ['rope', 'Jump rope', 0],
    ['basketball', 'Basketball', 0],
    ['soccer', 'Soccer', 0],
    ['football', 'Football', 0],
    ['tennis', 'Tennis', 0],
    ['pickleball', 'Pickleball', 0],
    ['volleyball', 'Volleyball', 0],
    ['other', 'Other', 0]
  ];
  const CA = {};
  for (const [id, n, d] of CARDIO) CA[id] = { n, d };
  /* patch notes, newest first: [version, date, changes] */
  const PATCH = [
    [
      '2.0',
      'Dec 17, 2026',
      [
        'Sync across devices: sign in with your email in Setup, under Your data. Ironclad emails you a code, and your log, setup and notes stay the same on every device you sign in on.',
        'Your log still lives on each phone, so the app works with no connection and catches up when you are back online.',
        'A workout in progress stays on the phone you started it on, and shows up everywhere once you finish it.',
        'Deleting a workout, cardio session or body weight entry on one device deletes it on the others too.'
      ]
    ],
    [
      '1.2',
      'Dec 17, 2026',
      [
        'Dips (Dips, Dip Machine, Assisted Dip, and your own lifts with "dip" in the name) count toward triceps.',
        'A saved workout shows one panel per lift: its PR first when it hit one, then all its sets. No more lifts listed twice.',
        'The move-up flag shows only at the next session of that lift after you flag it, then goes away. Editing an old workout no longer brings it back.',
        'Your workout in progress is kept through an app refresh or update.'
      ]
    ],
    [
      '1.1',
      'Dec 16, 2026',
      [
        'Unilateral and both-sides sets are tracked separately: gray hints, PRs, estimated 1RM and trend lines follow the mode you log in. It is still one lift in the picker, and weekly sets and volume count both.',
        'Lifts that start out unilateral: two-dumbbell lifts (not single-dumbbell ones like overhead extensions or goblet squats), anything Cuffed, and cable lateral raises. Your own toggle in ••• still wins.',
        'A workout counts at most one PR per lift, however many sets beat your old best.',
        'A small PR badge and note pop up the first time a lift beats your best mid-workout.',
        'Drag to reorder is back: hold the grip next to a lift for half a second, then drag. Move up and Move down stay in •••.',
        'Theme sheet: light themes on the left, dark on the right, and the Adjust theme button sits under the current theme.',
        'Upper back row is now Mid back row, and the quad and hamstring patterns are Quad accessory and Hamstring accessory. Dumbbell Fly is also in Finisher.'
      ]
    ],
    [
      '1.0',
      'Dec 15, 2026',
      [
        'Setup is grouped by purpose: My split, Training, App and Your data.',
        'Share my setup: send your split as a code, or paste a friend’s code to use theirs. No history is shared.',
        'Backup reminder on the 1st of Jan, Mar, May, Jul, Sep and Nov, with a one-tap Save backup.',
        'Trend lines you open with a tap: estimated 1RM for each lift, body weight, and weekly sets over the last 12 weeks.'
      ]
    ],
    [
      '0.8',
      'Dec 15, 2026',
      [
        'Under-the-hood cleanup so the app stays sturdy and quick as your log grows. Everything works the same as 0.7.',
        'Extra protection for your saved data: it saves the moment you leave the app, and a damaged entry can no longer break a screen.'
      ]
    ],
    [
      '0.7',
      'Dec 14, 2026',
      [
        '"Last" key on the number pad copies the set right before (warm-ups copy warm-ups). Does nothing on the first set.',
        "Adding a lift lists every pattern for the day's body region near the top, like quads on leg day.",
        "When a day asks you to pick a lift, the ones you've done the most sets of in the last 10 weeks come first.",
        'New Standing Calf Raise Machine. The old one is now North-Rec Calf Raise Machine, with its history kept.',
        'Stats page reordered: weekly sets, maxes, recent PRs, body weight. Maxes show bench and squat, and you can choose up to 4 lifts.',
        'This patch notes page.'
      ]
    ],
    ['0.6', 'Dec 11, 2026', ['New body map with real muscle shapes, lit up by your weekly sets.']],
    [
      '0.5',
      'Dec 10, 2026',
      [
        'Built-in number pad with Next (weight, then reps, then next set).',
        'Rotation split mode, as an option next to the weekly schedule.',
        'Unilateral sets with left and right reps.',
        'Anvil flag to move up in weight next session.',
        "Gray hints show your last session's same set.",
        'Blush & Lavender and Sage & Apricot themes behind Adjust theme.',
        'Home shows a lift in progress or a good lift done.',
        'Close-grip row list updated.'
      ]
    ],
    [
      '0.4',
      'Dec 9, 2026',
      ['Train anyway on rest days.', 'All lifts for a movement in one list.', 'First version shared.']
    ],
    [
      '0.3',
      'Dec 9, 2026',
      [
        'Barbell-on-anvil logo and Amethyst theme.',
        'Your lift library and default days.',
        'Bodyweight lifts, rest timer, History calendar, body map and Excel export.'
      ]
    ],
    [
      '0.2',
      'Dec 9, 2026',
      [
        'Installable web app with icons and themes.',
        'Setup tab and movement slots for each split day.',
        'Maxes from logged singles. Data saved on your phone.'
      ]
    ],
    ['0.1', 'Dec 8, 2026', ['First build: split by weekday, logging, history, maxes, body weight and cardio.']]
  ];
  const BENCH = 'barbell-bench-press',
    SQUAT = 'barbell-back-squat',
    VER = '2.0'; /* also shown in the header (set below) and in sw.js's cache name */

  /* ---------- state ---------- */
  /* Everything is saved as JSON under one localStorage key:
     S = {settings, workouts:[{id,date,day,free,name,ts,ex:[{id,sets:[{w,r,wu,l?}],uni?,up?}]}], cardio:[...], bw:{list:[{d,w}]}, active, activeT}
     Weights are always stored in lb. Old saves are upgraded in fillSettings, so never rename a stored field. */
  const LS = 'ironclad.v1';
  const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
  const arr = x => (Array.isArray(x) ? x : []);
  /* Stats are cached so screens stay quick as the log grows. The cache is cleared on every save and every render. */
  let memo = {};
  const dirty = () => (memo = {});
  const cached = (k, f) => (k in memo ? memo[k] : (memo[k] = f()));
  function blankSettings() {
    return {
      v: 3,
      rest: { on: false, sec: 120 },
      theme: 'auto',
      units: 'lb',
      week: [...WEEK0],
      days: clone(DAYS0),
      shifts: [],
      skips: [],
      reset: '',
      targets: clone(TARGETS0),
      custom: [],
      notes: {},
      tested: [],
      mode: 'week',
      rot: ['push', 'pull', 'legs'],
      up: {},
      uni: {},
      mx: [BENCH, SQUAT],
      bkLast: bkCycle(today()) /* start of the last backup-reminder period already handled */,
      bkAt: '' /* date of the last saved or copied backup */,
      _t: 0
    };
  }
  function fillSettings(s) {
    const b = blankSettings(),
      d0 = blankSettings();
    s = Object.assign(b, isObj(s) ? s : {});
    /* repair wrong types first, so a damaged save or backup can't break the app; good values pass through untouched */
    for (const k of ['shifts', 'skips', 'custom', 'tested']) if (!Array.isArray(s[k])) s[k] = d0[k];
    for (const k of ['days', 'targets', 'notes', 'up', 'uni']) if (!isObj(s[k])) s[k] = d0[k];
    if (!Array.isArray(s.week) || s.week.length !== 7) s.week = d0.week;
    if (!isObj(s.rest)) s.rest = null;
    for (const k in s.days) if (!isObj(s.days[k])) delete s.days[k];
    for (const k in s.targets) if (!Array.isArray(s.targets[k]) || s.targets[k].length !== 2) delete s.targets[k];
    s.custom = s.custom.filter(c => isObj(c) && c.id);
    s.tested = s.tested.filter(isObj);
    for (const k in TARGETS0) if (!s.targets[k]) s.targets[k] = [...TARGETS0[k]];
    if ((s.v || 0) < 3) {
      for (const k in DAYS0) s.days[k] = clone(DAYS0[k]);
      if (s.targets.glutes && s.targets.glutes[0] === 0 && s.targets.glutes[1] === 4) s.targets.glutes = [4, 6];
      if (s.targets.lowerback && s.targets.lowerback[0] === 2) s.targets.lowerback = [0, 4];
      for (const k in s.days) s.days[k].p = (s.days[k].p || []).map(p => (p === 'oblique' ? 'abs' : p));
      for (const c of s.custom) if (c.pat === 'oblique') c.pat = 'abs';
      s.v = 3;
    }
    s.rest = s.rest || { on: false, sec: 120 };
    for (const k in s.days) {
      const d = s.days[k];
      d.p = arr(d.p);
      d.x = arr(d.x);
      while (d.x.length < d.p.length) d.x.push('');
    }
    if (!s.days.rest) s.days.rest = { n: 'Rest', p: [], x: [] };
    for (const i in s.week) if (!s.days[s.week[i]]) s.week[i] = 'rest';
    s.theme = s.theme || 'auto';
    s.mode = s.mode || 'week';
    if (!Array.isArray(s.rot)) s.rot = ['push', 'pull', 'legs'].filter(k => s.days[k]);
    s.rot = s.rot.filter(k => typeof k === 'string');
    if (!Array.isArray(s.mx) || !s.mx.length) s.mx = [BENCH, SQUAT];
    for (const k of ['bkLast', 'bkAt']) if (typeof s[k] !== 'string') s[k] = d0[k];
    return s;
  }
  function blank() {
    return {
      settings: blankSettings(),
      workouts: [],
      cardio: [],
      bw: { list: [], _t: 0 },
      del: {},
      active: null,
      activeT: 0
    };
  }
  /* drop records too damaged to show (no id or date) and repair missing lists; returns how many were dropped */
  function cleanData(j) {
    let lost = 0;
    const keep = (l, ok) => {
      const a = arr(l),
        out = a.filter(ok);
      lost += a.length - out.length;
      return out;
    };
    const cleanEx = (l, needId) =>
      keep(l, e => isObj(e) && (!needId || e.id)).map(e => ((e.sets = keep(e.sets, isObj)), e));
    j.workouts = keep(j.workouts, w => isObj(w) && w.id != null && typeof w.date === 'string').map(
      w => ((w.ex = cleanEx(w.ex, true)), w)
    );
    j.cardio = keep(j.cardio, c => isObj(c) && typeof c.date === 'string');
    if (!isObj(j.bw)) j.bw = { list: [], _t: 0 };
    if (!isObj(j.del)) j.del = {}; /* deletion markers for sync: 'w:'+id, 'c:'+id, 'b:'+date -> time */
    j.bw.list = keep(j.bw.list, x => isObj(x) && typeof x.d === 'string' && typeof x.w === 'number');
    if (j.active != null && !(isObj(j.active) && typeof j.active.date === 'string')) {
      j.active = null;
      lost++;
    }
    if (j.active) j.active.ex = cleanEx(j.active.ex, false);
    return lost;
  }
  let S = blank(),
    loadProblem = false;
  {
    const raw = localStorage.getItem(LS);
    try {
      const j = JSON.parse(raw || 'null');
      if (isObj(j) && j.settings) {
        S = Object.assign(blank(), j);
        if (cleanData(S)) loadProblem = true;
        S.settings = fillSettings(S.settings);
      } else if (raw) loadProblem = true;
    } catch (e) {
      loadProblem = true;
    }
    /* never silently overwrite a save we couldn't fully read: keep the original text next to it */
    if (loadProblem)
      try {
        localStorage.setItem(LS + '.unreadable', raw);
      } catch (e) {}
  }
  let EX = {};
  function buildEx() {
    dirty();
    EX = clone(EXB);
    for (const c of S.settings.custom)
      EX[c.id] = {
        id: c.id,
        n: c.n,
        pat: c.pat,
        mu: isDip(c.n) ? 'triceps' : PAT[c.pat]?.mu || 'chest',
        mu2: PAT[c.pat]?.mu2,
        bw: !!c.bw,
        custom: 1
      };
  }
  buildEx();
  const exName = id => EX[id]?.n || id;
  /* lifts that start out unilateral: two-dumbbell lifts (not single-dumbbell ones like overhead extensions or
     goblet squats), anything labeled Cuffed, and cable lateral raises. Your own toggle in a workout wins. */
  const UNI0 = new Set(['cross-body-hammer-curl', 'cable-lateral-raise']);
  const defUni = id => {
    const n = exName(id);
    return UNI0.has(id) || /cuffed/i.test(n) || (/dumbbell/i.test(n) && !/overhead extension|goblet|single/i.test(n));
  };
  const uniPref = id => !!id && (id in S.settings.uni ? !!S.settings.uni[id] : defUni(id));
  /* Unilateral and both-sides sets of a lift are tracked apart (hints, PRs, 1RM, trends), under one lift listing.
     Track key: the lift id for both sides, id + '|u' for unilateral. A logged entry is unilateral if it was
     logged that way or any set has left reps. */
  const isUniE = e => !!e.uni || arr(e.sets).some(x => x.l != null);
  const tk = (id, u) => (u ? id + '|u' : id);
  const tkE = e => tk(e.id, isUniE(e));
  const tkId = k => k.replace(/\|u$/, '');
  const tkUni = k => k.endsWith('|u');
  const U = () => S.settings.units;
  const toU = lb => (U() === 'kg' ? lb / LB : lb);
  const fromU = v => (U() === 'kg' ? v * LB : v);
  const fw = lb => (lb == null ? '' : String(Math.round(toU(lb) * 10) / 10));
  const fwu = lb => fw(lb) + ' ' + U();
  const fint = n => Math.round(n).toLocaleString('en-US');
  const dU = () => (U() === 'kg' ? 'km' : 'mi');
  const fdist = mi => Math.round((U() === 'kg' ? mi * KM : mi) * 100) / 100; /* distances are stored in miles */
  const e1 = (w, r) => (!w || !r || r > 12 ? 0 : r === 1 ? w : w * (1 + r / 30));
  const rr = s => Math.max(s.r || 0, s.l || 0); /* best side, for 1RM/PRs */
  const rv = s => (s.r || 0) + (s.l || 0); /* both sides count toward volume */
  const fr = s => (s.l != null ? (s.r || 0) + '/' + s.l : s.r);
  const work = sets => sets.filter(s => !s.wu && rr(s) > 0);
  const isBW = id => !!EX[id]?.bw;
  function bwAt(d) {
    let best = null;
    for (const x of S.bw.list) {
      if (x.d <= d && (!best || x.d > best.d)) best = x;
    }
    if (!best) for (const x of S.bw.list) if (!best || x.d < best.d) best = x;
    return best ? best.w : 0;
  }
  const ld = (id, s, d) => (isBW(id) ? bwAt(d) + (s.w || 0) : s.w || 0);
  const fws = (id, w) => (isBW(id) ? (w ? 'BW+' + fw(w) : 'BW') : fw(w));
  const fs = (id, s) => (s.wu ? 'W ' : '') + fws(id, s.w) + '×' + fr(s);

  /* ---------- storage ---------- */
  /* every change goes through saveLocal(): it clears cached stats and writes to the phone shortly after */
  let lsT;
  function saveLocal() {
    dirty();
    clearTimeout(lsT);
    lsT = setTimeout(() => {
      lsT = null;
      try {
        localStorage.setItem(LS, JSON.stringify(S));
      } catch (e) {
        toast('Could not save. Phone storage may be full.');
      }
      syncSoon();
    }, 120);
  }
  /* write right away when the app is closed or sent to the background (iOS may not fire pagehide) */
  function flushSave() {
    clearTimeout(lsT);
    lsT = null;
    try {
      localStorage.setItem(LS, JSON.stringify(S));
    } catch (e) {}
  }
  window.addEventListener('pagehide', flushSave);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && lsT) flushSave();
  });
  const saveSettings = () => {
    S.settings._t = Date.now();
    saveLocal();
  };
  const saveW = w => {
    w._t = Date.now();
    saveLocal();
  };
  const saveC = c => {
    c._t = Date.now();
    saveLocal();
  };
  const saveBw = () => {
    S.bw._t = Date.now();
    saveLocal();
  };
  function saveActive() {
    S.activeT = Date.now();
    saveLocal();
  }

  /* ---------- derived ---------- */
  /* workouts newest first (a fresh copy each call, callers may reverse it) */
  const sortedW = () =>
    cached('sorted', () =>
      [...S.workouts].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : (b.ts || 0) - (a.ts || 0)))
    );
  const sortW = () => sortedW().slice();
  /* track key -> [{w, sets}] newest first, using the first entry of that track in each workout.
     '*' + lift id holds every session of the lift in either mode. */
  const byEx = () =>
    cached('byEx', () => {
      const m = {};
      const add = (k, w, e) => {
        const l = (m[k] = m[k] || []);
        if (!l.length || l[l.length - 1].w !== w) l.push({ w, sets: e.sets });
      };
      for (const w of sortedW())
        for (const e of w.ex) {
          add(tkE(e), w, e);
          add('*' + e.id, w, e);
        }
      return m;
    });
  const hist = (k, excl) => (byEx()[k] || []).filter(h => h.w.id !== excl);
  const histAll = (id, excl) => hist('*' + id, excl);
  function bestOf(sets, id, d) {
    let mw = 0,
      me = 0,
      mr = 0,
      ws = null,
      es = null;
    for (const s of work(sets)) {
      const L = ld(id, s, d);
      if (L > mw) {
        mw = L;
        ws = s;
      }
      const e = e1(L, rr(s));
      if (e > me) {
        me = e;
        es = s;
      }
      if (!L && rr(s) > mr) mr = rr(s);
    }
    return { mw, me, mr, ws, es };
  }
  function before(o, w) {
    return o.id !== w.id && (o.date < w.date || (o.date === w.date && (o.ts || 0) < (w.ts || Infinity)));
  }
  function priorBest(k, w) {
    let mw = 0,
      me = 0,
      mr = 0,
      n = 0;
    for (const h of byEx()[k] || []) {
      if (!before(h.w, w)) continue;
      n++;
      const b = h.best || (h.best = bestOf(h.sets, tkId(k), h.w.date));
      mw = Math.max(mw, b.mw);
      me = Math.max(me, b.me);
      mr = Math.max(mr, b.mr);
    }
    return { mw, me, mr, n };
  }
  const prW = (id, s, L) =>
    isBW(id) ? fws(id, s.w) + ' × ' + fr(s) + ' (' + fwu(L) + ' total)' : fwu(L) + ' × ' + fr(s);
  /* PRs in one workout: at most one per lift (per mode), however many sets beat your old best */
  function prsOf(w) {
    const out = [],
      seen = new Set();
    for (const e of w.ex) {
      const k = tkE(e);
      if (seen.has(k)) continue;
      seen.add(k);
      const p = priorBest(k, w);
      if (!p.n) continue;
      const sets = w.ex.filter(x => x.id === e.id && tkE(x) === k).flatMap(x => x.sets),
        b = bestOf(sets, e.id, w.date),
        e1t = () => fwu(Math.round(b.me * 10) / 10) + ' (from ' + fws(e.id, b.es.w) + ' × ' + fr(b.es) + ')';
      if (b.mw > p.mw)
        out.push({
          ex: e.id,
          u: tkUni(k),
          k: 'Heaviest',
          t: prW(e.id, b.ws, b.mw) + (b.me > p.me + 0.05 && b.es !== b.ws ? ' · Est. 1RM ' + fwu(Math.round(b.me)) : '')
        });
      else if (b.me > p.me + 0.05) out.push({ ex: e.id, u: tkUni(k), k: 'Est. 1RM', t: e1t() });
      else if (!b.mw && b.mr > p.mr) out.push({ ex: e.id, u: tkUni(k), k: 'Reps', t: b.mr + ' reps' });
    }
    return out;
  }
  function recentPRs(n) {
    const ws = sortW().reverse(),
      best = {},
      ev = [];
    for (const w of ws) {
      for (const e of w.ex) {
        const k = tkE(e),
          u = tkUni(k),
          b = bestOf(e.sets, e.id, w.date),
          p = best[k];
        if (p) {
          if (b.mw > p.mw) ev.push({ d: w.date, ex: e.id, u, k: 'Heaviest', t: prW(e.id, b.ws, b.mw) });
          else if (b.me > p.me + 0.05) ev.push({ d: w.date, ex: e.id, u, k: 'Est. 1RM', t: fwu(Math.round(b.me)) });
          else if (!b.mw && b.mr > p.mr) ev.push({ d: w.date, ex: e.id, u, k: 'Reps', t: b.mr + ' reps' });
        }
        best[k] = { mw: Math.max(p?.mw || 0, b.mw), me: Math.max(p?.me || 0, b.me), mr: Math.max(p?.mr || 0, b.mr) };
      }
    }
    return ev.reverse().slice(0, n);
  }
  const wSets = w => w.ex.reduce((a, e) => a + work(e.sets).length, 0);
  const wVol = w => w.ex.reduce((a, e) => a + work(e.sets).reduce((b, s) => b + ld(e.id, s, w.date) * rv(s), 0), 0);
  /* backup reminders: the 1st of Jan, Mar, May, Jul, Sep and Nov */
  function bkCycle(d) {
    const x = pd(d);
    return ds(new Date(x.getFullYear(), x.getMonth() - (x.getMonth() % 2), 1));
  }
  function bkNext(d) {
    const x = pd(bkCycle(d));
    return ds(new Date(x.getFullYear(), x.getMonth() + 2, 1));
  }
  function weekStart(d) {
    const x = pd(d);
    x.setDate(x.getDate() - x.getDay());
    return ds(x);
  }
  function weekVol(ws) {
    const end = addD(ws, 7),
      v = {};
    for (const k in MUS) v[k] = 0;
    for (const w of S.workouts) {
      if (w.date < ws || w.date >= end) continue;
      for (const e of w.ex) {
        const x = EX[e.id],
          n = work(e.sets).length;
        if (x?.mu) v[x.mu] += n;
        if (x?.mu2 && v[x.mu2] != null) v[x.mu2] += n;
      }
    }
    return v;
  }
  function volCls(n, t) {
    return n > t[1] ? 'over' : n >= t[0] && n > 0 ? 'in' : '';
  }
  function planFor(d) {
    const st = S.settings,
      n = st.shifts.filter(s => s >= (st.reset || '') && s < d).length;
    return st.week[(((pd(d).getDay() - n) % 7) + 7) % 7];
  }
  const statusFor = d => (S.settings.shifts.includes(d) ? 'shifted' : S.settings.skips.includes(d) ? 'skipped' : null);
  const dayName = id => S.settings.days[id]?.n || 'Freestyle';
  function maxInfo(k) {
    const exId = tkId(k);
    let e = 0,
      ed = '',
      t = 0,
      td = '';
    for (const { w, sets } of hist(k)) {
      for (const s of work(sets)) {
        const L = ld(exId, s, w.date),
          v = e1(L, rr(s));
        if (v > e) {
          e = v;
          ed = w.date;
        }
        if (rr(s) === 1 && L > t) {
          t = L;
          td = w.date;
        }
      }
    }
    if (!tkUni(k))
      for (const x of S.settings.tested)
        if (x.ex === exId && x.w > t) {
          t = x.w;
          td = x.d;
        }
    return { e, ed, t, td };
  }

  /* ---------- ui state ---------- */
  const TABS = ['home', 'workout', 'history', 'progress', 'setup'];
  let tab = location.hash.slice(1);
  if (!TABS.includes(tab)) tab = 'home';
  let hmode = 'workouts',
    hfilter = 'all',
    hmuscle = null,
    vweek = weekStart(today()),
    cardioOpen = null,
    charts = [],
    undoFn = null,
    toastT;
  function toast(msg, undo) {
    const t = $('#toast');
    t.querySelector('span').textContent = msg;
    t.querySelector('button').style.display = undo ? '' : 'none';
    undoFn = undo || null;
    t.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove('on'), undo ? 6000 : 2600);
  }
  function sheet(html) {
    $('#sheet').innerHTML = '<div class="grab"></div>' + html;
    $('#sheetWrap').classList.add('on');
    $('#sheet').scrollTop = 0;
    requestAnimationFrame(drawCharts);
  }
  function closeSheet() {
    if (kf) {
      kf = null;
      kpHide();
    }
    $('#sheetWrap').classList.remove('on');
    $('#sheet').innerHTML = '';
    swapIdx = null;
  }
  const shd = t =>
    `<div class="shd"><h3>${t}</h3><button class="xbtn" data-act="close" aria-label="Close">×</button></div>`;

  /* ---------- charts ---------- */
  function chart(pts, label) {
    const id = 'c' + Math.random().toString(36).slice(2, 8);
    charts.push({ id, pts, label });
    return `<div class="chart" id="${id}"></div>`;
  }
  /* trend lines stay folded away until tapped; which ones are open is remembered until the app reloads */
  const openT = new Set();
  let trendMus = '';
  const trendBox = (k, label, inner) =>
    `<button class="btn sm tbtn" data-act="trend" data-k="${k}" data-l="${esc(label)}" aria-expanded="${openT.has(k)}">${openT.has(k) ? 'Hide' : 'Show'} ${esc(label)}</button><div class="trend"${openT.has(k) ? '' : ' hidden'}>${inner}</div>`;
  function drawCharts() {
    charts = charts.filter(c => document.getElementById(c.id));
    for (const c of charts) {
      const el = document.getElementById(c.id),
        W = el.clientWidth,
        H = el.clientHeight;
      if (!W) continue;
      const P = c.pts;
      if (!P.length) {
        el.innerHTML = '';
        continue;
      }
      const xs = P.map(p => pd(p.x).getTime()),
        ys = P.map(p => p.y);
      let x0 = Math.min(...xs),
        x1 = Math.max(...xs);
      if (x0 === x1) {
        x0 -= 864e5;
        x1 += 864e5;
      }
      let y0 = Math.min(...ys),
        y1 = Math.max(...ys);
      const padY = (y1 - y0) * 0.15 || Math.max(1, y1 * 0.05);
      y0 -= padY;
      y1 += padY;
      const L = 40,
        R = 10,
        T = 14,
        B = 22,
        X = v => L + ((v - x0) / (x1 - x0)) * (W - L - R),
        Y = v => T + (1 - (v - y0) / (y1 - y0)) * (H - T - B);
      const pts = P.map((p, i) => X(xs[i]).toFixed(1) + ',' + Y(p.y).toFixed(1)).join(' ');
      const lab = v => esc(c.label(v));
      const last = P[P.length - 1];
      el.innerHTML = `<svg viewBox="0 0 ${W} ${H}"><g font-size="11" fill="currentColor" opacity=".6"><text x="0" y="${Y(y1 - padY) + 4}">${lab(y1 - padY)}</text><text x="0" y="${Y(y0 + padY) + 4}">${lab(y0 + padY)}</text>
 <text x="${L}" y="${H - 4}">${esc(sdate(P[0].x))}</text>${P.length > 1 ? `<text x="${W - R}" y="${H - 4}" text-anchor="end">${esc(sdate(last.x))}</text>` : ''}</g>
 <line x1="${L}" x2="${W - R}" y1="${Y(y1 - padY)}" y2="${Y(y1 - padY)}" stroke="currentColor" opacity=".12"/><line x1="${L}" x2="${W - R}" y1="${Y(y0 + padY)}" y2="${Y(y0 + padY)}" stroke="currentColor" opacity=".12"/>
 <polyline points="${pts}" fill="none" stroke="var(--red)" stroke-width="2.5" stroke-linejoin="round"/>
 ${P.map((p, i) => `<circle cx="${X(xs[i]).toFixed(1)}" cy="${Y(p.y).toFixed(1)}" r="${P.length > 40 ? 2 : 3.5}" fill="var(--red)"/>`).join('')}</svg>`;
    }
  }
  const chartRO = new ResizeObserver(() => drawCharts());
  chartRO.observe(document.body);

  /* ---------- render ---------- */
  function render() {
    charts = [];
    dirty();
    const v = $('#view');
    for (const b of document.querySelectorAll('#tabs button')) {
      b.classList.toggle('on', b.dataset.t === tab);
      b.classList.toggle('live', b.dataset.t === 'workout' && !!S.active);
    }
    try {
      v.innerHTML = { home: vHome, workout: vWorkout, history: vHistory, progress: vProgress, setup: vSetup }[tab]();
    } catch (err) {
      /* a bug or damaged record must never lock you out of your log: show a way to save a backup instead */
      console.error(err);
      v.innerHTML = `<div class="card"><h3>Something went wrong showing this page</h3><p class="sm mute">Your log is still saved on this phone. Try another tab or reload the app. You can also save a backup now.</p><div class="row"><button class="btn sm" data-act="dlBk">Download backup</button><button class="btn sm" data-act="copyBk">Copy backup</button></div></div>`;
    }
    requestAnimationFrame(drawCharts);
    if (kf) kpMark();
  }
  function go(t) {
    if (kf) {
      kf = null;
      kpHide();
    }
    tab = t;
    try {
      history.replaceState(null, '', '#' + t);
    } catch (e) {}
    render();
    window.scrollTo(0, 0);
  }

  function rotNext() {
    const st = S.settings,
      rot = (st.rot || []).filter(k => st.days[k] && k !== 'rest'),
      ws = weekStart(today()),
      last = {};
    for (const w of S.workouts)
      if (!w.free && w.date >= ws && rot.includes(w.day) && (!last[w.day] || w.date > last[w.day]))
        last[w.day] = w.date;
    const next =
      rot.find(k => !last[k]) || [...rot].sort((a, b) => (last[a] < last[b] ? -1 : last[a] > last[b] ? 1 : 0))[0];
    return { rot, last, next, done: rot.filter(k => last[k]) };
  }
  const isRot = () => S.settings.mode === 'rot';
  function vHome() {
    const t = today(),
      rotM = isRot(),
      R = rotM ? rotNext() : null,
      p = rotM ? R.next : planFor(t),
      st = rotM ? null : statusFor(t),
      done = S.workouts.filter(w => w.date === t);
    let h = '';
    const y = addD(t, -1),
      yp = planFor(y);
    if (
      !rotM &&
      !S.active &&
      !done.length &&
      !st &&
      yp !== 'rest' &&
      !statusFor(y) &&
      !S.workouts.some(w => w.date === y) &&
      (S.workouts.length || S.settings.shifts.length)
    )
      h += `<div class="card"><p><b>Missed yesterday's ${esc(dayName(yp))}?</b> Shift your split forward so it lands today, or mark it skipped.</p><div class="row"><button class="btn sm pri" data-act="shift" data-d="${y}">Shift split</button><button class="btn sm" data-act="skip" data-d="${y}">Skip it</button></div></div>`;
    let stt = '',
      acts = '',
      big = '',
      bc = '',
      dl = fdate(t);
    if (S.active) {
      const A = S.active,
        n = A.ex.reduce((a, e) => a + work(e.sets).length, 0);
      dl = 'Lift in progress';
      big = esc(A.name);
      bc = 'md';
      stt = `${A.ex.filter(e => e.id).length} lifts · ${n} set${n === 1 ? '' : 's'} logged so far`;
      acts = `<button class="btn pri wide" data-act="tab" data-t="workout">Resume workout</button>`;
    } else if (done.length) {
      big = 'Good lift';
      bc = 'md';
      stt = done
        .map(w => {
          const n = prsOf(w).length;
          return `${esc(w.name)} · ${wSets(w)} sets · ${fint(toU(wVol(w)))} ${U()}${n ? ' · ' + n + ' PR' + (n > 1 ? 's' : '') : ''}`;
        })
        .join('<br>');
      acts = `<button class="btn wide" data-act="anyDay">Start another workout</button>`;
    } else if (rotM) {
      if (!R.rot.length) {
        big = 'Rotation';
        stt = 'Pick your rotation days in Setup.';
        acts = `<button class="btn wide" data-act="tab" data-t="setup">Open Setup</button>`;
      } else {
        big = esc(dayName(p));
        stt =
          R.done.length === R.rot.length
            ? `All ${R.rot.length} done this week. Go again, or rest up.`
            : `${R.done.length} of ${R.rot.length} done this week. Any order works.`;
        acts =
          `<button class="btn pri wide" data-act="start" data-day="${esc(p)}">Start ${esc(dayName(p))}</button>` +
          R.rot
            .filter(k => k !== p)
            .map(k => `<button class="btn" data-act="start" data-day="${esc(k)}">${esc(dayName(k))} instead</button>`)
            .join('') +
          `<button class="btn wide" data-act="free">Freestyle</button>`;
      }
    } else if (st === 'shifted') {
      big = 'Missed';
      stt = `Missed today. Your split moved forward a day, so ${esc(dayName(planFor(addD(t, 1))))} is tomorrow.`;
      acts = `<button class="btn" data-act="unshift" data-d="${t}">Undo shift</button><button class="btn" data-act="free">Freestyle</button>`;
    } else if (st === 'skipped') {
      big = 'Skipped';
      stt = 'Skipped today. The split carries on as planned tomorrow.';
      acts = `<button class="btn" data-act="unskip" data-d="${t}">Undo skip</button><button class="btn" data-act="free">Freestyle</button>`;
    } else {
      big = esc(dayName(p));
      if (p === 'rest') {
        bc = 'rest';
        stt = 'Rest day. Recover, or log some cardio.';
      } else stt = 'Today’s split day.';
      acts =
        (p !== 'rest'
          ? `<button class="btn pri wide" data-act="start" data-day="${p}">Start ${esc(dayName(p))}</button>`
          : `<button class="btn pri wide" data-act="anyDay">Train anyway</button>`) +
        `<button class="btn" data-act="shift" data-d="${t}">Missed it, shift</button><button class="btn" data-act="skip" data-d="${t}">Skip today</button>` +
        (p !== 'rest' ? `<button class="btn wide" data-act="free">Freestyle, off split</button>` : '');
    }
    let strip = '',
      sc = '';
    if (rotM) {
      sc = ` style="grid-template-columns:repeat(${Math.max(1, R.rot.length)},minmax(0,1fr))"`;
      strip = R.rot
        .map(
          k =>
            `<div class="${k === p && !S.active && !done.length ? 't' : ''} ${R.last[k] ? 'r' : ''}">${R.last[k] ? '✓ ' + WD[pd(R.last[k]).getDay()] : 'To do'}<b>${esc(dayName(k))}</b></div>`
        )
        .join('');
    } else
      for (let i = 0; i < 7; i++) {
        const d = addD(t, i),
          dp = statusFor(d) === 'shifted' ? '—' : planFor(d),
          nm = dp === '—' ? 'Missed' : dayName(dp);
        strip += `<div class="${i === 0 ? 't' : ''} ${dp === 'rest' ? 'r' : ''}">${WD[pd(d).getDay()]}<b>${esc(nm)}</b></div>`;
      }
    h += `<section class="plate"><div class="d">${dl}</div><div class="big ${bc}">${big}</div><div class="st">${stt}</div><div class="acts">${acts}</div><div class="strip"${sc}>${strip}</div></section>`;
    const wv = weekVol(weekStart(t)),
      tg = S.settings.targets;
    h += `<h2>This week's sets</h2><div class="card"><div class="vchips">${Object.keys(MUS)
      .filter(k => tg[k][1] > 0 || wv[k])
      .map(k => `<span class="vchip ${volCls(wv[k], tg[k])}">${MUS[k]} ${wv[k]}/${tg[k][0]}–${tg[k][1]}</span>`)
      .join(
        ''
      )}</div><p class="sm mute" style="margin:8px 0 0">Working sets since Sunday against your targets. Green is in range.</p></div>`;
    const prs = recentPRs(4);
    if (prs.length) h += `<h2>Recent PRs</h2><div class="list">${prs.map(prRow).join('')}</div>`;
    const rec = [
      ...sortW()
        .slice(0, 4)
        .map(w => ({ d: w.date, h: wRow(w) })),
      ...[...S.cardio]
        .sort((a, b) => (a.date < b.date ? 1 : -1))
        .slice(0, 3)
        .map(c => ({ d: c.date, h: cRow(c) }))
    ]
      .sort((a, b) => (a.d < b.d ? 1 : -1))
      .slice(0, 5);
    h +=
      `<h2>Recent sessions</h2>` +
      (rec.length
        ? `<div class="list">${rec.map(r => r.h).join('')}</div>`
        : `<div class="card empty">No sessions yet. Start today's workout above and it shows up here.</div>`);
    return h;
  }
  const prRow = p =>
    `<button class="li" data-act="openEx" data-ex="${esc(p.ex)}" data-u="${p.u ? 1 : 0}"><div class="grow"><div class="t1">${esc(exName(p.ex))}${p.u ? ' <span class="sm mute">· unilateral</span>' : ''}</div><div class="t2">${p.k}: ${esc(p.t)}</div></div><div class="r t2">${p.d ? sdate(p.d) : ''}</div></button>`;
  const wRow = w => {
    const n = prsOf(w).length;
    return `<button class="li chev" data-act="openW" data-id="${esc(w.id)}"><div class="grow"><div class="t1">${esc(w.name)}${n ? `<span class="pr">${n} PR</span>` : ''}</div><div class="t2">${fdate(w.date)} · ${w.ex.length} lift${w.ex.length === 1 ? '' : 's'} · ${wSets(w)} sets · ${fint(toU(wVol(w)))} ${U()}</div></div></button>`;
  };
  const cRow = c =>
    `<button class="li" data-act="openC" data-id="${esc(c.id)}"><div class="grow"><div class="t1">${esc(CA[c.act]?.n || c.act)}</div><div class="t2">${fdate(c.date)} · ${c.min ? c.min + ' min' : ''}${c.dist ? ' · ' + fdist(c.dist) + ' ' + dU() : ''}${c.note ? ' · ' + esc(c.note) : ''}</div></div><div class="r t2">Cardio</div></button>`;

  /* ---------- workout ---------- */
  function vWorkout() {
    if (!S.active) {
      const rotM = isRot(),
        p = rotM ? rotNext().next : planFor(today());
      let h = `<h2 style="margin-top:6px">Start lifting</h2><div class="list">`;
      for (const id in S.settings.days)
        if (id !== 'rest')
          h += `<button class="li chev" data-act="start" data-day="${esc(id)}"><div class="grow"><div class="t1">${esc(S.settings.days[id].n)}${id === p && (rotM || !statusFor(today())) ? ` <span class="pr">${rotM ? 'NEXT' : 'TODAY'}</span>` : ''}</div><div class="t2">${S.settings.days[
            id
          ].p
            .slice(0, 5)
            .map(x => PAT[x]?.n || x)
            .join(', ')}${S.settings.days[id].p.length > 5 ? '…' : ''}</div></div></button>`;
      h += `<button class="li chev" data-act="free"><div class="grow"><div class="t1">Freestyle</div><div class="t2">Off split, any movement, your own name</div></div></button></div>`;
      h += `<h2>Log cardio</h2><div class="cgrid">${CARDIO.map(([id, n]) => `<button data-act="cardio" data-a="${id}">${n}</button>`).join('')}</div>`;
      return h;
    }
    const A = S.active;
    let h = `<div class="row" style="margin:4px 0 10px"><div class="grow"><h2 style="margin:0">${esc(A.name)}</h2><div class="sm mute">${A.edit ? 'Editing a saved workout' : A.free ? 'Freestyle' : 'Split day'}</div></div><input type="date" data-in="adate" value="${A.date}" style="width:auto;max-width:170px" aria-label="Workout date"></div>`;
    if (!A.ex.length)
      h += `<div class="card empty">Tap <b>Add exercise</b>, pick a movement pattern, then the lift.</div>`;
    else if (!A.free && !A.edit)
      h += `<p class="sm mute" style="margin:-4px 2px 10px">Your planned movements, in order. Tap <b>Change</b> to pick a different lift. Movements you leave empty are dropped when you finish.</p>`;
    A.ex.forEach((e, i) => (h += exCard(e, i)));
    h += `<button class="btn full" data-act="addEx" style="margin-bottom:10px">+ Add exercise</button>`;
    h += `<div class="grid2"><button class="btn" data-act="discard">${A.edit ? 'Cancel edit' : 'Discard'}</button><button class="btn pri" data-act="finish">${A.edit ? 'Save changes' : 'Finish workout'}</button></div>`;
    return h;
  }
  /* last session of this lift in the same mode (unilateral or both sides) */
  const lastSess = (e, other) =>
    hist(tk(e.id, other ? !e.uni : !!e.uni), S.active.id).find(h => h.w.date <= S.active.date);
  /* the one set that shows the PR badge: the best working set that beats your old best for this lift and mode */
  function prSet(e, pb) {
    if (!pb.n) return -1;
    let bi = -1,
      bv = 0;
    e.sets.forEach((s, j) => {
      if (s.wu || !(rr(s) > 0)) return;
      const L = ld(e.id, s, S.active.date),
        v = e1(L, rr(s));
      if ((L > pb.mw || v > pb.me + 0.05) && (v || L) > bv) {
        bv = v || L;
        bi = j;
      }
    });
    return bi;
  }
  /* gray hints: the same set number from your last session of this lift */
  function phFor(e, j, ls) {
    const s = e.sets[j];
    let n = 0;
    for (let k = 0; k < j; k++) if (!!e.sets[k].wu === !!s.wu) n++;
    const p = ls ? ls.sets.filter(x => !!x.wu === !!s.wu)[n] : null;
    return p ? { w: p.w, r: p.r, l: p.l != null ? p.l : p.r } : { w: null, r: null, l: null };
  }
  function exCard(e, i) {
    if (!e.id) {
      const pn = PAT[e.pat]?.n || 'Movement';
      return `<div class="ex dr" data-i="${i}"><div class="exh">${GRIP('ex')}<div class="grow"><div class="sm mute">${esc(pn)} · ${MUS[PAT[e.pat]?.mu] || ''}</div><div class="exn">Pick your ${esc(pn.toLowerCase())}</div></div><button class="btn sm ghost" data-act="exMenu" data-i="${i}" aria-label="Movement options">•••</button></div><div class="picks">${
        PAT[e.pat]
          ? bySets(allP(e.pat))
              .map(id => {
                const l = histAll(id)[0];
                return `<button class="pick" data-act="slotPick" data-i="${i}" data-ex="${esc(id)}"><b>${esc(exName(id))}</b><span>${l ? 'Last ' + sdate(l.w.date) : 'New'}</span></button>`;
              })
              .join('')
          : ''
      }</div></div>`;
    }
    const A = S.active,
      ex = EX[e.id] || { n: e.id, pat: '', mu: '' },
      ls = lastSess(e),
      lo = ls ? null : lastSess(e, true),
      pb = priorBest(tk(e.id, !!e.uni), A),
      pj = prSet(e, pb),
      note = S.settings.notes[e.id],
      fl = flagOn(e.id, A),
      uni = !!e.uni,
      u = uni ? ' u' : '';
    let h = `<div class="ex dr" data-i="${i}"><div class="exh">${GRIP('ex')}<div class="grow"><div class="exn">${esc(ex.n)}</div><div class="sm mute">${esc(PAT[ex.pat]?.n || '')} · ${MUS[ex.mu] || ''}${uni ? ' · Unilateral' : ''}</div></div><div class="row" style="flex-wrap:nowrap;gap:6px"><button class="anv ${e.up ? 'on' : ''}" data-act="upT" data-i="${i}" aria-pressed="${!!e.up}" aria-label="Move up in weight next time" title="Move up in weight next time">${ANV}</button><button class="btn sm" data-act="swapEx" data-i="${i}">Change</button><button class="btn sm ghost" data-act="exMenu" data-i="${i}" aria-label="Exercise options">•••</button></div></div>`;
    if (fl)
      h += `<div class="upf">${ANV}<div><b>Move up in weight</b><br><span>You flagged this last session.</span></div></div>`;
    if (e.up) h += `<p class="sm red" style="margin:6px 0 0">Flagged: you'll be told to move up next time.</p>`;
    h += ls
      ? `<div class="last">Last · ${sdate(ls.w.date)}: <b>${ls.sets.map(s => fs(e.id, s)).join(', ')}</b></div>`
      : lo
        ? `<div class="last mute">First ${uni ? 'unilateral' : 'both-sides'} session of this lift. Last ${uni ? 'both sides' : 'unilateral'} · ${sdate(lo.w.date)}: ${lo.sets.map(s => fs(e.id, s)).join(', ')}</div>`
        : `<div class="last mute">First time logging this lift.</div>`;
    h += `<p class="note" data-act="note" data-ex="${esc(e.id)}">${note ? 'Note: ' + esc(note) : '+ Add a note (seat, grip, cues)'}</p>`;
    h += `<div class="sethd${u}"><span>Set</span><span>${isBW(e.id) ? '+' + U() + ' on BW' : U()}</span><span></span>${uni ? '<span>Right</span><span>Left</span>' : '<span>Reps</span>'}<span></span></div><div class="sets">`;
    const inp = (k, j, v, ph, lbl, mode) =>
      `<input class="kpi" readonly inputmode="none" data-act="kp" data-in="${k}" data-i="${i}" data-j="${j}" value="${v}" placeholder="${ph}" aria-label="${lbl}">`;
    e.sets.forEach((s, j) => {
      const ph = phFor(e, j, ls),
        isPr = j === pj;
      let n = 0;
      for (let k = 0; k <= j; k++) if (!e.sets[k].wu) n++;
      h +=
        `<div class="set${u} ${s.wu ? 'wu' : ''}"><button class="sn" data-act="wu" data-i="${i}" data-j="${j}" aria-label="Toggle warm-up">${s.wu ? 'W' : n}${isPr ? `<span class="pr sb" data-pr="${i}-${j}">PR</span>` : ''}</button>` +
        inp('w', j, fw(s.w), ph.w != null ? fw(ph.w) : isBW(e.id) ? '0' : '', isBW(e.id) ? 'Added weight' : 'Weight') +
        `<span class="x">×</span>` +
        inp('r', j, s.r ?? '', ph.r ?? '', uni ? 'Right reps' : 'Reps') +
        (uni ? inp('l', j, s.l ?? '', ph.l ?? '', 'Left reps') : '') +
        `<button class="del" data-act="delSet" data-i="${i}" data-j="${j}" aria-label="Remove set">×</button></div>`;
    });
    h += `</div><div class="row" style="margin-top:8px"><button class="btn sm" data-act="addSet" data-i="${i}">+ Set</button><button class="btn sm" data-act="openEx" data-ex="${esc(e.id)}" data-u="${e.uni ? 1 : 0}">History</button><span class="sm mute grow" style="text-align:right">Tap a set number to mark a warm-up</span></div></div>`;
    return h;
  }
  /* only one workout at a time: returns true (and points you to it) if one is already going */
  function busy(stay) {
    if (!S.active) return false;
    toast('Finish or discard the workout in progress first');
    if (!stay) go('workout');
    return true;
  }
  function startW(day, name, free) {
    if (busy()) return;
    const dd = S.settings.days[day],
      ex =
        !free && dd
          ? dd.p.map((pat, i) => {
              const id = dd.x[i] && EX[dd.x[i]] ? dd.x[i] : null;
              return { id, pat, slot: i, sets: mkSets(id), uni: uniPref(id) };
            })
          : [];
    S.active = { id: uid(), date: today(), day, free: !!free, name: name || dayName(day), ex, ts: Date.now() };
    saveActive();
    closeSheet();
    go('workout');
  }
  const mkSets = id => {
    const u = uniPref(id),
      ls = id ? hist(tk(id, u))[0] || histAll(id)[0] : null,
      n = ls ? Math.max(1, work(ls.sets).length) : 2;
    return Array.from({ length: n }, () => newSet(u));
  };
  const newSet = uni => (uni ? { w: null, r: null, l: null, wu: false } : { w: null, r: null, wu: false });
  let swapIdx = null;
  /* add-lift picker: today's patterns, then every other pattern in the same body region (upper/lower), then the rest */
  function pickPattern() {
    const A = S.active,
      dp = [...new Set(S.settings.days[A.day]?.p || [])].filter(p => PAT[p]),
      regs = new Set(dp.map(regionOf).filter(r => r !== 'core'));
    const near = Object.keys(PAT).filter(p => !dp.includes(p) && regs.has(regionOf(p))),
      other = Object.keys(PAT).filter(p => !dp.includes(p) && !near.includes(p));
    const rl = regs.size === 1 ? (regs.has('lower') ? 'lower body' : 'upper body') : 'this day';
    const row = p =>
      `<button class="li chev" data-act="pickPat" data-p="${p}"><div class="grow"><div class="t1">${esc(PAT[p].n)}</div><div class="t2">${MUS[PAT[p].mu]} · ${allIn(p).length} lifts</div></div></button>`;
    const sec = (t, l) => (l.length ? `<p class="sm mute">${t}</p><div class="list">${l.map(row).join('')}</div>` : '');
    sheet(
      shd(swapIdx != null ? 'Change lift' : 'Add exercise') +
        sec(esc(dayName(A.day)) + ' patterns', dp) +
        sec('More ' + rl + ' patterns', near) +
        sec(dp.length ? 'Other patterns' : 'All patterns', other)
    );
  }
  const allIn = p => [...PAT[p].l, ...S.settings.custom.filter(c => c.pat === p).map(c => c.id)];
  const allP = p => [...allIn(p), ...PAT[p].more];
  /* working sets per lift over the last 10 weeks; the pick panel sorts by this, ties keep library order */
  function recentSets() {
    const from = addD(today(), -70),
      n = {};
    for (const w of S.workouts) {
      if (w.date < from) continue;
      for (const e of w.ex) n[e.id] = (n[e.id] || 0) + work(e.sets).length;
    }
    return n;
  }
  const bySets = ids => {
    const n = recentSets();
    return ids
      .map((id, i) => ({ id, i, c: n[id] || 0 }))
      .sort((a, b) => b.c - a.c || a.i - b.i)
      .map(x => x.id);
  };
  function pickEx(p) {
    const row = id => {
      const l = histAll(id)[0];
      return `<button class="li" data-act="addExId" data-ex="${esc(id)}"><div class="grow"><div class="t1">${esc(exName(id))}</div><div class="t2">${
        l
          ? 'Last ' +
            sdate(l.w.date) +
            ' · ' +
            work(l.sets)
              .map(s => fs(id, s))
              .join(', ')
          : 'Not logged yet'
      }</div></div></button>`;
    };
    sheet(
      shd(esc(PAT[p].n)) +
        `<div class="list">${allP(p).map(row).join('')}</div>
 <label class="f" for="nx">Add your own ${esc(PAT[p].n.toLowerCase())} exercise</label><div class="row"><input id="nx" class="grow" placeholder="e.g. Machine Preacher Curl" style="flex:1"><button class="btn" data-act="newEx" data-p="${p}">Add</button></div><button class="btn ghost sm" data-act="addEx" data-keep="1" style="margin-top:10px">‹ ${swapIdx != null ? 'Other movement patterns' : 'Back to patterns'}</button>`
    );
  }
  function addExToActive(id) {
    const A = S.active,
      si = swapIdx;
    swapIdx = null;
    if (si != null && A.ex[si]) {
      const e = A.ex[si];
      e.uni = uniPref(id);
      delete e.prc;
      if (!e.id || !e.sets.some(x => x.r || x.w || x.l)) e.sets = mkSets(id);
      else
        for (const x of e.sets) {
          if (e.uni) {
            if (x.l === undefined) x.l = null;
          } else delete x.l;
        }
      e.id = id;
      if (EX[id]) e.pat = EX[id].pat;
      saveActive();
      closeSheet();
      render();
      return;
    }
    A.ex.push({ id, pat: EX[id]?.pat, sets: mkSets(id), uni: uniPref(id) });
    saveActive();
    closeSheet();
    render();
    setTimeout(() => {
      const c = document.querySelectorAll('.ex');
      c[c.length - 1]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  }
  function cleanW(A) {
    const w = clone(A);
    w.ex = w.ex
      .filter(e => e.id)
      .map(e => {
        const o = {
          id: e.id,
          sets: e.sets
            .filter(s => rr(s) > 0)
            .map(s => {
              const x = { w: s.w || 0, r: s.r || 0, wu: !!s.wu };
              if (e.uni) x.l = s.l || 0;
              return x;
            })
        };
        if (e.uni) o.uni = 1;
        if (e.up) o.up = 1;
        return o;
      })
      .filter(e => e.sets.length);
    delete w.edit;
    return w;
  }
  /* "move up" flag: shows only in the first session of that lift after the workout that flagged it. It is worked
     out from history, so a later session of the lift (or an edit of an old workout) can never leave it stuck on. */
  const wKey = w => (w.date || '') + '|' + String(w.ts || 0).padStart(15, '0');
  function flagOn(id, A) {
    const f = S.settings.up[id];
    if (!f || A.edit || f === A.id) return false;
    const fw = S.workouts.find(w => w.id === f);
    if (!fw) return false;
    const k = wKey(fw);
    return !S.workouts.some(w => w.id !== f && w.id !== A.id && wKey(w) > k && w.ex.some(x => x.id === id));
  }
  function finish() {
    const A = S.active,
      w = cleanW(A);
    if (!w.ex.length) {
      toast('Log reps on at least one set first');
      return;
    }
    if (!A.free && !A.edit) {
      const dd = S.settings.days[A.day];
      if (dd) {
        for (const e of A.ex)
          if (e.slot != null && e.id && dd.p[e.slot] === EX[e.id]?.pat && e.sets.some(x => rr(x) > 0))
            dd.x[e.slot] = e.id;
        saveSettings();
      }
    }
    {
      const up = S.settings.up;
      for (const e of w.ex) {
        if (e.up) {
          /* re-saving an old flagged workout must not replace a newer flag */
          const cur = up[e.id] && S.workouts.find(o => o.id === up[e.id]);
          if (!cur || cur.id === w.id || wKey(cur) <= wKey({ ...w, ts: w.ts || Date.now() })) up[e.id] = w.id;
        } else if (up[e.id] === w.id || (!A.edit && up[e.id])) delete up[e.id];
      }
      saveSettings();
    }
    const ex = S.workouts.findIndex(o => o.id === w.id);
    w.ts = w.ts || Date.now();
    if (ex >= 0) S.workouts[ex] = w;
    else S.workouts.push(w);
    saveW(w);
    S.active = null;
    saveActive();
    const prs = prsOf(w);
    go('home');
    sheet(
      shd(A.edit ? 'Workout updated' : 'Workout complete') +
        `<p class="mute" style="margin:0">${esc(w.name)} · ${fdate(w.date)}</p><div class="stats"><div class="stat"><b>${wSets(w)}</b><span>working sets</span></div><div class="stat"><b>${fint(toU(wVol(w)))}</b><span>volume, ${U()}</span></div><div class="stat"><b>${prs.length}</b><span>PRs</span></div></div>` +
        (prs.length ? `<h3>PRs hit</h3><div class="list">${prs.map(prRow).join('')}</div>` : '') +
        `<h3>Lifts</h3><table class="t">${w.ex.map(e => `<tr><td>${esc(exName(e.id))}${e.up ? ' <span class="ia" title="Move up next time">' + ANV + '</span>' : ''}</td><td class="n">${e.sets.map(s => fs(e.id, s)).join(', ')}</td></tr>`).join('')}</table><p class="sm mute" style="margin-top:10px">Volume is weight × reps over working sets. Warm-ups don't count toward sets, volume or PRs.</p><button class="btn pri full" data-act="close" style="margin-top:8px">Done</button>`
    );
  }

  /* ---------- history ---------- */
  function vHistory() {
    let h = `<div class="seg" style="margin-top:4px">${[
      ['workouts', 'Workouts'],
      ['cal', 'Calendar'],
      ['muscle', 'Body part'],
      ['cardio', 'Cardio']
    ]
      .map(([k, n]) => `<button class="${hmode === k ? 'on' : ''}" data-act="hmode" data-m="${k}">${n}</button>`)
      .join('')}</div>`;
    if (hmode === 'workouts') {
      const f = [
        ['all', 'All'],
        ...Object.keys(S.settings.days)
          .filter(k => k !== 'rest')
          .map(k => [k, S.settings.days[k].n]),
        ['free', 'Freestyle']
      ];
      h += `<div class="chips">${f.map(([k, n]) => `<button class="chip ${hfilter === k ? 'on' : ''}" data-act="hf" data-f="${esc(k)}">${esc(n)}</button>`).join('')}</div>`;
      const ws = sortW().filter(w => hfilter === 'all' || (hfilter === 'free' ? w.free : !w.free && w.day === hfilter));
      if (!ws.length) return h + `<div class="card empty">No workouts here yet.</div>`;
      let m = '';
      h +=
        ws
          .map(w => {
            const mm = w.date.slice(0, 7);
            let s = '';
            if (mm !== m) {
              s = (m ? '</div>' : '') + `<h2>${MON[+mm.slice(5) - 1]} ${mm.slice(0, 4)}</h2><div class="list">`;
              m = mm;
            }
            return s + wRow(w);
          })
          .join('') + '</div>';
      return h;
    }
    if (hmode === 'cal') return h + vCal();
    if (hmode === 'cardio') {
      const cs = [...S.cardio].sort((a, b) => (a.date < b.date ? 1 : -1));
      const mins = cs.filter(c => c.date >= weekStart(today())).reduce((a, c) => a + (+c.min || 0), 0);
      return (
        h +
        `<div class="card"><b>${mins} min</b> <span class="mute">of cardio this week</span></div>` +
        (cs.length
          ? `<div class="list">${cs.map(cRow).join('')}</div>`
          : `<div class="card empty">No cardio logged. Use the Workout tab to log a session.</div>`)
      );
    }
    if (hmuscle) {
      const ids = new Set();
      for (const w of S.workouts) for (const e of w.ex) if (EX[e.id]?.mu === hmuscle) ids.add(e.id);
      h += `<button class="btn ghost sm" data-act="hmus" data-m="">‹ All body parts</button><h2>${MUS[hmuscle]}</h2>`;
      if (!ids.size) return h + `<div class="card empty">Nothing logged for ${MUS[hmuscle].toLowerCase()} yet.</div>`;
      return (
        h +
        `<div class="list">${[...ids]
          .map(id => ({ id, l: histAll(id) }))
          .sort((a, b) => (a.l[0].w.date < b.l[0].w.date ? 1 : -1))
          .map(({ id, l }) => {
            const mi = maxInfo(tk(id, mainU(id)));
            return `<button class="li chev" data-act="openEx" data-ex="${esc(id)}"><div class="grow"><div class="t1">${esc(exName(id))}</div><div class="t2">${l.length} sessions · last ${sdate(l[0].w.date)}${mi.e ? ' · e1RM ' + fwu(Math.round(mi.e)) : ''}</div></div></button>`;
          })
          .join('')}</div>`
      );
    }
    const cnt = {};
    for (const k in MUS) cnt[k] = new Set();
    for (const w of S.workouts)
      for (const e of w.ex) {
        const mu = EX[e.id]?.mu;
        if (mu) cnt[mu].add(w.id);
      }
    return (
      h +
      `<div class="list">${Object.keys(MUS)
        .map(
          k =>
            `<button class="li chev" data-act="hmus" data-m="${k}"><div class="grow"><div class="t1">${MUS[k]}</div><div class="t2">${cnt[k].size} sessions</div></div></button>`
        )
        .join('')}</div>`
    );
  }
  function openW(id) {
    const w = S.workouts.find(x => x.id === id);
    if (!w) return;
    const prs = prsOf(w),
      left = [...prs];
    sheet(
      shd(esc(w.name)) +
        `<p class="mute" style="margin:0">${fdate(w.date)}${w.free ? ' · Freestyle' : ''}</p><div class="stats"><div class="stat"><b>${wSets(w)}</b><span>working sets</span></div><div class="stat"><b>${fint(toU(wVol(w)))}</b><span>volume, ${U()}</span></div><div class="stat"><b>${prs.length}</b><span>PRs</span></div></div>` +
        `<div class="list">${w.ex.map(e => liftRow(e, left)).join('')}</div>
 <div class="grid2"><button class="btn" data-act="delW" data-id="${esc(id)}">Delete</button><button class="btn" data-act="editW" data-id="${esc(id)}">Edit</button></div>`
    );
  }
  /* one panel per lift in a saved workout: name, then its PR (if it hit one), then every set */
  function liftRow(e, prs) {
    const u = isUniE(e),
      i = prs.findIndex(p => p.ex === e.id && !!p.u === u),
      p = i >= 0 ? prs.splice(i, 1)[0] : null;
    return `<button class="li" data-act="openEx" data-ex="${esc(e.id)}" data-u="${u ? 1 : 0}"><div class="grow"><div class="t1">${esc(exName(e.id))}${u ? ' <span class="sm mute">· unilateral</span>' : ''}</div>${p ? `<div class="t2 prl"><span class="pr">PR</span> ${p.k}: ${esc(p.t)}</div>` : ''}<div class="t2">${e.sets.map(s => fs(e.id, s)).join(', ')}</div></div></button>`;
  }
  /* the mode a lift was last logged in (or will start in, if never logged) */
  const mainU = id => {
    const l = histAll(id)[0];
    if (!l) return uniPref(id);
    const e = l.w.ex.find(x => x.id === id);
    return e ? isUniE(e) : false;
  };
  /* one lift's history; unilateral and both-sides sessions each get their own stats, trend and list */
  function openEx(id, all, um) {
    openT.delete('ex');
    const has = u => hist(tk(id, u), S.active?.id).length > 0;
    let u = um === '1' ? true : um === '0' ? false : mainU(id);
    if (!has(u) && has(!u)) u = !u;
    const both = has(true) && has(false),
      k = tk(id, u);
    const l = hist(k, S.active?.id),
      mi = maxInfo(k),
      note = S.settings.notes[id],
      shown = all ? l : l.slice(0, 5);
    const pts = [...l]
      .reverse()
      .map(h => ({
        x: h.w.date,
        y: toU(
          Math.max(
            ...work(h.sets).map(s => {
              const L = ld(id, s, h.w.date);
              return e1(L, rr(s)) || L;
            }),
            0
          )
        )
      }))
      .filter(p => p.y > 0);
    sheet(
      shd(esc(exName(id))) +
        `<p class="mute sm" style="margin:0">${esc(PAT[EX[id]?.pat]?.n || '')} · ${MUS[EX[id]?.mu] || ''}${both ? '' : u ? ' · Unilateral' : ''}</p>` +
        (both
          ? `<div class="seg" style="margin-top:10px">${[
              [0, 'Both sides'],
              [1, 'Unilateral']
            ]
              .map(
                ([v, n]) =>
                  `<button class="${+u === v ? 'on' : ''}" data-act="${all ? 'openExAll' : 'openEx'}" data-ex="${esc(id)}" data-u="${v}">${n}</button>`
              )
              .join('')}</div>`
          : '') +
        `<div class="stats"><div class="stat"><b>${mi.e ? fw(Math.round(mi.e)) : '—'}</b><span>est. 1RM</span></div><div class="stat"><b>${mi.t ? fw(mi.t) : '—'}</b><span>tested max</span></div><div class="stat"><b>${l.length}</b><span>sessions</span></div></div>` +
        (pts.length > 1
          ? trendBox(
              'ex',
              '1RM trend',
              `<p class="sm mute" style="margin:8px 0 0">Best estimated 1RM per session, ${U()}</p>` +
                chart(pts, v => String(Math.round(v)))
            )
          : '') +
        `<p class="note" data-act="note" data-ex="${esc(id)}">${note ? 'Note: ' + esc(note) : '+ Add a note'}</p>` +
        (shown.length
          ? `<table class="t">${shown.map(h => `<tr><td>${sdate(h.w.date)}<div class="sm mute">${esc(h.w.name)}</div></td><td class="n">${h.sets.map(s => fs(id, s)).join('<br>')}</td></tr>`).join('')}</table>`
          : '<p class="empty">Not logged yet.</p>') +
        (!all && l.length > 5
          ? `<button class="btn full" data-act="openExAll" data-ex="${esc(id)}" data-u="${u ? 1 : 0}" style="margin-top:10px">Show all ${l.length} sessions</button>`
          : '')
    );
  }

  /* weekly working sets for the last 12 weeks (this week so far is the last point), for one muscle or all lifting */
  function setsTrend() {
    const first = S.workouts.reduce((a, w) => (!a || w.date < a ? w.date : a), ''),
      cur = weekStart(today()),
      pts = [];
    for (let i = 11; i >= 0; i--) {
      const ws = addD(cur, -7 * i);
      if (!first || ws < weekStart(first)) continue;
      const end = addD(ws, 7);
      pts.push({
        x: ws,
        y: trendMus
          ? weekVol(ws)[trendMus]
          : S.workouts.filter(w => w.date >= ws && w.date < end).reduce((a, w) => a + wSets(w), 0)
      });
    }
    const t = trendMus && S.settings.targets[trendMus];
    return (
      `<select data-in="tmus" aria-label="Muscle" style="margin-top:8px"><option value="">All working sets</option>${Object.keys(
        MUS
      )
        .map(k => `<option value="${k}" ${trendMus === k ? 'selected' : ''}>${MUS[k]}</option>`)
        .join('')}</select>` +
      (pts.length > 1
        ? chart(pts, v => String(Math.round(v))) +
          `<p class="sm mute" style="margin:0">Sets per week, by the Sunday it starts. The last point is this week so far.${t ? ` Target ${t[0]}–${t[1]}.` : ''}</p>`
        : `<p class="sm mute" style="margin:8px 0 0">Log a couple of weeks to see a trend.</p>`)
    );
  }

  /* ---------- progress ---------- */
  function vProgress() {
    const mxT = (id, lbl) => {
      const u = mainU(id),
        m = maxInfo(tk(id, u));
      return `<button class="mx" data-act="openEx" data-ex="${id}" data-u="${u ? 1 : 0}"><div class="l">${lbl}</div><div class="v">${m.e ? fw(Math.round(m.e)) : '—'}<small>${U()}</small></div><div class="s">Est. 1RM${m.ed ? ' · ' + sdate(m.ed) : ''}</div><div class="s" style="margin-top:6px">Tested: ${m.t ? fwu(m.t) + ' · ' + sdate(m.td) : 'none yet'}</div></button>`;
    };
    const wv = weekVol(vweek),
      tg = S.settings.targets,
      isCur = vweek === weekStart(today());
    let h =
      `<h2 style="margin-top:6px">Weekly sets per muscle</h2><div class="card"><div class="row" style="justify-content:space-between;margin-bottom:6px"><button class="btn sm" data-act="wk" data-n="-7" aria-label="Previous week">‹</button><b>${isCur ? 'This week' : 'Week of ' + sdate(vweek)}</b><button class="btn sm" data-act="wk" data-n="7" ${isCur ? 'disabled style="opacity:.35"' : ''} aria-label="Next week">›</button></div>` +
      bodyMap(wv, tg);
    for (const k in MUS) {
      const t = tg[k],
        n = wv[k];
      if (!t[1] && !n) continue;
      const mx = Math.max(t[1] * 1.4, n, 1);
      h += `<div class="vol"><span>${MUS[k]}</span><div class="bar"><div class="tg" style="left:${(t[0] / mx) * 100}%;width:${((t[1] - t[0]) / mx) * 100}%"></div><div class="fl ${volCls(n, t)}" style="width:${(n / mx) * 100}%"></div></div><span class="n"><b>${n}</b> / ${t[0]}–${t[1]}</span></div>`;
    }
    h += `<p class="sm mute" style="margin:6px 0 0">Working sets, Sunday to Saturday, counted to each lift's main muscle. The green band is your target.</p>${trendBox('wk', 'sets over recent weeks', setsTrend())}</div>`;
    const mxl = S.settings.mx.filter(id => EX[id]);
    h += `<div class="row" style="justify-content:space-between;align-items:baseline"><h2>Maxes</h2><button class="btn sm ghost" data-act="mxPick">Choose lifts</button></div><div class="maxes">${mxl.map(id => mxT(id, id === BENCH ? 'Bench' : id === SQUAT ? 'Squat' : exName(id))).join('')}</div><p class="sm mute">Estimated 1RM uses the Epley formula: weight × (1 + reps ÷ 30), from your best working set of 12 reps or fewer. Any single you log in a workout counts as a tested max.</p>`;
    const prs = recentPRs(10);
    h +=
      `<h2>Recent PRs</h2>` +
      (prs.length
        ? `<div class="list">${prs.map(prRow).join('')}</div>`
        : `<div class="card empty">PRs appear once you beat a lift you've logged before.</div>`);
    const bl = [...S.bw.list].sort((a, b) => (a.d < b.d ? 1 : -1)),
      lat = bl[0],
      m30 = bl.find(x => x.d <= addD(today(), -30));
    h +=
      `<h2>Body weight</h2><div class="card"><div class="row" style="align-items:flex-end"><div class="grow"><div style="font:700 40px/1 'Barlow Condensed'">${lat ? fw(lat.w) : '—'}<span class="mute" style="font-size:18px"> ${U()}</span></div><div class="sm mute">${lat ? 'Latest, ' + sdate(lat.d) : 'No entries yet'}${lat && m30 ? ' · ' + (lat.w - m30.w >= 0 ? '+' : '') + fw(lat.w - m30.w) + ' in 30 days' : ''}</div></div></div>` +
      (bl.length > 1
        ? trendBox(
            'bw',
            'weight trend',
            chart(
              [...bl].reverse().map(x => ({ x: x.d, y: toU(x.w) })),
              v => (Math.round(v * 10) / 10).toString()
            )
          )
        : '') +
      `<div class="row" style="margin-top:10px"><input id="bwv" inputmode="decimal" placeholder="Weight, ${U()}" style="flex:1"><input id="bwd" type="date" value="${today()}" style="flex:1"><button class="btn pri" data-act="addBw">Add</button></div>` +
      (bl.length
        ? `<table class="t" style="margin-top:8px">${bl
            .slice(0, 8)
            .map(
              x =>
                `<tr><td>${fdate(x.d)}</td><td class="n">${fwu(x.w)} <button class="btn sm ghost" data-act="delBw" data-d="${x.d}" aria-label="Delete entry">×</button></td></tr>`
            )
            .join('')}</table>`
        : '') +
      `</div>`;
    return h;
  }

  /* ---------- settings ---------- */
  function vSetup() {
    const st = S.settings,
      dayOpts = sel =>
        Object.keys(st.days)
          .map(k => `<option value="${esc(k)}" ${k === sel ? 'selected' : ''}>${esc(st.days[k].n)}</option>`)
          .join('');
    const act = st.shifts.filter(s => s >= (st.reset || '') && s <= today()).length;
    /* grouped by purpose: the split, training settings, app settings, then your data */
    let h = `<div class="grp" style="margin-top:6px">My split</div>`;
    h += `<h2 class="g1">Split mode</h2><div class="seg">${[
      ['week', 'Weekly schedule'],
      ['rot', 'Rotation']
    ]
      .map(
        ([k, n]) =>
          `<button class="${(st.mode || 'week') === k ? 'on' : ''}" data-act="smode" data-m="${k}">${n}</button>`
      )
      .join('')}</div>`;
    if (isRot())
      h += `<div class="card"><p class="sm">Do each of these once a week, in any order. Home suggests the one you haven't done yet this week. No weekdays, rest days or shifting.</p><div class="row">${Object.keys(
        st.days
      )
        .filter(k => k !== 'rest')
        .map(
          k =>
            `<button class="chip ${st.rot.includes(k) ? 'on' : ''}" data-act="rotT" data-k="${esc(k)}" aria-pressed="${st.rot.includes(k)}">${esc(st.days[k].n)}</button>`
        )
        .join('')}</div></div>`;
    else
      h += `<h2>Weekly split</h2><div class="card">${[0, 1, 2, 3, 4, 5, 6].map(i => `<div class="tw" style="grid-template-columns:110px minmax(0,1fr)"><span>${WDL[i]}</span><select data-in="wk" data-i="${i}">${dayOpts(st.week[i])}</select></div>`).join('')}
 <p class="sm mute" style="margin:8px 0">${act ? `Your split is shifted ${act} day${act > 1 ? 's' : ''} from this template.` : 'Your split matches this template.'}</p>${act ? '<button class="btn sm" data-act="realign">Realign to weekdays</button>' : ''}</div>`;
    h += `<h2>Split days</h2><p class="sm mute">The movements each day starts with, in order. Tap a day to reorder movements or set the default lift.</p><div class="list">${Object.keys(
      st.days
    )
      .filter(k => k !== 'rest')
      .map(
        k =>
          `<button class="li chev" data-act="editDay" data-day="${esc(k)}"><div class="grow"><div class="t1">${esc(st.days[k].n)}</div><div class="t2">${st.days[k].p.map(x => esc(PAT[x]?.n || x)).join(' → ') || 'No movements yet'}</div></div></button>`
      )
      .join('')}</div><button class="btn sm" data-act="newDay">+ New day type</button>`;
    h +=
      `<h2>My exercises</h2>` +
      (st.custom.length
        ? `<div class="list">${st.custom.map(c => `<div class="li"><div class="grow"><div class="t1">${esc(c.n)}</div><div class="t2">${esc(PAT[c.pat]?.n || '')}</div></div><button class="btn sm ghost" data-act="delCustom" data-id="${esc(c.id)}">Remove</button></div>`).join('')}</div>`
        : `<p class="sm mute">Exercises you add while picking a lift show up here.</p>`);
    h += `<h2>Share my setup</h2><div class="card"><p class="sm">A code with your split mode, schedule, split days, default lifts and your own exercises. No workouts or history. Send it to a friend, or paste one to use their setup.</p><div class="row"><button class="btn sm pri" data-act="shareSetup">Share my code</button><button class="btn sm" data-act="useSetup">Use a code</button></div></div>`;
    h += `<div class="grp">Training</div>`;
    h += `<h2 class="g1">Weekly set targets</h2><div class="card"><div class="tw sm mute"><span>Muscle</span><span>Min</span><span>Max</span></div>${Object.keys(
      MUS
    )
      .map(
        k =>
          `<div class="tw"><span>${MUS[k]}</span><input inputmode="numeric" data-in="tg" data-k="${k}" data-x="0" value="${st.targets[k][0]}" aria-label="${MUS[k]} min"><input inputmode="numeric" data-in="tg" data-k="${k}" data-x="1" value="${st.targets[k][1]}" aria-label="${MUS[k]} max"></div>`
      )
      .join('')}</div>`;
    h +=
      `<h2>Past maxes</h2><p class="sm mute">Maxes fill in from your workouts: any single rep counts as a tested max. Add one here only for a lift from before Ironclad.</p>` +
      (st.tested.length
        ? `<div class="list">${st.tested.map((x, i) => `<div class="li"><div class="grow"><div class="t1">${esc(exName(x.ex))}</div><div class="t2">${fdate(x.d)}</div></div><b>${fwu(x.w)}</b><button class="btn sm ghost" data-act="delMax" data-i="${i}" aria-label="Delete">×</button></div>`).join('')}</div>`
        : '') +
      `<button class="btn sm" data-act="testMax">+ Add a past max</button>`;
    h += `<h2>Rest timer</h2><div class="card"><div class="row"><div class="grow"><b>${S.settings.rest.on ? 'On' : 'Off'}</b><div class="sm mute">Starts when you finish a set's reps and tap Next, with a chime when time is up. Keep the app open to hear it.</div></div><button class="btn sm ${S.settings.rest.on ? 'pri' : ''}" data-act="restOn" role="switch" aria-checked="${S.settings.rest.on}">${S.settings.rest.on ? 'Turn off' : 'Turn on'}</button></div>${S.settings.rest.on ? `<label class="f" for="rs">Rest length</label><select id="rs" data-in="restSec">${[45, 60, 90, 120, 150, 180, 240, 300].map(v => `<option value="${v}" ${S.settings.rest.sec === v ? 'selected' : ''}>${Math.floor(v / 60)}:${pad(v % 60)}</option>`).join('')}</select>` : ''}</div>`;
    h += `<div class="grp">App</div>`;
    h += `<h2 class="g1">Units</h2><div class="seg">${['lb', 'kg'].map(u => `<button class="${U() === u ? 'on' : ''}" data-act="units" data-u="${u}">${u === 'lb' ? 'Pounds (lb)' : 'Kilograms (kg)'}</button>`).join('')}</div>`;
    h += `<h2>Theme</h2><div class="card"><div class="thc"><i data-sw="${esc(st.theme)}"></i><div class="grow"><b>${esc((THEMES.find(x => x[0] === st.theme) || THEMES[0])[1])}</b><div class="sm mute">Current theme</div></div></div><button class="btn sm" data-act="themeMenu" style="margin-top:10px">Adjust theme</button></div>`;
    h += `<div class="grp">Your data</div>`;
    h += vSync().replace('<h2>', '<h2 class="g1">');
    h += `<h2${syOn() ? '' : ' class="g1"'}>Backup</h2><div class="card"><p class="sm">Your log is saved on this phone. Save a backup now and then and keep it in Files or iCloud Drive. Ironclad reminds you on the 1st of Jan, Mar, May, Jul, Sep and Nov.</p><p class="sm mute">${st.bkAt ? 'Last backup ' + fdate(st.bkAt) + '. ' : ''}Next reminder ${fdate(bkNext(today()))}.</p><div class="row"><button class="btn sm pri" data-act="dlBk">Save backup</button><button class="btn sm" data-act="copyBk">Copy backup</button><button class="btn sm" data-act="restoreBk">Restore</button></div></div>`;
    h += `<h2>Export</h2><div class="card"><p class="sm">One Excel file with every set, your workouts, personal bests per lift, weekly sets per muscle, body weight and cardio.</p><button class="btn sm" data-act="xlsx">Export to Excel</button></div>`;
    h += `<p class="sm mute" style="text-align:center;margin:18px 0">Ironclad version ${VER}<br><span style="font-size:12px">Body map art from react-native-body-highlighter (MIT)</span><br><button class="btn sm ghost" data-act="patchNotes" style="font-size:12px;min-height:28px;margin-top:6px;padding:2px 8px">See patch notes</button></p>`;
    return h;
  }
  let dayDraft = null;
  function editDay(k, keep) {
    const st = S.settings;
    if (!keep) dayDraft = clone(st.days[k]);
    else {
      const n = $('#dn');
      if (n) dayDraft.n = n.value;
    }
    const d = dayDraft;
    sheet(
      shd('Edit ' + esc(st.days[k].n)) +
        `<label class="f" for="dn">Name</label><input id="dn" value="${esc(d.n)}"><p class="sm mute" style="margin:14px 0 6px">Movements, in the order you do them. Hold the grip to drag, or use the arrows.</p>` +
        (d.p.length
          ? `<div class="list">${d.p
              .map(
                (p, i) =>
                  `<div class="li dr" data-i="${i}" style="flex-wrap:wrap">${GRIP('slot', k)}<div class="grow" style="min-width:150px"><div class="t1">${i + 1}. ${esc(PAT[p]?.n || p)}</div><select data-in="slotx" data-i="${i}" style="margin-top:6px;min-height:40px;font-size:15px"><option value="">Ask me each time</option>${
                    PAT[p]
                      ? allP(p)
                          .map(
                            id =>
                              `<option value="${esc(id)}" ${d.x[i] === id ? 'selected' : ''}>${esc(exName(id))}</option>`
                          )
                          .join('')
                      : ''
                  }</select></div><div class="row" style="gap:4px;flex-wrap:nowrap"><button class="btn sm" data-act="slotMv" data-day="${esc(k)}" data-i="${i}" data-n="-1" aria-label="Move up">↑</button><button class="btn sm" data-act="slotMv" data-day="${esc(k)}" data-i="${i}" data-n="1" aria-label="Move down">↓</button><button class="btn sm" data-act="slotRm" data-day="${esc(k)}" data-i="${i}" aria-label="Remove">×</button></div></div>`
              )
              .join('')}</div>`
          : '<p class="empty">No movements yet.</p>') +
        `<label class="f" for="np">Add a movement</label><div class="row"><select id="np" style="flex:1">${Object.keys(
          PAT
        )
          .map(p => `<option value="${p}">${esc(PAT[p].n)} (${MUS[PAT[p].mu]})</option>`)
          .join('')}</select><button class="btn" data-act="slotAdd" data-day="${esc(k)}">Add</button></div>
 <p class="sm mute" style="margin-top:10px">The default lift updates to whatever you pick in your last workout.</p>
 <div class="grid2" style="margin-top:10px">${DAYS0[k] ? '<span></span>' : `<button class="btn" data-act="delDay" data-day="${esc(k)}">Delete day</button>`}<button class="btn pri" data-act="saveDay" data-day="${esc(k)}">Save</button></div>`
    );
  }

  /* ---------- calendar ---------- */
  let calM = today().slice(0, 7),
    calSel = today();
  function vCal() {
    const [y, m] = calM.split('-').map(Number),
      first = new Date(y, m - 1, 1),
      start = addD(ds(first), -first.getDay()),
      t = today();
    const wd = {},
      cd = {};
    for (const w of S.workouts) (wd[w.date] = wd[w.date] || []).push(w);
    for (const c of S.cardio) (cd[c.date] = cd[c.date] || []).push(c);
    const inM = Object.keys(wd).filter(d => d.startsWith(calM)).length,
      cM = Object.keys(cd).filter(d => d.startsWith(calM)).length;
    let h = `<div class="row" style="justify-content:space-between;margin-bottom:8px"><button class="btn sm" data-act="calNav" data-n="-1" aria-label="Previous month">‹</button><b style="font:700 22px 'Barlow Condensed'">${MON[m - 1]} ${y}</b><button class="btn sm" data-act="calNav" data-n="1" aria-label="Next month">›</button></div>
 <p class="sm mute" style="text-align:center">${inM} lifting day${inM === 1 ? '' : 's'} · ${cM} cardio day${cM === 1 ? '' : 's'}</p><div class="cal">${WD.map(d => `<div class="h">${d[0]}</div>`).join('')}`;
    for (let i = 0; i < 42; i++) {
      const d = addD(start, i);
      if (i >= 35 && !d.startsWith(calM)) break;
      const ws = wd[d] || [];
      h += `<button class="${d.startsWith(calM) ? '' : 'o'} ${d === t ? 'td' : ''} ${d === calSel ? 'sel' : ''}" data-act="calDay" data-d="${d}"><span>${+d.slice(8)}</span>${ws.length ? `<i>${esc(ws[0].name)}</i>` : ''}${cd[d] ? '<u></u>' : ''}</button>`;
    }
    h += `</div><p class="sm mute" style="margin-top:8px">Coloured tag: lifting session · green dot: cardio</p><h2>${fdate(calSel)}</h2>`;
    const sw = wd[calSel] || [],
      sc = cd[calSel] || [];
    h +=
      sw.length || sc.length
        ? `<div class="list">${sw.map(wRow).join('')}${sc.map(cRow).join('')}</div>`
        : `<div class="card empty">${calSel > t && !isRot() ? 'Planned: ' + esc(dayName(planFor(calSel))) : 'Nothing logged this day.'}</div>`;
    return h;
  }
  function bodyMap(wv, tg) {
    const f = k => {
      if (!k) return 'fill="var(--card2)"';
      const n = wv[k],
        t = tg[k];
      if (!n) return 'fill="var(--line)"';
      if (n < t[0]) return 'fill="var(--red)" fill-opacity=".45"';
      return 'fill="var(--red)"' + (n > t[1] && t[1] > 0 ? ' stroke="var(--ink)" stroke-width="5"' : '');
    };
    const fig = (sd, vb, lbl) =>
      `<figure><svg viewBox="${vb}" role="img" aria-label="${lbl} muscles hit this week">${Object.entries(BM[sd])
        .map(([k, d]) => `<path ${f(k)} d="${d}">${k ? `<title>${MUS[k]}: ${wv[k]}</title>` : ''}</path>`)
        .join('')}</svg><figcaption>${lbl}</figcaption></figure>`;
    return `<div class="body">${fig('f', '0 0 724 1448', 'Front')}${fig('b', '724 0 724 1448', 'Back')}</div>
 <div class="legend"><span><i style="background:var(--line)"></i>Not hit</span><span><i style="background:var(--red);opacity:.45"></i>Started</span><span><i style="background:var(--red)"></i>In target</span><span><i style="background:var(--red);outline:2px solid var(--ink)"></i>Over</span></div>`;
  }

  /* ---------- rest timer ---------- */
  let restEnd = 0,
    restT = null,
    actx = null;
  function startRest() {
    restEnd = Date.now() + S.settings.rest.sec * 1000;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      actx.resume && actx.resume();
    } catch (e) {}
    clearInterval(restT);
    restT = setInterval(tickRest, 250);
    tickRest();
  }
  function tickRest() {
    const el = $('#rest');
    if (!restEnd) {
      el.classList.remove('on');
      clearInterval(restT);
      return;
    }
    const left = Math.ceil((restEnd - Date.now()) / 1000);
    if (left <= 0) {
      restEnd = 0;
      el.classList.remove('on');
      clearInterval(restT);
      chime();
      toast('Rest is up. Next set!');
      return;
    }
    el.classList.add('on');
    el.querySelector('b').textContent = Math.floor(left / 60) + ':' + pad(left % 60);
  }
  function chime() {
    try {
      const t = actx.currentTime;
      for (const d of [0, 0.28, 0.56]) {
        const o = actx.createOscillator(),
          gn = actx.createGain();
        o.frequency.value = d < 0.5 ? 880 : 1175;
        gn.gain.setValueAtTime(0.0001, t + d);
        gn.gain.exponentialRampToValueAtTime(0.35, t + d + 0.02);
        gn.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.22);
        o.connect(gn);
        gn.connect(actx.destination);
        o.start(t + d);
        o.stop(t + d + 0.25);
      }
    } catch (e) {}
    try {
      navigator.vibrate && navigator.vibrate([200, 100, 200]);
    } catch (e) {}
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && restEnd) tickRest();
  });

  /* ---------- number pad: weight NEXT reps NEXT next set ---------- */
  let kf = null;
  const KO = e => (e.uni ? ['w', 'r', 'l'] : ['w', 'r']);
  const kpEl = () => kf && document.querySelector(`.kpi[data-i="${kf.i}"][data-j="${kf.j}"][data-in="${kf.k}"]`);
  function kpOpen(i, j, k) {
    kf = { i, j, k, fresh: true };
    document.body.classList.add('kpo');
    $('#kp').classList.add('on');
    kpMark(true);
  }
  function kpHide() {
    document.body.classList.remove('kpo');
    $('#kp').classList.remove('on');
  }
  function kpClose() {
    if (!kf) return;
    kf = null;
    kpHide();
    render();
  }
  function kpMark(scroll) {
    document.querySelectorAll('.kpi.kf').forEach(x => x.classList.remove('kf'));
    const el = kpEl();
    if (!el) {
      kf = null;
      kpHide();
      return;
    }
    el.classList.add('kf');
    const e = S.active.ex[kf.i],
      s = e.sets[kf.j];
    let n = 0;
    for (let k = 0; k <= kf.j; k++) if (!e.sets[k].wu) n++;
    $('#kpLast').disabled = kpPrev() == null;
    $('#kpl').textContent =
      exName(e.id) +
      ' · ' +
      (s.wu ? 'warm-up' : 'set ' + n) +
      ' · ' +
      { w: isBW(e.id) ? 'added ' + U() : U(), r: e.uni ? 'right reps' : 'reps', l: 'left reps' }[kf.k];
    if (scroll) {
      const r = el.getBoundingClientRect(),
        kh = $('#kp').offsetHeight;
      if (r.bottom > innerHeight - kh - 12 || r.top < 80)
        window.scrollBy({ top: r.top - (innerHeight - kh) / 2 + 20, behavior: 'smooth' });
    }
  }
  function kpSet(v) {
    const e = S.active.ex[kf.i],
      s = e.sets[kf.j],
      n = parseFloat(v);
    if (kf.k === 'w') s.w = isNaN(n) ? null : fromU(n);
    else {
      s[kf.k] = isNaN(n) ? null : Math.round(n);
      if (s.w == null && !isNaN(n)) {
        const ph = phFor(e, kf.j, lastSess(e));
        if (ph.w != null) {
          s.w = ph.w;
          const we = document.querySelector(`.kpi[data-i="${kf.i}"][data-j="${kf.j}"][data-in="w"]`);
          if (we) we.value = fw(s.w);
        }
      }
    }
    saveActive();
  }
  /* "Last": copy this field from the set right before (warm-ups only copy warm-ups); nothing on the first set */
  function kpPrev() {
    const e = S.active.ex[kf.i],
      s = e.sets[kf.j];
    for (let k = kf.j - 1; k >= 0; k--) {
      const p = e.sets[k];
      if (!!p.wu === !!s.wu) {
        const v = kf.k === 'l' ? (p.l ?? p.r) : p[kf.k];
        return v == null || v === '' ? null : v;
      }
    }
    return null;
  }
  function kpLast() {
    const v = kpPrev();
    if (v == null) return;
    const el = kpEl();
    if (!el) return;
    const t = kf.k === 'w' ? fw(v) : String(v);
    el.value = t;
    kf.fresh = false;
    if (kf.k === 'w') {
      S.active.ex[kf.i].sets[kf.j].w = v;
      saveActive();
    } else kpSet(t);
    kpNext();
  }
  function kpKey(k) {
    const el = kpEl();
    if (!el) return;
    let v = kf.fresh ? '' : el.value;
    kf.fresh = false;
    if (k === 'del') v = v.slice(0, -1);
    else if (k === '.') {
      if (kf.k !== 'w' || v.includes('.')) return;
      v = (v || '0') + '.';
    } else {
      if (v.replace('.', '').length >= 5) return;
      v = v === '0' ? k : v + k;
    }
    el.value = v;
    kpSet(v);
  }
  function kpNext() {
    const e = S.active.ex[kf.i],
      s = e.sets[kf.j],
      o = KO(e),
      x = o.indexOf(kf.k);
    if (kf.k === 'w' && s.w == null) {
      const ph = phFor(e, kf.j, lastSess(e));
      if (ph.w != null) {
        s.w = ph.w;
        saveActive();
      }
    }
    if (x < o.length - 1) kf = { i: kf.i, j: kf.j, k: o[x + 1], fresh: true };
    else {
      const cel = prCheck(kf.i, kf.j);
      if (rr(s) > 0 && S.settings.rest.on) startRest();
      if (kf.j < e.sets.length - 1) kf = { i: kf.i, j: kf.j + 1, k: 'w', fresh: true };
      else {
        kpClose();
        if (cel) prCelebrate(cel);
        return;
      }
      if (cel) {
        render();
        kpMark(true);
        prCelebrate(cel);
        return;
      }
    }
    render();
    kpMark(true);
  }
  /* a small, one-time nod the first time a lift hits a PR in this workout */
  function prCheck(i, j) {
    const e = S.active.ex[i];
    if (!e?.id || e.prc) return null;
    const pb = priorBest(tk(e.id, !!e.uni), S.active);
    if (prSet(e, pb) !== j) return null;
    e.prc = 1;
    saveActive();
    return { i, j, n: exName(e.id) };
  }
  let prT;
  function prCelebrate(c) {
    document.querySelector(`.pr.sb[data-pr="${c.i}-${c.j}"]`)?.classList.add('pop');
    buzz();
    let el = $('#prpop');
    if (!el) {
      el = document.createElement('div');
      el.id = 'prpop';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.innerHTML = `<span class="pr">PR</span> ${esc(c.n)}`;
    el.classList.remove('on');
    void el.offsetWidth;
    el.classList.add('on');
    clearTimeout(prT);
    prT = setTimeout(() => el.classList.remove('on'), 2200);
  }
  /* light tap of haptic feedback where the phone allows it (Android vibrate; iOS 18+ switch-input trick) */
  function buzz() {
    try {
      if (navigator.vibrate) {
        navigator.vibrate(12);
        return;
      }
      let l = $('#hap');
      if (!l) {
        l = document.createElement('label');
        l.id = 'hap';
        l.setAttribute('aria-hidden', 'true');
        l.innerHTML = '<input type="checkbox" switch tabindex="-1">';
        document.body.appendChild(l);
      }
      l.click();
    } catch (err) {}
  }
  document.addEventListener('keydown', ev => {
    if (!kf || ev.metaKey || ev.ctrlKey) return;
    const k = ev.key;
    if (/^[0-9]$/.test(k) || k === '.') kpKey(k);
    else if (k === 'Backspace') kpKey('del');
    else if (k === 'Enter' || k === 'Tab') kpNext();
    else if (k === 'Escape') kpClose();
    else return;
    ev.preventDefault();
  });

  /* ---------- drag to reorder ---------- */
  /* Hold the grip about half a second (a buzz where the phone allows), then drag. The page can't scroll under your
     finger while dragging; it scrolls itself near the top and bottom edges. Workout cards fold to their names while
     you drag so the list is short. Move up / Move down stay in the ••• menu. */
  let drg = null;
  const HOLD = 450;
  document.addEventListener('pointerdown', ev => {
    const g = ev.target.closest('.grip');
    if (!g || drg || (ev.pointerType === 'mouse' && ev.button !== 0)) return;
    const row = g.closest('.dr');
    if (!row) return;
    ev.preventDefault();
    const st = { g, row, pid: ev.pointerId, y0: ev.clientY, y: ev.clientY, on: false, raf: 0 };
    drg = st;
    g.classList.add('hold');
    try {
      g.setPointerCapture(ev.pointerId);
    } catch (err) {}
    st.t = setTimeout(() => dragStart(st), HOLD);
  });
  document.addEventListener('pointermove', ev => {
    const st = drg;
    if (!st || ev.pointerId !== st.pid) return;
    st.y = ev.clientY;
    if (!st.on) {
      if (Math.abs(st.y - st.y0) > 12) dragEnd(false);
      return;
    }
    ev.preventDefault();
    dragUpdate();
  });
  document.addEventListener('pointerup', ev => drg && ev.pointerId === drg.pid && dragEnd(true));
  document.addEventListener('pointercancel', ev => drg && ev.pointerId === drg.pid && dragEnd(true));
  /* lock page scrolling while a grip is held or dragged */
  document.addEventListener(
    'touchmove',
    ev => {
      if (drg) ev.preventDefault();
    },
    { passive: false }
  );
  document.addEventListener('contextmenu', ev => {
    if (ev.target.closest('.grip')) ev.preventDefault();
  });
  const dragRows = st => [...st.box.children].filter(x => x.classList.contains('dr'));
  function dragStart(st) {
    if (drg !== st) return;
    st.on = true;
    st.kind = st.g.dataset.dl;
    st.box = st.row.parentElement;
    st.sc = st.row.closest('#sheet');
    if (kf) {
      kf = null;
      kpHide();
    }
    buzz();
    if (st.kind === 'ex') {
      document.body.classList.add('reord');
      const r = st.row.getBoundingClientRect();
      window.scrollBy(0, r.top + r.height / 2 - st.y);
    }
    st.row.classList.add('dragging');
    document.body.classList.add('dragon');
    const r = st.row.getBoundingClientRect();
    st.grab = st.y - r.top;
    dragUpdate();
    autoScroll(st);
  }
  function dragUpdate() {
    const st = drg,
      row = st.row;
    row.style.transform = '';
    for (let n = 0; n < 50; n++) {
      const rows = dragRows(st),
        i = rows.indexOf(row),
        prev = rows[i - 1],
        next = rows[i + 1],
        mid = el => {
          const r = el.getBoundingClientRect();
          return r.top + r.height / 2;
        };
      /* move the neighbor, never the dragged row, so the held grip stays put in the page */
      if (prev && st.y < mid(prev)) st.box.insertBefore(prev, row.nextSibling);
      else if (next && st.y > mid(next)) st.box.insertBefore(next, row);
      else break;
    }
    row.style.transform = `translateY(${st.y - st.grab - row.getBoundingClientRect().top}px)`;
  }
  function autoScroll(st) {
    const step = () => {
      if (drg !== st || !st.on) return;
      const H = st.sc ? st.sc.getBoundingClientRect() : { top: 0, bottom: innerHeight },
        top = H.top + (st.sc ? 50 : 90),
        bot = H.bottom - (st.sc ? 50 : 110);
      const d = st.y < top ? -Math.min(18, (top - st.y) / 3 + 4) : st.y > bot ? Math.min(18, (st.y - bot) / 3 + 4) : 0;
      if (d) {
        if (st.sc) st.sc.scrollTop += d;
        else window.scrollBy(0, d);
        dragUpdate();
      }
      st.raf = requestAnimationFrame(step);
    };
    st.raf = requestAnimationFrame(step);
  }
  function dragEnd(drop) {
    const st = drg;
    if (!st) return;
    drg = null;
    clearTimeout(st.t);
    cancelAnimationFrame(st.raf);
    st.g.classList.remove('hold');
    if (!st.on) return;
    const order = dragRows(st).map(x => +x.dataset.i);
    st.row.classList.remove('dragging');
    st.row.style.transform = '';
    document.body.classList.remove('reord', 'dragon');
    const moved = drop && order.some((v, i) => v !== i);
    if (st.kind === 'slot') {
      if (moved && dayDraft) {
        dayDraft.p = order.map(i => dayDraft.p[i]);
        dayDraft.x = order.map(i => dayDraft.x[i]);
      }
      const top = st.sc?.scrollTop || 0;
      editDay(st.g.dataset.day, 1);
      if (st.sc) st.sc.scrollTop = top;
      return;
    }
    const A = S.active;
    const ni = order.indexOf(+st.row.dataset.i);
    if (moved && A) {
      A.ex = order.map(i => A.ex[i]);
      saveActive();
    }
    render();
    document.querySelectorAll('.ex')[ni]?.scrollIntoView({ block: 'center' });
  }

  /* ---------- excel export ---------- */
  function loadXLSX() {
    return window.XLSX
      ? Promise.resolve()
      : new Promise((ok, no) => {
          const sc = document.createElement('script');
          sc.src = 'vendor/xlsx.full.min.js';
          sc.onload = ok;
          sc.onerror = no;
          document.head.appendChild(sc);
        });
  }
  async function exportXlsx() {
    toast('Building your spreadsheet…');
    try {
      await loadXLSX();
    } catch (e) {
      toast('Could not load the Excel tool. Check your connection and try again.');
      return;
    }
    const u = U(),
      r1 = v => Math.round(toU(v) * 10) / 10,
      ws = sortW().reverse();
    const sets = [
      [
        'Date',
        'Workout',
        'Split day',
        'Exercise',
        'Movement',
        'Muscle',
        'Set',
        'Warm-up',
        'Weight (' + u + ')',
        'Bodyweight lift',
        'Reps',
        'Load incl. body weight (' + u + ')',
        'Est. 1RM (' + u + ')',
        'Volume (' + u + ')'
      ]
    ];
    const sess = [['Date', 'Workout', 'Split day', 'Freestyle', 'Lifts', 'Working sets', 'Volume (' + u + ')', 'PRs']];
    for (const w of ws) {
      const prs = prsOf(w);
      sess.push([
        w.date,
        w.name,
        w.free ? '' : dayName(w.day),
        w.free ? 'Yes' : '',
        w.ex.length,
        wSets(w),
        Math.round(toU(wVol(w))),
        prs.map(p => exName(p.ex) + ': ' + p.k + ' ' + p.t).join('; ')
      ]);
      for (const e of w.ex) {
        let n = 0;
        for (const st of e.sets) {
          if (!st.wu) n++;
          const L = ld(e.id, st, w.date);
          sets.push([
            w.date,
            w.name,
            w.free ? 'Freestyle' : dayName(w.day),
            exName(e.id),
            PAT[EX[e.id]?.pat]?.n || '',
            MUS[EX[e.id]?.mu] || '',
            st.wu ? 'W' : n,
            st.wu ? 'Yes' : '',
            r1(st.w || 0),
            isBW(e.id) ? 'Yes' : '',
            fr(st),
            r1(L),
            st.wu ? '' : r1(e1(L, rr(st))) || '',
            st.wu ? 0 : Math.round(toU(L * rv(st)))
          ]);
        }
      }
    }
    const ids = new Set();
    for (const w of S.workouts) for (const e of w.ex) ids.add(tkE(e));
    const bests = [
      [
        'Exercise',
        'Movement',
        'Muscle',
        'Sessions',
        'First logged',
        'Last logged',
        'Heaviest load (' + u + ')',
        'Best est. 1RM (' + u + ')',
        'Best est. 1RM date',
        'Tested max (' + u + ')',
        'Tested max date',
        'Note'
      ]
    ];
    for (const k of ids) {
      const id = tkId(k),
        h = hist(k),
        mi = maxInfo(k);
      let hv = 0;
      for (const x of h) for (const st of work(x.sets)) hv = Math.max(hv, ld(id, st, x.w.date));
      bests.push([
        exName(id) + (tkUni(k) ? ' (unilateral)' : ''),
        PAT[EX[id]?.pat]?.n || '',
        MUS[EX[id]?.mu] || '',
        h.length,
        h[h.length - 1].w.date,
        h[0].w.date,
        r1(hv),
        mi.e ? r1(mi.e) : '',
        mi.ed,
        mi.t ? r1(mi.t) : '',
        mi.td,
        S.settings.notes[id] || ''
      ]);
    }
    {
      const hd = bests.shift();
      bests.sort((a, b) => (a[0] < b[0] ? -1 : 1));
      bests.unshift(hd);
    }
    const weeks = new Set(S.workouts.map(w => weekStart(w.date))),
      mk = Object.keys(MUS),
      vol = [['Week starting', ...mk.map(k => MUS[k])]];
    for (const wk of [...weeks].sort()) {
      const v = weekVol(wk);
      vol.push([wk, ...mk.map(k => v[k])]);
    }
    vol.push([]);
    vol.push(['Target min', ...mk.map(k => S.settings.targets[k][0])]);
    vol.push(['Target max', ...mk.map(k => S.settings.targets[k][1])]);
    const bw = [
      ['Date', 'Body weight (' + u + ')'],
      ...[...S.bw.list].sort((a, b) => (a.d < b.d ? -1 : 1)).map(x => [x.d, r1(x.w)])
    ];
    const ca = [
      ['Date', 'Activity', 'Minutes', 'Distance (' + dU() + ')', 'Note'],
      ...[...S.cardio]
        .sort((a, b) => (a.date < b.date ? -1 : 1))
        .map(c => [c.date, CA[c.act]?.n || c.act, c.min || '', c.dist ? fdist(c.dist) : '', c.note || ''])
    ];
    const wb = XLSX.utils.book_new();
    for (const [name, rows, wd] of [
      ['Sets', sets, [11, 16, 10, 30, 18, 12, 5, 8, 10, 10, 6, 14, 12, 12]],
      ['Workouts', sess, [11, 16, 10, 9, 6, 12, 12, 60]],
      ['Lift bests', bests, [30, 18, 12, 9, 12, 12, 14, 14, 14, 12, 12, 40]],
      ['Weekly sets', vol, [13, ...mk.map(() => 11)]],
      ['Body weight', bw, [11, 16]],
      ['Cardio', ca, [11, 16, 9, 12, 40]]
    ]) {
      const sh = XLSX.utils.aoa_to_sheet(rows);
      sh['!cols'] = wd.map(w => ({ wch: w }));
      if (rows.length > 1)
        sh['!autofilter'] = {
          ref: XLSX.utils.encode_range({ s: { r: 0, c: 0 }, e: { r: rows.length - 1, c: rows[0].length - 1 } })
        };
      XLSX.utils.book_append_sheet(wb, sh, name);
    }
    const buf = XLSX.write(wb, { bookType: 'xlsx', type: 'array' }),
      fn = 'Ironclad-' + today() + '.xlsx',
      type = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
    const r = await saveFile(new File([buf], fn, { type }), 'Ironclad export');
    if (r === 'download') toast('Spreadsheet saved');
  }
  /* opens the share sheet (Save to Files, AirDrop, …) where the phone has one, otherwise downloads.
     Returns 'share', 'download', or '' when the person cancelled. */
  async function saveFile(file, title) {
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title });
        return 'share';
      } catch (e) {
        if (e && e.name === 'AbortError') return '';
      }
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(file);
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      URL.revokeObjectURL(a.href);
      a.remove();
    }, 2000);
    return 'download';
  }

  /* ---------- backup reminder ---------- */
  /* pops up the first time the app is opened on or after the 1st of an odd month */
  function bkCheck() {
    const st = S.settings,
      c = bkCycle(today());
    if (st.bkLast >= c || S.active || $('#sheetWrap').classList.contains('on')) return;
    st.bkLast = c;
    saveSettings();
    if (!S.workouts.length && !S.cardio.length && !S.bw.list.length) return; /* nothing to back up yet */
    sheet(
      shd('Backup time') +
        `<p>It's the start of ${['January', 'March', 'May', 'July', 'September', 'November'][pd(c).getMonth() / 2]}, time to save a copy of your log. Keep it in Files or iCloud Drive so it's safe if anything happens to this phone.</p>${st.bkAt ? `<p class="sm mute">Last backup ${fdate(st.bkAt)}.</p>` : ''}<button class="btn pri full" data-act="dlBk">Save backup</button><div class="grid2" style="margin-top:8px"><button class="btn" data-act="copyBk">Copy backup</button><button class="btn" data-act="close">Not now</button></div>`
    );
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) bkCheck();
  });

  /* ---------- share my setup ---------- */
  /* a code with the split (mode, weekly schedule or rotation, days with their movements and default lifts)
     and custom exercises; never any history. Deflate-compressed where the phone supports it. */
  const SC = /IRONCLAD-1(z?)-([A-Za-z0-9_-]+)/;
  const b64u = bytes => {
    let t = '';
    for (let i = 0; i < bytes.length; i += 8192) t += String.fromCharCode(...bytes.subarray(i, i + 8192));
    return btoa(t).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  };
  const unb64u = t => Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  const pipe = async (bytes, stream) =>
    new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());
  async function packSetup() {
    const st = S.settings,
      bytes = new TextEncoder().encode(
        JSON.stringify({ mode: st.mode, week: st.week, rot: st.rot, days: st.days, custom: st.custom })
      );
    if (window.CompressionStream) {
      try {
        return 'IRONCLAD-1z-' + b64u(await pipe(bytes, new CompressionStream('deflate')));
      } catch (e) {}
    }
    return 'IRONCLAD-1-' + b64u(bytes);
  }
  async function unpackSetup(text) {
    const m = SC.exec(text || '');
    if (!m) throw new Error('no code');
    let bytes = unb64u(m[2]);
    if (m[1]) {
      if (!window.DecompressionStream) throw new Error('old phone');
      bytes = await pipe(bytes, new DecompressionStream('deflate'));
    }
    const o = JSON.parse(new TextDecoder().decode(bytes));
    if (!isObj(o) || !isObj(o.days)) throw new Error('bad code');
    return o;
  }
  /* applies a shared setup: split replaced, their exercises added to yours, history untouched */
  function applySetup(o) {
    const old = clone(S.settings),
      st = clone(S.settings);
    for (const c of arr(o.custom))
      if (
        isObj(c) &&
        typeof c.id === 'string' &&
        typeof c.n === 'string' &&
        PAT[c.pat] &&
        !st.custom.some(x => x.id === c.id)
      )
        st.custom.push(
          Object.assign({ id: c.id.slice(0, 80), n: c.n.slice(0, 80), pat: c.pat }, c.bw ? { bw: 1 } : {})
        );
    const known = new Set([...Object.keys(EXB), ...st.custom.map(c => c.id)]),
      days = {};
    for (const k in o.days) {
      const d = o.days[k];
      if (!isObj(d) || !k) continue;
      const pairs = arr(d.p)
        .map((p, i) => [p, arr(d.x)[i]])
        .filter(([p]) => typeof p === 'string' && PAT[p]);
      days[k.slice(0, 40)] = {
        n: String(d.n || k).slice(0, 40),
        p: pairs.map(x => x[0]),
        x: pairs.map(x => (typeof x[1] === 'string' && known.has(x[1]) ? x[1] : ''))
      };
    }
    if (!Object.keys(days).some(k => k !== 'rest')) throw new Error('no days');
    st.days = days;
    if (!days.rest) days.rest = { n: 'Rest', p: [], x: [] };
    st.week = (arr(o.week).length === 7 ? o.week : st.week).map(k => (days[k] ? k : 'rest'));
    st.mode = o.mode === 'rot' ? 'rot' : 'week';
    st.rot = arr(o.rot).filter(k => typeof k === 'string' && days[k] && k !== 'rest');
    S.settings = fillSettings(st);
    saveSettings();
    buildEx();
    closeSheet();
    render();
    toast('Setup applied', () => {
      S.settings = old;
      saveSettings();
      buildEx();
      render();
    });
  }

  /* ---------- actions ---------- */
  const getSet = b => S.active.ex[+b.dataset.i].sets[+b.dataset.j];
  const backupText = () =>
    JSON.stringify({ ironclad: 1, settings: S.settings, workouts: S.workouts, cardio: S.cardio, bw: S.bw });
  const ACT = {
    tab: b => {
      closeSheet();
      go(b.dataset.t);
    },
    close: closeSheet,
    closeBg: (b, e) => {
      if (e.target.id === 'sheetWrap') closeSheet();
    },
    undo: () => {
      $('#toast').classList.remove('on');
      if (undoFn) {
        const f = undoFn;
        undoFn = null;
        f();
      }
    },
    start: b => startW(b.dataset.day),
    anyDay: () => {
      if (busy()) return;
      sheet(
        shd('Train anyway') +
          `<p class="sm mute">Pick one of your programmed days, or go freestyle. Your split stays where it is.</p><div class="list">${Object.keys(
            S.settings.days
          )
            .filter(k => k !== 'rest')
            .map(
              k =>
                `<button class="li chev" data-act="start" data-day="${esc(k)}"><div class="grow"><div class="t1">${esc(S.settings.days[k].n)}</div><div class="t2">${S.settings.days[k].p.map(x => esc(PAT[x]?.n || x)).join(' → ')}</div></div></button>`
            )
            .join(
              ''
            )}<button class="li chev" data-act="free"><div class="grow"><div class="t1">Freestyle</div><div class="t2">Off split, any movement, your own name</div></div></button></div>`
      );
    },
    free: () => {
      if (busy()) return;
      sheet(
        shd('Freestyle workout') +
          `<p class="mute sm">Off-split session. It won't move your split.</p><label class="f" for="fn">Name</label><input id="fn" placeholder="e.g. Arms"><p class="sm mute" style="margin-top:12px">Show patterns from</p><div class="list">${Object.keys(
            S.settings.days
          )
            .filter(k => k !== 'rest')
            .map(
              k =>
                `<button class="li chev" data-act="freeGo" data-day="${esc(k)}"><div class="grow t1">${esc(S.settings.days[k].n)} patterns</div></button>`
            )
            .join(
              ''
            )}<button class="li chev" data-act="freeGo" data-day="rest"><div class="grow t1">All patterns</div></button></div>`
      );
    },
    freeGo: b => {
      const n = $('#fn').value.trim();
      startW(b.dataset.day, n || 'Freestyle', true);
    },
    shift: b => {
      const d = b.dataset.d,
        st = S.settings;
      st.skips = st.skips.filter(x => x !== d);
      if (!st.shifts.includes(d)) st.shifts.push(d);
      saveSettings();
      render();
      toast('Split shifted forward a day', () => {
        st.shifts = st.shifts.filter(x => x !== d);
        saveSettings();
        render();
      });
    },
    unshift: b => {
      S.settings.shifts = S.settings.shifts.filter(x => x !== b.dataset.d);
      saveSettings();
      render();
    },
    skip: b => {
      const d = b.dataset.d,
        st = S.settings;
      if (!st.skips.includes(d)) st.skips.push(d);
      saveSettings();
      render();
      toast('Marked as skipped', () => {
        st.skips = st.skips.filter(x => x !== d);
        saveSettings();
        render();
      });
    },
    unskip: b => {
      S.settings.skips = S.settings.skips.filter(x => x !== b.dataset.d);
      saveSettings();
      render();
    },
    realign: () => {
      const st = S.settings,
        old = [st.reset, [...st.shifts]];
      st.reset = addD(today(), 1);
      st.shifts = st.shifts.filter(s => s <= today());
      saveSettings();
      render();
      toast('From tomorrow the split follows your weekday template', () => {
        st.reset = old[0];
        st.shifts = old[1];
        saveSettings();
        render();
      });
    },
    addEx: b => {
      if (!b.dataset.keep) swapIdx = null;
      pickPattern();
    },
    pickPat: b => pickEx(b.dataset.p),
    addExId: b => addExToActive(b.dataset.ex),
    newEx: b => {
      const n = $('#nx').value.trim();
      if (!n) return;
      const id = 'c-' + slug(n) + '-' + uid().slice(-4);
      S.settings.custom.push({ id, n, pat: b.dataset.p });
      saveSettings();
      buildEx();
      addExToActive(id);
    },
    exMenu: b => {
      const i = +b.dataset.i,
        e = S.active.ex[i];
      sheet(
        shd(esc(e.id ? exName(e.id) : PAT[e.pat]?.n || '')) +
          `<div class="list"><button class="li" data-act="moveEx" data-i="${i}" data-n="-1">Move up</button><button class="li" data-act="moveEx" data-i="${i}" data-n="1">Move down</button><button class="li" data-act="swapEx" data-i="${i}">Choose a different lift</button>${e.id ? `<button class="li" data-act="uni" data-i="${i}">${e.uni ? 'Unilateral is on. Switch back to both sides' : 'Unilateral: log right and left'}</button>` : ''}${e.id ? `<button class="li" data-act="openEx" data-ex="${esc(e.id)}" data-u="${e.uni ? 1 : 0}">History</button>` : ''}<button class="li red" data-act="rmEx" data-i="${i}">Remove from workout</button></div>`
      );
    },
    uni: b => {
      const e = S.active.ex[+b.dataset.i];
      e.uni = !e.uni;
      delete e.prc;
      S.settings.uni[e.id] = e.uni ? 1 : 0;
      for (const x of e.sets) {
        if (e.uni) {
          if (x.l === undefined) x.l = null;
        } else delete x.l;
      }
      saveSettings();
      saveActive();
      closeSheet();
      render();
      toast(
        e.uni
          ? 'Unilateral: log right and left reps. Hints and PRs come from your unilateral sessions.'
          : 'Both sides together. Hints and PRs come from your both-sides sessions.'
      );
    },
    upT: b => {
      const e = S.active.ex[+b.dataset.i];
      e.up = !e.up;
      saveActive();
      render();
      if (e.up) toast('Flagged. Next time this lift says move up in weight.');
    },
    kp: b => {
      if (!S.active) return;
      kpOpen(+b.dataset.i, +b.dataset.j, b.dataset.in);
    },
    kpk: b => {
      if (!kf) return;
      const k = b.dataset.k;
      if (k === 'next') kpNext();
      else if (k === 'last') kpLast();
      else if (k === 'done') kpClose();
      else kpKey(k);
    },
    smode: b => {
      S.settings.mode = b.dataset.m;
      saveSettings();
      render();
    },
    rotT: b => {
      const st = S.settings,
        k = b.dataset.k,
        on = st.rot.includes(k);
      st.rot = Object.keys(st.days).filter(x => x !== 'rest' && (x === k ? !on : st.rot.includes(x)));
      saveSettings();
      render();
    },
    themeMenu: () => {
      const st = S.settings;
      sheet(
        shd('Theme') +
          `<div class="themes">${THEMES.map(([k, n]) => `<button class="th ${st.theme === k ? 'on' : ''}" data-act="theme" data-k="${k}"><i data-sw="${k}"></i>${n}</button>`).join('')}</div><button class="btn pri full" data-act="close" style="margin-top:12px">Done</button>`
      );
    },
    moveEx: b => {
      const i = +b.dataset.i,
        j = i + +b.dataset.n,
        a = S.active.ex;
      if (j < 0 || j >= a.length) {
        closeSheet();
        return;
      }
      [a[i], a[j]] = [a[j], a[i]];
      saveActive();
      closeSheet();
      render();
    },
    swapEx: b => {
      const i = +b.dataset.i,
        e = S.active.ex[i];
      swapIdx = i;
      pickEx(EX[e.id]?.pat || e.pat);
    },
    mxPick: () => {
      const st = S.settings,
        ids = new Set([BENCH, SQUAT, ...st.mx]);
      for (const w of S.workouts) for (const e of w.ex) ids.add(e.id);
      const l = [...ids]
        .filter(id => EX[id])
        .sort(
          (a, b) =>
            (a === BENCH ? -2 : a === SQUAT ? -1 : 0) - (b === BENCH ? -2 : b === SQUAT ? -1 : 0) ||
            exName(a).localeCompare(exName(b))
        );
      sheet(
        shd('Lifts on your stats page') +
          `<p class="sm mute" style="margin-top:0">Pick up to 4. Lifts show here once you've logged them.</p><div class="row">${l.map(id => `<button class="chip ${st.mx.includes(id) ? 'on' : ''}" data-act="mxT" data-ex="${esc(id)}" aria-pressed="${st.mx.includes(id)}">${esc(exName(id))}</button>`).join('')}</div><button class="btn pri full" data-act="close" style="margin-top:14px">Done</button>`
      );
    },
    mxT: b => {
      const st = S.settings,
        id = b.dataset.ex,
        k = st.mx.indexOf(id);
      if (k >= 0) {
        if (st.mx.length === 1) {
          toast('Keep at least one lift');
          return;
        }
        st.mx.splice(k, 1);
      } else {
        if (st.mx.length >= 4) {
          toast('Up to 4 lifts');
          return;
        }
        st.mx.push(id);
      }
      saveSettings();
      render();
      ACT.mxPick();
    },
    patchNotes: () =>
      sheet(
        shd('Patch notes') +
          PATCH.map(
            ([v, d, l]) =>
              `<h3 style="margin-bottom:4px">${v}${v === VER ? ' <span class="pr">CURRENT</span>' : ''}</h3><p class="sm mute" style="margin:0 0 4px">${d}</p><ul class="sm" style="margin:0 0 10px;padding-left:20px">${l.map(x => `<li>${x}</li>`).join('')}</ul>`
          ).join('') +
          `<button class="btn pri full" data-act="close" style="margin-top:8px">Done</button>`
      ),
    slotPick: b => {
      swapIdx = +b.dataset.i;
      addExToActive(b.dataset.ex);
    },
    rmEx: b => {
      const i = +b.dataset.i,
        e = S.active.ex.splice(i, 1)[0];
      saveActive();
      closeSheet();
      render();
      toast('Removed ' + (e.id ? exName(e.id) : PAT[e.pat]?.n), () => {
        S.active.ex.splice(i, 0, e);
        saveActive();
        render();
      });
    },
    addSet: b => {
      const e = S.active.ex[+b.dataset.i];
      e.sets.push(newSet(e.uni));
      saveActive();
      render();
    },
    delSet: b => {
      const e = S.active.ex[+b.dataset.i];
      e.sets.splice(+b.dataset.j, 1);
      saveActive();
      render();
    },
    wu: b => {
      const s = getSet(b);
      s.wu = !s.wu;
      saveActive();
      render();
    },
    discard: () => {
      const a = S.active;
      S.active = null;
      saveActive();
      go(a.edit ? 'history' : 'home');
      toast(a.edit ? 'Edit cancelled' : 'Workout discarded', () => {
        S.active = a;
        saveActive();
        go('workout');
      });
    },
    finish,
    note: b => {
      const id = b.dataset.ex;
      sheet(
        shd('Note · ' + esc(exName(id))) +
          `<textarea id="nt" placeholder="Seat height, grip, cues...">${esc(S.settings.notes[id] || '')}</textarea><button class="btn pri full" data-act="saveNote" data-ex="${esc(id)}" style="margin-top:10px">Save note</button>`
      );
    },
    saveNote: b => {
      const v = $('#nt').value.trim();
      if (v) S.settings.notes[b.dataset.ex] = v;
      else delete S.settings.notes[b.dataset.ex];
      saveSettings();
      closeSheet();
      render();
    },
    openEx: b => openEx(b.dataset.ex, false, b.dataset.u),
    openExAll: b => openEx(b.dataset.ex, true, b.dataset.u),
    openW: b => openW(b.dataset.id),
    delW: b => {
      const i = S.workouts.findIndex(w => w.id === b.dataset.id);
      if (i < 0) return closeSheet();
      const w = S.workouts.splice(i, 1)[0];
      S.del['w:' + w.id] = Date.now();
      saveLocal();
      closeSheet();
      render();
      toast('Workout deleted', () => {
        S.workouts.push(w);
        saveW(w);
        render();
      });
    },
    editW: b => {
      if (busy(true)) return;
      const w = S.workouts.find(x => x.id === b.dataset.id);
      if (!w) return closeSheet();
      S.active = clone(w);
      S.active.edit = true;
      for (const e of S.active.ex) e.uni = isUniE(e);
      saveActive();
      closeSheet();
      go('workout');
    },
    hmode: b => {
      hmode = b.dataset.m;
      hmuscle = null;
      render();
    },
    hf: b => {
      hfilter = b.dataset.f;
      render();
    },
    hmus: b => {
      hmuscle = b.dataset.m || null;
      render();
      window.scrollTo(0, 0);
    },
    cardio: b => {
      const a = b.dataset.a,
        c = CA[a];
      sheet(
        shd(esc(c.n)) +
          `<div class="grid2"><div><label class="f" for="cm">Minutes</label><input id="cm" inputmode="numeric" placeholder="30"></div>${c.d ? `<div><label class="f" for="cdi">Distance, ${dU()}</label><input id="cdi" inputmode="decimal" placeholder="optional"></div>` : `<div><label class="f" for="cdt">Date</label><input id="cdt" type="date" value="${today()}"></div>`}</div>${c.d ? `<label class="f" for="cdt">Date</label><input id="cdt" type="date" value="${today()}">` : ''}<label class="f" for="cn">Note</label><input id="cn" placeholder="optional"><button class="btn pri full" data-act="saveCardio" data-a="${a}" style="margin-top:12px">Log ${esc(c.n.toLowerCase())}</button>`
      );
    },
    saveCardio: b => {
      const min = parseFloat($('#cm').value) || 0,
        di = $('#cdi') ? parseFloat($('#cdi').value) || 0 : 0;
      if (!min && !di) {
        toast('Add minutes or distance');
        return;
      }
      const c = {
        id: uid(),
        act: b.dataset.a,
        date: $('#cdt').value || today(),
        min,
        dist: di ? (U() === 'kg' ? di / KM : di) : 0,
        note: $('#cn').value.trim()
      };
      S.cardio.push(c);
      saveC(c);
      closeSheet();
      render();
      toast(CA[c.act].n + ' logged');
    },
    openC: b => {
      const c = S.cardio.find(x => x.id === b.dataset.id);
      if (!c) return;
      sheet(
        shd(esc(CA[c.act]?.n || 'Cardio')) +
          `<p>${fdate(c.date)}${c.min ? ' · ' + c.min + ' min' : ''}${c.dist ? ' · ' + fdist(c.dist) + ' ' + dU() : ''}</p>${c.note ? `<p class="mute">${esc(c.note)}</p>` : ''}<button class="btn full" data-act="delC" data-id="${esc(c.id)}">Delete</button>`
      );
    },
    delC: b => {
      const i = S.cardio.findIndex(x => x.id === b.dataset.id);
      if (i < 0) return closeSheet();
      const c = S.cardio.splice(i, 1)[0];
      S.del['c:' + c.id] = Date.now();
      saveLocal();
      closeSheet();
      render();
      toast('Cardio deleted', () => {
        S.cardio.push(c);
        saveC(c);
        render();
      });
    },
    wk: b => {
      vweek = addD(vweek, +b.dataset.n);
      if (vweek > weekStart(today())) vweek = weekStart(today());
      render();
    },
    addBw: () => {
      const v = parseFloat($('#bwv').value),
        d = $('#bwd').value || today();
      if (!(v > 0)) {
        toast('Enter a weight');
        return;
      }
      S.bw.list = S.bw.list.filter(x => x.d !== d);
      S.bw.list.push({ d, w: fromU(v), _t: Date.now() });
      saveBw();
      render();
      toast('Body weight saved');
    },
    delBw: b => {
      const old = [...S.bw.list];
      S.bw.list = S.bw.list.filter(x => x.d !== b.dataset.d);
      S.del['b:' + b.dataset.d] = Date.now();
      saveBw();
      render();
      toast('Entry deleted', () => {
        for (const x of old) if (x.d === b.dataset.d) x._t = Date.now();
        S.bw.list = old;
        saveBw();
        render();
      });
    },
    testMax: () => {
      const ids = Object.values(EX).sort((a, b) => a.n.localeCompare(b.n));
      sheet(
        shd('Add a past max') +
          `<label class="f" for="tx">Lift</label><select id="tx"><option value="${BENCH}">Barbell Bench Press</option><option value="${SQUAT}">Barbell Back Squat</option>${ids
            .filter(x => x.id !== BENCH && x.id !== SQUAT)
            .map(x => `<option value="${esc(x.id)}">${esc(x.n)}</option>`)
            .join(
              ''
            )}</select><div class="grid2"><div><label class="f" for="tw">Weight, ${U()}</label><input id="tw" inputmode="decimal"></div><div><label class="f" for="td">Date</label><input id="td" type="date" value="${today()}"></div></div><button class="btn pri full" data-act="saveMax" style="margin-top:12px">Save max</button>`
      );
    },
    saveMax: () => {
      const v = parseFloat($('#tw').value);
      if (!(v > 0)) {
        toast('Enter a weight');
        return;
      }
      S.settings.tested.push({ ex: $('#tx').value, w: fromU(v), d: $('#td').value || today() });
      saveSettings();
      closeSheet();
      render();
      toast('Max saved');
    },
    units: b => {
      S.settings.units = b.dataset.u;
      saveSettings();
      render();
    },
    editDay: b => editDay(b.dataset.day),
    newDay: () => {
      const k = 'd' + uid().slice(-6);
      S.settings.days[k] = { n: 'New day', p: [], x: [] };
      saveSettings();
      render();
      editDay(k);
    },
    slotMv: b => {
      const i = +b.dataset.i,
        j = i + +b.dataset.n,
        d = dayDraft;
      if (j < 0 || j >= d.p.length) return;
      [d.p[i], d.p[j]] = [d.p[j], d.p[i]];
      [d.x[i], d.x[j]] = [d.x[j], d.x[i]];
      editDay(b.dataset.day, 1);
    },
    slotRm: b => {
      const i = +b.dataset.i;
      dayDraft.p.splice(i, 1);
      dayDraft.x.splice(i, 1);
      editDay(b.dataset.day, 1);
    },
    slotAdd: b => {
      dayDraft.p.push($('#np').value);
      dayDraft.x.push('');
      editDay(b.dataset.day, 1);
      const sh = $('#sheet');
      sh.scrollTop = sh.scrollHeight;
    },
    calNav: b => {
      const [y, m] = calM.split('-').map(Number),
        d = new Date(y, m - 1 + +b.dataset.n, 1);
      calM = ds(d).slice(0, 7);
      render();
    },
    calDay: b => {
      calSel = b.dataset.d;
      render();
    },
    restAdd: () => {
      restEnd += 15000;
      tickRest();
    },
    restSkip: () => {
      restEnd = 0;
      tickRest();
    },
    restOn: () => {
      S.settings.rest.on = !S.settings.rest.on;
      saveSettings();
      render();
    },
    xlsx: exportXlsx,
    theme: b => {
      S.settings.theme = b.dataset.k;
      saveSettings();
      applySkin();
      render();
      ACT.themeMenu();
    },
    delMax: b => {
      const old = [...S.settings.tested];
      S.settings.tested.splice(+b.dataset.i, 1);
      saveSettings();
      render();
      toast('Max deleted', () => {
        S.settings.tested = old;
        saveSettings();
        render();
      });
    },
    dlBk: async () => {
      const f = new File([backupText()], 'ironclad-backup-' + today() + '.json', { type: 'application/json' });
      if (!(await saveFile(f, 'Ironclad backup'))) return;
      S.settings.bkAt = today();
      saveSettings();
      closeSheet();
      render();
      toast('Backup saved');
    },
    saveDay: b => {
      const d = dayDraft;
      d.n = $('#dn').value.trim() || d.n;
      S.settings.days[b.dataset.day] = d;
      dayDraft = null;
      saveSettings();
      closeSheet();
      render();
    },
    delDay: b => {
      const k = b.dataset.day,
        st = S.settings;
      delete st.days[k];
      st.week = st.week.map(x => (x === k ? 'rest' : x));
      saveSettings();
      closeSheet();
      render();
    },
    delCustom: b => {
      S.settings.custom = S.settings.custom.filter(c => c.id !== b.dataset.id);
      saveSettings();
      buildEx();
      render();
    },
    copyBk: async () => {
      const t = backupText();
      try {
        await navigator.clipboard.writeText(t);
        S.settings.bkAt = today();
        saveSettings();
        closeSheet();
        render();
        toast('Backup copied. Paste it into a note to keep it.');
      } catch (e) {
        sheet(
          shd('Backup') +
            `<p class="sm mute">Copy all of this text and keep it somewhere safe.</p><textarea readonly style="min-height:240px">${esc(t)}</textarea>`
        );
      }
    },
    trend: b => {
      const k = b.dataset.k,
        box = b.nextElementSibling,
        open = box.hidden;
      box.hidden = !open;
      if (open) openT.add(k);
      else openT.delete(k);
      b.textContent = (open ? 'Hide ' : 'Show ') + b.dataset.l;
      b.setAttribute('aria-expanded', open);
      if (open) drawCharts();
    },
    shareSetup: async () => {
      const code = await packSetup();
      sheet(
        shd('Share my setup') +
          `<p class="sm">Your split mode, schedule, split days, default lifts and ${S.settings.custom.length} of your own exercise${S.settings.custom.length === 1 ? '' : 's'}. No workouts or history.</p><textarea id="scode" readonly style="min-height:120px;font-size:13px;word-break:break-all">${esc(code)}</textarea><div class="grid2" style="margin-top:8px">${navigator.share ? '<button class="btn pri" data-act="sendSetup">Share</button>' : ''}<button class="btn" data-act="copySetup">Copy code</button></div>`
      );
    },
    sendSetup: async () => {
      const code = $('#scode').value;
      try {
        await navigator.share({
          text:
            'My Ironclad setup. In Ironclad, go to Setup, then Share my setup, tap Use a code and paste this message:\n\n' +
            code
        });
      } catch (e) {}
    },
    copySetup: async () => {
      const el = $('#scode');
      try {
        await navigator.clipboard.writeText(el.value);
        toast('Setup code copied');
      } catch (e) {
        el.select();
        toast('Select all and copy the code');
      }
    },
    useSetup: () =>
      sheet(
        shd('Use a setup code') +
          `<p class="sm">Paste a setup code (or the whole message it came in). It replaces your split mode, schedule, split days and default lifts. Their own exercises are added to yours. Your workouts and history stay as they are, and you can undo right after.</p><textarea id="scin" placeholder="Paste the code here" style="min-height:120px"></textarea><button class="btn pri full" data-act="doSetup" style="margin-top:10px">Use this setup</button>`
      ),
    doSetup: async () => {
      let o;
      try {
        o = await unpackSetup($('#scin').value);
      } catch (e) {
        toast(
          e && e.message === 'old phone'
            ? 'This phone can’t open that code. Update iOS and try again.'
            : 'That doesn’t look like an Ironclad setup code'
        );
        return;
      }
      try {
        applySetup(o);
      } catch (e) {
        toast('That setup code has no split days in it');
      }
    },
    restoreBk: () =>
      sheet(
        shd('Restore from backup') +
          `<p class="sm">Choose a backup file, or paste backup text. Workouts, cardio and body weight are added to what is here. Setup is replaced.</p><input type="file" id="bkf" accept=".json,application/json,text/plain" style="margin-bottom:8px"><textarea id="bk" placeholder="…or paste backup text here"></textarea><button class="btn pri full" data-act="doRestore" style="margin-top:10px">Restore</button>`
      ),
    doRestore: async () => {
      try {
        const f = $('#bkf').files[0],
          j = JSON.parse(f ? await f.text() : $('#bk').value);
        if (!isObj(j) || !j.ironclad) throw 0;
        delete j.active;
        cleanData(j); /* check everything before changing anything */
        const bk = [S.settings.bkLast, S.settings.bkAt];
        S.settings = fillSettings(j.settings);
        S.settings.bkLast = bk[0] > S.settings.bkLast ? bk[0] : S.settings.bkLast;
        S.settings.bkAt = bk[1] > S.settings.bkAt ? bk[1] : S.settings.bkAt;
        saveSettings();
        const have = new Set(S.workouts.map(w => w.id));
        for (const w of j.workouts)
          if (!have.has(w.id)) {
            S.workouts.push(w);
            saveW(w);
          }
        const hc = new Set(S.cardio.map(c => c.id));
        for (const c of j.cardio)
          if (!hc.has(c.id)) {
            S.cardio.push(c);
            saveC(c);
          }
        const hb = new Set(S.bw.list.map(x => x.d));
        for (const x of j.bw.list) if (!hb.has(x.d)) S.bw.list.push(x);
        saveBw();
        buildEx();
        applySkin();
        closeSheet();
        render();
        toast('Backup restored');
      } catch (e) {
        toast('That doesn’t look like an Ironclad backup');
      }
    }
  };
  /* a failed tap shows a note instead of silently doing nothing; the log itself is untouched */
  function oops(err) {
    console.error(err);
    toast('Something went wrong there. Try again, or reload the app.');
  }
  document.addEventListener('click', e => {
    if (e.target.closest('#hap')) return; /* haptic helper, not a real tap */
    if (kf && !e.target.closest('#kp') && !e.target.closest('.kpi')) kpClose();
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const f = ACT[b.dataset.act];
    if (f) {
      if (b.dataset.act !== 'closeBg') e.preventDefault();
      try {
        const r = f(b, e);
        if (r && r.catch) r.catch(oops);
      } catch (err) {
        oops(err);
      }
    }
  });
  document.addEventListener('input', e => {
    const t = e.target,
      k = t.dataset.in;
    if (!k) return;
    if (k === 'w' || k === 'r') {
      const s = getSet(t),
        v = parseFloat(t.value);
      if (k === 'w') s.w = isNaN(v) ? null : fromU(v);
      else s.r = isNaN(v) ? null : Math.round(v);
      saveActive();
    } else if (k === 'slotx') {
      if (dayDraft) dayDraft.x[+t.dataset.i] = t.value;
    } else if (k === 'tg') {
      const v = parseInt(t.value);
      if (!isNaN(v)) {
        S.settings.targets[t.dataset.k][+t.dataset.x] = v;
        saveSettings();
      }
    }
  });
  document.addEventListener('change', e => {
    const t = e.target,
      k = t.dataset.in;
    if (k === 'slotx' && dayDraft) dayDraft.x[+t.dataset.i] = t.value;
    if (k === 'wk') {
      S.settings.week[+t.dataset.i] = t.value;
      saveSettings();
      render();
    } else if (k === 'tmus') {
      trendMus = t.value;
      render();
    } else if (k === 'restSec') {
      S.settings.rest.sec = +t.value;
      saveSettings();
    } else if (k === 'adate' && t.value) {
      S.active.date = t.value;
      saveActive();
      render();
    }
  });
  window.addEventListener('hashchange', () => {
    const t = location.hash.slice(1);
    if (t !== tab && TABS.includes(t)) {
      tab = t;
      render();
    }
  });
  /* ---------- sync across devices (2.0) ----------
     Optional. Sign in with an emailed code (Supabase Auth); the whole log (not a workout in progress) is kept as one
     row per person in the ironclad_data table, readable only by that person. Every device merges record by record:
     the newer _t wins, and deletions leave a dated marker in S.del ('w:'+id, 'c:'+id, 'b:'+date) so they spread too.
     Sign-in tokens live under their own key so they never end up in a backup. */
  const SB = { url: 'SUPABASE_URL', key: 'SUPABASE_KEY' };
  const SYK = LS + '.sync';
  const syOn = () => /^https:\/\//.test(SB.url) && SB.key.length > 20;
  let sy = (() => {
    try {
      const j = JSON.parse(localStorage.getItem(SYK) || 'null');
      return isObj(j) ? j : {};
    } catch (e) {
      return {};
    }
  })();
  let syBusy = null,
    syT = null,
    syAgain = false,
    syMsg = '',
    syStep = sy.pend ? 'code' : '';
  const sySave = () => {
    try {
      localStorage.setItem(SYK, JSON.stringify(sy));
    } catch (e) {}
  };
  const signedIn = () => syOn() && !!sy.rt;
  async function sbCall(path, body, opt = {}) {
    const h = { apikey: SB.key, 'Content-Type': 'application/json' };
    if (opt.tok) h.Authorization = 'Bearer ' + opt.tok;
    if (opt.prefer) h.Prefer = opt.prefer;
    const r = await fetch(SB.url.replace(/\/+$/, '') + path, {
      method: opt.method || (body ? 'POST' : 'GET'),
      headers: h,
      body: body ? JSON.stringify(body) : undefined
    });
    const t = await r.text();
    let j = null;
    try {
      j = t ? JSON.parse(t) : null;
    } catch (e) {}
    if (!r.ok) {
      const err = new Error((j && (j.msg || j.message || j.error_description || j.error)) || 'HTTP ' + r.status);
      err.status = r.status;
      throw err;
    }
    return j;
  }
  const keepTokens = j => {
    sy.at = j.access_token;
    sy.rt = j.refresh_token;
    sy.exp = Date.now() + (+j.expires_in || 3600) * 1000;
    if (j.user?.id) sy.uid = j.user.id;
    if (j.user?.email) sy.email = j.user.email;
    sySave();
  };
  async function syToken() {
    if (sy.at && sy.exp - Date.now() > 60e3) return sy.at;
    try {
      keepTokens(await sbCall('/auth/v1/token?grant_type=refresh_token', { refresh_token: sy.rt }));
    } catch (e) {
      /* a rejected refresh token means the sign-in ended; a network error just means try later */
      if (e.status >= 400 && e.status < 500) {
        sy = { email: sy.email, last: sy.last, out: 1 };
        sySave();
      }
      throw e;
    }
    return sy.at;
  }
  const tOf = x => (isObj(x) && +x._t) || 0;
  /* merges cloud data r into S; returns true if anything on this phone changed */
  function syMerge(r, first) {
    let ch = false;
    const del = isObj(S.del) ? S.del : (S.del = {});
    for (const [k, t] of Object.entries(isObj(r.del) ? r.del : {}))
      if (+t > (+del[k] || 0)) {
        del[k] = +t;
        ch = true;
      }
    /* first sync on a device: the copy that already has workouts keeps its setup; after that, the newer edit wins */
    const rw = arr(r.workouts).length,
      lw = S.workouts.length,
      takeSet = first && (rw || lw) ? rw > 0 : tOf(r.settings) > tOf(S.settings);
    if (isObj(r.settings) && takeSet) {
      const keep = [S.settings.bkLast, S.settings.bkAt];
      S.settings = fillSettings(clone(r.settings));
      if (keep[0] > S.settings.bkLast) S.settings.bkLast = keep[0];
      if (keep[1] > S.settings.bkAt) S.settings.bkAt = keep[1];
      ch = true;
    }
    const list = (mine, theirs, key, pre) => {
      const m = new Map(mine.map(x => [key(x), x]));
      for (const x of theirs) {
        const o = m.get(key(x));
        if (!o || tOf(x) > tOf(o)) {
          m.set(key(x), clone(x));
          ch = true;
        }
      }
      const out = [];
      for (const [k, x] of m) {
        if ((+del[pre + k] || 0) >= tOf(x)) {
          if (mine.includes(x)) ch = true;
          continue;
        }
        out.push(x);
      }
      return out;
    };
    S.workouts = list(S.workouts, arr(r.workouts), w => w.id, 'w:');
    S.cardio = list(S.cardio, arr(r.cardio), c => c.id, 'c:');
    S.bw.list = list(S.bw.list, arr(r.bw?.list), x => x.d, 'b:');
    return ch;
  }
  /* a short summary of what a copy holds, to skip uploading when the cloud already matches */
  const sySig = d =>
    JSON.stringify([
      tOf(d.settings),
      ...[arr(d.workouts), arr(d.cardio), arr(d.bw?.list)].map(l => l.map(x => (x.id ?? x.d) + ':' + tOf(x)).sort()),
      Object.entries(isObj(d.del) ? d.del : {}).sort()
    ]);
  /* settings changed by any path count as edited, even if that path didn't stamp them */
  const setSig = () => JSON.stringify({ ...S.settings, _t: 0 });
  const syPayload = () => ({
    v: 1,
    settings: S.settings,
    workouts: S.workouts,
    cardio: S.cardio,
    bw: S.bw,
    del: S.del
  });
  async function syncNow(manual) {
    if (!signedIn()) return;
    if (syBusy) {
      syAgain = true;
      return syBusy;
    }
    clearTimeout(syT);
    syBusy = (async () => {
      try {
        if (sy.sh && setSig() !== sy.sh && tOf(S.settings) <= (sy.last || 0)) S.settings._t = Date.now();
        const tok = await syToken();
        const rows = await sbCall('/rest/v1/ironclad_data?select=data', null, { tok });
        if (!Array.isArray(rows)) throw new Error('offline'); /* never treat a bad answer as an empty cloud */
        let r = rows?.[0]?.data;
        if (isObj(r)) {
          r = clone(r);
          r.active = null;
          cleanData(r);
        }
        const first = !sy.last;
        const ch = isObj(r) ? syMerge(r, first) : false;
        const out = syPayload();
        if (!isObj(r) || sySig(out) !== sySig(r))
          await sbCall(
            '/rest/v1/ironclad_data?on_conflict=user_id',
            { user_id: sy.uid, data: out, updated_at: new Date().toISOString() },
            { tok, prefer: 'resolution=merge-duplicates,return=minimal' }
          );
        sy.last = Date.now();
        sy.sh = setSig();
        delete sy.err;
        sySave();
        if (ch) {
          flushSave();
          buildEx();
          applySkin();
          if (!kf) render();
        } else if (tab === 'setup' && !kf) render();
        if (manual) toast('Synced');
      } catch (e) {
        sy.err = e.status ? e.message : 'offline';
        sySave();
        if (manual) toast(sy.out ? 'Sign in again to sync' : 'Couldn’t sync right now. It will try again.');
        if (tab === 'setup' && !kf) render();
      } finally {
        syBusy = null;
        if (syAgain) {
          syAgain = false;
          syncSoon(1000);
        }
      }
    })();
    return syBusy;
  }
  /* called after every save: waits for a quiet moment so a run of quick taps becomes one upload */
  function syncSoon(ms = 4000) {
    if (!signedIn()) return;
    clearTimeout(syT);
    syT = setTimeout(syncNow, ms);
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && signedIn() && Date.now() - (sy.last || 0) > 20e3) syncNow();
  });
  window.addEventListener('online', () => syncNow());
  function vSync() {
    if (!syOn()) return '';
    let b;
    if (signedIn())
      b = `<div class="row"><div class="grow"><b>On</b><div class="sm mute">Signed in as ${esc(sy.email || '')}. ${
        sy.err
          ? 'Last try failed' + (sy.err === 'offline' ? ' (no connection)' : '') + '. It will try again.'
          : sy.last
            ? 'Last synced ' +
              new Date(sy.last).toLocaleString([], {
                month: 'short',
                day: 'numeric',
                hour: 'numeric',
                minute: '2-digit'
              }) +
              '.'
            : 'Not synced yet.'
      }</div></div></div><div class="row" style="margin-top:10px"><button class="btn sm pri" data-act="syNow">Sync now</button><button class="btn sm" data-act="syOut">Sign out</button></div>`;
    else if (syStep === 'code')
      b = `<p class="sm">We emailed a code to <b>${esc(sy.pend)}</b>. Enter it here.</p><input id="syc" inputmode="numeric" autocomplete="one-time-code" placeholder="Code" maxlength="10"><div class="row" style="margin-top:10px"><button class="btn sm pri" data-act="syVerify">Sign in</button><button class="btn sm" data-act="sySend" data-again="1">Send a new code</button><button class="btn sm ghost" data-act="syBack">Use another email</button></div>`;
    else
      b = `<p class="sm">${sy.out ? 'Your sign-in ended. Sign in again to keep syncing. ' : ''}Sign in with your email to keep your log the same on all your devices. Your log stays on this phone too, and a workout in progress stays on the phone you started it on.</p><input id="sye" type="email" autocomplete="email" placeholder="you@example.com" value="${esc(sy.email || '')}"><div><button class="btn sm pri" data-act="sySend" style="margin-top:10px">Email me a code</button></div>`;
    return `<h2>Sync across devices</h2><div class="card">${b}${syMsg ? `<p class="sm red" style="margin:8px 0 0">${esc(syMsg)}</p>` : ''}</div>`;
  }
  Object.assign(ACT, {
    sySend: async b => {
      const email = b.dataset.again ? sy.pend : ($('#sye')?.value || '').trim().toLowerCase();
      if (!/^\S+@\S+\.\S+$/.test(email || '')) return toast('Enter your email');
      syMsg = '';
      try {
        await sbCall('/auth/v1/otp', { email, create_user: true });
        sy.pend = email;
        sySave();
        syStep = 'code';
        toast('Code sent. Check your email.');
      } catch (e) {
        syMsg =
          e.status === 429
            ? 'Too many codes asked for. Wait a few minutes and try again.'
            : e.status
              ? 'Couldn’t send the code: ' + e.message
              : 'No connection. Try again when you’re online.';
      }
      render();
    },
    syVerify: async () => {
      const token = ($('#syc')?.value || '').replace(/\s/g, '');
      if (!token) return toast('Enter the code from the email');
      syMsg = '';
      try {
        const j = await sbCall('/auth/v1/verify', { type: 'email', email: sy.pend, token });
        sy = { last: 0 };
        keepTokens(j);
        syStep = '';
        render();
        await syncNow();
        toast(sy.err ? 'Signed in. Sync will finish when you’re online.' : 'Signed in. Your log is synced.');
      } catch (e) {
        syMsg = e.status
          ? 'That code didn’t work. Check it, or send a new one.'
          : 'No connection. Try again when you’re online.';
      }
      render();
    },
    syBack: () => {
      syStep = '';
      delete sy.pend;
      sySave();
      syMsg = '';
      render();
    },
    syNow: () => syncNow(true),
    syOut: () => {
      sy = { email: sy.email };
      sySave();
      render();
      toast('Signed out. Your log stays on this phone.');
    }
  });
  function applySkin() {
    const t = S.settings.theme,
      v =
        t === 'auto' ? (matchMedia('(prefers-color-scheme: light)').matches ? 'chalk' : '') : t === 'graphite' ? '' : t;
    if (v) document.documentElement.dataset.skin = v;
    else delete document.documentElement.dataset.skin;
    const m = document.querySelector('meta[name=theme-color]');
    if (m) m.content = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
  }
  matchMedia('(prefers-color-scheme: light)').addEventListener?.('change', applySkin);
  $('#top .ver').textContent = 'v' + VER;
  applySkin();
  render();
  bkCheck();
  syncNow();
  if (loadProblem)
    toast('Part of your saved log couldn’t be read. If anything is missing, restore your latest backup in Setup.');
  try {
    navigator.storage?.persist?.();
  } catch (e) {}
  if ('serviceWorker' in navigator && location.protocol === 'https:')
    navigator.serviceWorker.register('sw.js').catch(() => {});
}
