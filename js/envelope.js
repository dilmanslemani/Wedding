/* Opening invitation: click the envelope -> seal breaks -> flap opens -> card rises -> enter site. */
(() => {
  const W = window.WEDDING, $ = (s, r = document) => r.querySelector(s);
  const root = document.documentElement, ov = $('#env'), site = $('#site'), btn = $('#envbtn'), stage = $('.stage');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CLS = ['opening', 'flap-open', 'card-up', 'card-focus', 'ready', 'leaving'];
  let busy = false, soundOn = false, ac, timers = [];

  if ((W.intro && W.intro.enabled === false) || new URLSearchParams(location.search).get('intro') === '0') {
    root.classList.remove('env-on'); ov.hidden = true; return;
  }
  /* particles */
  const gps = $('.gps'), n = reduced ? 0 : (W.intro?.particles ?? 26);
  for (let i = 0; i < n; i++) { const p = document.createElement('i'), s = 3 + Math.random() * 6;
    p.className = 'gp'; p.style.cssText = `left:${Math.random() * 100}%;width:${s}px;height:${s}px;--x:${(Math.random() - .5) * 90}px;--d:${7 + Math.random() * 7}s;--dl:${-Math.random() * 8}s`; gps.append(p); }

  /* sound: synthesized with WebAudio, off by default */
  function sfx(kind) {
    if (!soundOn) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
      const now = ac.currentTime;
      if (kind === 'paper') { const b = ac.createBuffer(1, ac.sampleRate * .7, ac.sampleRate), d = b.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
        const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
        s.buffer = b; f.type = 'bandpass'; f.frequency.value = 2600; g.gain.value = .12; s.connect(f).connect(g).connect(ac.destination); s.start(now); }
      else [880, 1319, 1760].forEach((fr, i) => { const o = ac.createOscillator(), g = ac.createGain(), t0 = now + i * .12;
        o.frequency.value = fr; g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(.06, t0 + .03); g.gain.exponentialRampToValueAtTime(.0001, t0 + 1.4);
        o.connect(g).connect(ac.destination); o.start(t0); o.stop(t0 + 1.5); });
    } catch (e) {}
  }
  $('#snd').addEventListener('click', e => { soundOn = !soundOn; e.currentTarget.setAttribute('aria-pressed', soundOn); if (soundOn) sfx('chime'); });

  const at = (ms, fn) => timers.push(setTimeout(fn, reduced ? 0 : ms));
  function open() {
    if (busy) return; busy = true;               // ignore repeated clicks while animating
    ov.classList.add('opening'); sfx('paper');
    at(450, () => ov.classList.add('flap-open'));
    at(1500, () => { ov.classList.add('card-up'); sfx('paper'); });
    at(2900, () => { ov.classList.add('card-focus'); sfx('chime'); });
    at(4300, () => { ov.classList.add('ready'); busy = false; $('#enter').focus(); });
  }
  function enter() {
    if (busy) return; busy = true;
    ov.classList.add('leaving'); root.classList.remove('env-on');
    site.classList.add('site-in'); scrollTo(0, 0);
    setTimeout(() => { ov.hidden = true; busy = false; const h = $('#home h1'); h.tabIndex = -1; h.focus({ preventScroll: true }); }, reduced ? 0 : 900);
  }
  function replay() {
    timers.forEach(clearTimeout); timers = [];
    CLS.forEach(c => ov.classList.remove(c)); site.classList.remove('site-in');
    root.classList.add('env-on'); ov.hidden = false; busy = false; scrollTo(0, 0); btn.focus();
  }
  btn.addEventListener('click', open);
  stage.addEventListener('click', open);
  $('#enter').addEventListener('click', enter);
  $('#replay').addEventListener('click', replay);
  btn.focus({ preventScroll: true });
})();
