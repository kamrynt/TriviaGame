// Trivia Night: a web port of the SwiftUI Trivia app (TriviaManager.swift).
// Questions come from the Open Trivia Database; if it can't be reached,
// the built-in deck in questions.js is used instead.
(function () {
  'use strict';

  var API = 'https://opentdb.com/api.php';
  var CATEGORIES = [
    [9, 'General Knowledge'], [10, 'Books'], [11, 'Film'], [12, 'Music'],
    [13, 'Musicals & Theatre'], [14, 'Television'], [15, 'Video Games'],
    [16, 'Board Games'], [17, 'Science & Nature'], [18, 'Computers'],
    [19, 'Mathematics'], [20, 'Mythology'], [21, 'Sports'], [22, 'Geography'],
    [23, 'History'], [24, 'Politics'], [25, 'Art'], [26, 'Celebrities'],
    [27, 'Animals'], [28, 'Vehicles'], [29, 'Comics'], [30, 'Gadgets'],
    [31, 'Anime & Manga'], [32, 'Cartoons & Animations']
  ];
  // Built-in deck category names, by OpenTDB id.
  var DECK_NAMES = { 9: 'General Knowledge', 15: 'Entertainment: Video Games', 17: 'Science & Nature', 18: 'Science: Computers', 19: 'Science: Mathematics', 22: 'Geography', 23: 'History' };
  var CHEERS = ['Nailed it!', 'Big brain!', 'Yes!', 'Correct!', 'Too easy.'];
  var OOPS = ['Not quite.', 'So close.', 'Next one\u2019s yours.', 'Oof.'];

  var $ = function (id) { return document.getElementById(id); };
  var screens = { start: $('screen-start'), play: $('screen-play'), end: $('screen-end') };
  var form = $('options');

  var state = {
    opts: null, trivia: [], index: 0, score: 0, picked: null,
    history: [], timer: null, left: 0, lastFetch: 0, source: 'live'
  };

  // ---------- setup ----------
  var sel = $('category');
  sel.appendChild(new Option('Any category', ''));
  CATEGORIES.forEach(function (c) { sel.appendChild(new Option(c[1], String(c[0]))); });

  function show(name) {
    Object.keys(screens).forEach(function (k) { screens[k].hidden = k !== name; });
    window.scrollTo(0, 0);
  }

  function readOpts() {
    var fd = new FormData(form);
    return {
      amount: +fd.get('amount'), category: fd.get('category') || '',
      difficulty: fd.get('difficulty') || '', type: fd.get('type') || '',
      timer: +fd.get('timer')
    };
  }

  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  // ---------- fetching ----------
  function url(o) {
    var p = ['amount=' + o.amount, 'encode=url3986'];
    if (o.category) p.push('category=' + o.category);
    if (o.difficulty) p.push('difficulty=' + o.difficulty);
    if (o.type) p.push('type=' + o.type);
    return API + '?' + p.join('&');
  }

  function decode(r) {
    var d = function (s) { try { return decodeURIComponent(s); } catch (e) { return s; } };
    return {
      category: d(r.category), type: d(r.type), difficulty: d(r.difficulty),
      question: d(r.question), correct_answer: d(r.correct_answer),
      incorrect_answers: r.incorrect_answers.map(d)
    };
  }

  // OpenTDB allows one request every 5 seconds per IP.
  async function fetchLive(o) {
    var gap = Date.now() - state.lastFetch;
    if (gap < 5200) await wait(5200 - gap);
    for (var attempt = 0; attempt < 2; attempt++) {
      state.lastFetch = Date.now();
      var ctrl = new AbortController();
      var to = setTimeout(function () { ctrl.abort(); }, 8000);
      var res;
      try { res = await fetch(url(o), { signal: ctrl.signal }); } finally { clearTimeout(to); }
      if (res.status === 429) { await wait(5200); continue; }
      if (!res.ok) throw new Error('HTTP ' + res.status);
      var data = await res.json();
      if (data.response_code === 0 && data.results && data.results.length) return data.results.map(decode);
      if (data.response_code === 5) { await wait(5200); continue; }
      if (data.response_code === 1) throw new Error('not-enough');
      throw new Error('code ' + data.response_code);
    }
    throw new Error('rate-limited');
  }

  function fromDeck(o) {
    var deck = window.BUILTIN_DECK || [];
    var fits = function (q, strict) {
      if (o.type && q.type !== o.type) return false;
      if (strict && o.difficulty && q.difficulty !== o.difficulty) return false;
      if (strict && o.category && q.category !== DECK_NAMES[o.category]) return false;
      return true;
    };
    var pool = shuffle(deck.filter(function (q) { return fits(q, true); }));
    if (pool.length < o.amount) {
      var extra = shuffle(deck.filter(function (q) { return pool.indexOf(q) < 0 && fits(q, false); }));
      pool = pool.concat(extra);
    }
    if (pool.length < o.amount) {
      pool = pool.concat(shuffle(deck.filter(function (q) { return pool.indexOf(q) < 0; })));
    }
    return pool.slice(0, o.amount);
  }

  async function load(o) {
    var status = $('start-status');
    try {
      status.textContent = 'Shuffling the deck\u2026';
      state.source = 'live';
      return await fetchLive(o);
    } catch (e) {
      if (e.message === 'not-enough') {
        // Too narrow a mix for the database: loosen the question type, then the difficulty.
        try {
          if (o.type) return await fetchLive(Object.assign({}, o, { type: '' }));
          if (o.difficulty) return await fetchLive(Object.assign({}, o, { difficulty: '' }));
        } catch (e2) { /* fall through to the built-in deck */ }
      }
      state.source = 'deck';
      return fromDeck(o);
    }
  }

  // ---------- game flow (mirrors TriviaManager) ----------
  async function start(o) {
    state.opts = o;
    var btn = $('start'), again = $('again');
    btn.disabled = true; again.disabled = true; again.textContent = 'Shuffling\u2026';
    var qs = await load(o);
    btn.disabled = false; again.disabled = false; again.textContent = 'Play again';
    $('start-status').textContent = '';
    state.trivia = qs.map(function (q) {
      var answers = q.type === 'boolean'
        ? [{ text: 'True', ok: q.correct_answer === 'True' }, { text: 'False', ok: q.correct_answer === 'False' }]
        : shuffle([{ text: q.correct_answer, ok: true }].concat(q.incorrect_answers.map(function (t) { return { text: t, ok: false }; })));
      return { q: q, answers: answers };
    });
    state.index = 0; state.score = 0; state.history = [];
    show('play');
    setQuestion();
  }

  function setQuestion() {
    var item = state.trivia[state.index], n = state.trivia.length;
    state.picked = null;
    $('count').textContent = (state.index + 1) + ' of ' + n;
    $('score-live').textContent = state.score + (state.score === 1 ? ' pt' : ' pts');
    $('progress').style.width = ((state.index + 1) / n * 100) + '%';
    $('meta').textContent = item.q.category.replace(/^(Entertainment|Science): /, '') + ' \u00B7 ' + item.q.difficulty + (state.source === 'deck' ? ' \u00B7 built-in deck' : '');
    $('question').textContent = item.q.question;
    $('feedback').textContent = '';
    var box = $('answers');
    box.textContent = '';
    item.answers.forEach(function (a, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'answer';
      b.innerHTML = '<span class="key"></span><span class="txt"></span><svg class="mark" viewBox="0 0 24 24" aria-hidden="true"></svg>';
      b.querySelector('.key').textContent = String(i + 1);
      b.querySelector('.txt').textContent = a.text;
      b.addEventListener('click', function () { selectAnswer(i); });
      box.appendChild(b);
    });
    var next = $('next');
    next.disabled = true;
    next.textContent = state.index + 1 < n ? 'Next' : 'See my score';
    startClock();
    var first = box.querySelector('button');
    if (first && document.activeElement && document.activeElement !== document.body) first.focus({ preventScroll: true });
  }

  var TICK = '<path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
  var CROSS = '<path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>';

  function selectAnswer(i) {
    if (state.picked !== null) return;
    stopClock();
    var item = state.trivia[state.index];
    state.picked = i;
    var ok = i >= 0 && item.answers[i].ok;
    if (ok) state.score += 1;
    var correct = item.answers.filter(function (a) { return a.ok; })[0].text;
    state.history.push({ q: item.q.question, ok: ok, correct: correct, yours: i >= 0 ? item.answers[i].text : null });
    var btns = $('answers').querySelectorAll('.answer');
    btns.forEach(function (b, j) {
      b.disabled = true;
      var a = item.answers[j];
      if (a.ok) { b.classList.add('right'); b.querySelector('.mark').innerHTML = TICK; }
      else if (j === i) { b.classList.add('wrong'); b.querySelector('.mark').innerHTML = CROSS; }
      else b.classList.add('dim');
    });
    var pick = function (l) { return l[Math.floor(Math.random() * l.length)]; };
    $('feedback').textContent = i < 0 ? 'Time\u2019s up! It was ' + correct + '.' : ok ? pick(CHEERS) : pick(OOPS) + ' It was ' + correct + '.';
    $('score-live').textContent = state.score + (state.score === 1 ? ' pt' : ' pts');
    var next = $('next');
    next.disabled = false;
    next.focus({ preventScroll: true });
  }

  function goToNextQuestion() {
    if (state.picked === null) return;
    if (state.index + 1 < state.trivia.length) { state.index += 1; setQuestion(); }
    else finish();
  }

  // ---------- clock (the README's "timer that puts pressure on the user") ----------
  function startClock(resumeAt) {
    stopClock();
    var clock = $('clock'), total = state.opts.timer;
    clock.hidden = !total;
    if (!total) return;
    state.left = resumeAt || total;
    var fill = $('clock-fill');
    var paint = function () {
      $('clock-num').textContent = state.left;
      fill.style.strokeDashoffset = String(119.4 * (1 - state.left / total));
      clock.classList.toggle('low', state.left <= 5);
    };
    paint();
    state.timer = setInterval(function () {
      state.left -= 1;
      paint();
      if (state.left <= 0) { stopClock(); selectAnswer(-1); }
    }, 1000);
  }
  function stopClock() { if (state.timer) { clearInterval(state.timer); state.timer = null; } }

  // ---------- results ----------
  function finish() {
    stopClock();
    var n = state.trivia.length, s = state.score, pct = s / n;
    $('end-grade').textContent = pct === 1 ? 'S' : pct >= .8 ? 'A' : pct >= .6 ? 'B' : pct >= .4 ? 'C' : 'D';
    $('end-title').textContent = pct === 1 ? 'Flawless!' : pct >= .8 ? 'Trivia champ!' : pct >= .5 ? 'Nice work!' : 'Good warm-up!';
    $('end-line').textContent = 'You scored ' + s + ' out of ' + n + '.' + (state.source === 'deck' ? ' (Built-in deck: the live question database was out of reach.)' : '');
    var list = $('recap');
    list.textContent = '';
    state.history.forEach(function (h) {
      var li = document.createElement('li');
      li.className = h.ok ? 'ok' : 'miss';
      var dot = document.createElement('span'); dot.className = 'dot'; dot.setAttribute('aria-label', h.ok ? 'correct' : 'missed'); dot.textContent = h.ok ? '\u2713' : '\u2715';
      var q = document.createElement('span'); q.className = 'q'; q.textContent = h.q;
      var a = document.createElement('span'); a.className = 'a';
      var b = document.createElement('b'); b.textContent = h.correct;
      a.appendChild(b);
      if (!h.ok) {
        a.appendChild(document.createTextNode(' \u00B7 you said '));
        if (h.yours) { var x = document.createElement('s'); x.textContent = h.yours; a.appendChild(x); }
        else a.appendChild(document.createTextNode('nothing (time ran out)'));
      }
      li.appendChild(dot); li.appendChild(q); li.appendChild(a);
      list.appendChild(li);
    });
    show('end');
    $('again').focus({ preventScroll: true });
  }

  // ---------- events ----------
  form.addEventListener('submit', function (e) { e.preventDefault(); start(readOpts()); });
  $('next').addEventListener('click', goToNextQuestion);
  $('again').addEventListener('click', function () { start(state.opts); });
  $('change').addEventListener('click', function () { show('start'); });

  document.addEventListener('keydown', function (e) {
    if (screens.play.hidden || e.altKey || e.ctrlKey || e.metaKey) return;
    var k = parseInt(e.key, 10);
    if (k >= 1 && k <= 4 && state.picked === null) {
      var item = state.trivia[state.index];
      if (item && k <= item.answers.length) { e.preventDefault(); selectAnswer(k - 1); }
    } else if (e.key === 'Enter' && state.picked !== null && document.activeElement !== $('next')) {
      e.preventDefault(); goToNextQuestion();
    }
  });
  document.addEventListener('visibilitychange', function () {
    // Pause the clock when the tab is hidden, resume when it comes back.
    if (screens.play.hidden || state.picked !== null || !state.opts || !state.opts.timer) return;
    if (document.hidden) stopClock();
    else if (!state.timer) {
      startClock(state.left);
    }
  });
})();
