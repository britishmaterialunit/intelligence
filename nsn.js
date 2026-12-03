/* ============================================================
   EARLY ACCESS — THE NUMBER
   Early Access is locked, and the key is a stock number: thirteen digits
   in the NATO Stock Number's own shape, 4-2-3-4. There is no box and no
   Enter button. Pressing the footer's Early Access types the mask out
   beside the padlock, as far from the lock as the lock is from the word,
   and the reader types into it. Each digit lands in ink over a grey star.
   Backspace takes them back off. Enter checks the number; a phone's number
   pad usually has no Enter key, so on a touch screen the thirteenth digit
   checks it.

   On the home page the header row's Early Access box opens the same mask
   on one press. It types in where the padlock stood, and the word
   stays greyed behind it.

   A right number opens /earlyaccess. On the home page it runs the
   Repository departure first (window.bmuEarlyGo, set by index.html); on
   any other page it goes straight there. A wrong one shakes and clears.

   Only a SHA-256 of the number is kept here. Change it with
     printf '<13 digits>' | shasum -a 256
   and paste the result into HASH.

   One file because the footer is on seven pages. It writes its own CSS.
   ============================================================ */
(function(){
  'use strict';
  var HASH  = 'ee2633cabfdef2e9ad8765fe174aca9480cf6bd1259b22acc1fd20d6041bc8f8';
  var SHAPE = [4, 2, 3, 4];
  var LEN   = 13;
  var KEY   = 'bmu.ea';   // sessionStorage: this tab has entered the number

  var css = [
    '.nsn{ position:relative; display:inline-flex; align-items:center; white-space:nowrap;',
    '  font-variant-numeric:tabular-nums; color:#d2d2d2; line-height:1; cursor:text; }',
    /* Every slot is a 1em box with its content centred in it. The font's
       own asterisk sits up at cap height and its hyphen down at x-height,
       so neither is used: the star is drawn, centred on the box, and the
       hyphen is a bar through the same centre, level with the star's
       middle stroke. Digits centre on the same line. */
    '.nsn-c{ display:inline-flex; align-items:center; justify-content:center; width:.64em; height:1em;',
    '  transition:color .18s cubic-bezier(.4,0,.2,1); }',
    '.nsn-c.hy{ width:.55em; }',
    '.nsn-star{ display:block; width:.56em; height:.56em; overflow:visible; }',
    '.nsn-star path{ fill:none; stroke:currentColor; stroke-width:2.3; stroke-linecap:round; }',
    '.nsn-bar{ display:block; width:.36em; height:.07em; min-height:1px; border-radius:1px; background:currentColor; }',
    '.nsn-c.on{ color:var(--ink, #111); }',
    /* the next slot to fill breathes, so it is plain whose turn it is */
    '.nsn.live .nsn-c.next{ animation:nsnBlink 1.05s steps(1) infinite; }',
    '@keyframes nsnBlink{ 50%{ color:transparent; } }',
    '.nsn.bad{ animation:nsnShake .42s cubic-bezier(.36,.07,.19,.97); }',
    '.nsn.bad .nsn-c.on{ color:#b00020; }',
    '@keyframes nsnShake{ 20%,60%{ transform:translateX(-3px); } 40%,80%{ transform:translateX(3px); } }',
    '.nsn.ok .nsn-c{ color:var(--ink, #111); }',
    /* The field the keyboard types into. It sits over the mask, invisible,
       at 16px so Safari does not zoom the page when it takes the caret. */
    '.nsn-in{ position:absolute; inset:-6px 0; width:100%; height:auto; margin:0; padding:0; border:0;',
    '  opacity:0; background:transparent; color:transparent; caret-color:transparent;',
    '  font-size:16px; outline:none; -webkit-appearance:none; appearance:none; }',
    /* the header box: the word goes back a shade more and the mask stands
       where the padlock stood */
    /* `translate`, not transform: the shake animates transform, and the
       two must not overwrite one another */
    '#earlyBtn .nsn, .nsn-gate .nsn{ position:absolute; left:50%; top:50%; translate:-50% -50%; color:#a9a9a9; }',
    '#earlyBtn.nsn-open, .nsn-gate.nsn-open{ color:#ececec !important; cursor:text !important; }',
    '#earlyBtn .ea-lock, .nsn-gate .ea-lock{ transition:opacity .3s cubic-bezier(.4,0,.2,1); }',
    '#earlyBtn.nsn-open .ea-lock, .nsn-gate.nsn-open .ea-lock{ opacity:0; }',
    '@media (prefers-reduced-motion:reduce){ .nsn.bad{ animation:none; } .nsn.live .nsn-c.next{ animation:none; } }'
  ].join('\n');
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  var touch = window.matchMedia && matchMedia('(pointer: coarse)').matches;
  var calm  = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  async function sha(s){
    if (!(window.crypto && crypto.subtle)) return '';
    var buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
    return Array.prototype.map.call(new Uint8Array(buf), function(b){
      return ('0' + b.toString(16)).slice(-2);
    }).join('');
  }

  function go(){
    try { sessionStorage.setItem(KEY, '1'); } catch(_){}
    /* already on the page, behind its own lock: open it where it stands */
    if (/^\/earlyaccess/.test(location.pathname)){ location.reload(); return; }
    if (typeof window.bmuEarlyGo === 'function'){ window.bmuEarlyGo(); return; }
    window.location.href = '/earlyaccess';
  }

  /* One mask: built into `host`, typed out, then listening. */
  function Mask(host, fit){
    var el = document.createElement('span');
    el.className = 'nsn';
    el.setAttribute('aria-hidden', 'true');
    var cells = [];
    SHAPE.forEach(function(n, g){
      if (g){
        var h = document.createElement('span');
        h.className = 'nsn-c hy';
        h.dataset.ch = '-';
        el.appendChild(h);
        cells.push(h);
      }
      for (var i = 0; i < n; i++){
        var c = document.createElement('span');
        c.className = 'nsn-c d';
        c.dataset.ch = '*';
        el.appendChild(c);
        cells.push(c);
      }
    });
    var STAR = '<svg class="nsn-star" viewBox="-10 -10 20 20" aria-hidden="true"><path d="M-8 0H8M-4 -6.93L4 6.93M4 -6.93L-4 6.93"/></svg>';
    function put(c, ch){
      if (ch === '*') c.innerHTML = STAR;
      else if (ch === '-') c.innerHTML = '<span class="nsn-bar"></span>';
      else c.textContent = ch;
    }
    var digits = cells.filter(function(c){ return c.classList.contains('d'); });

    var input = document.createElement('input');
    input.className = 'nsn-in';
    input.type = 'text';
    input.setAttribute('inputmode', 'numeric');
    input.setAttribute('pattern', '[0-9]*');
    input.setAttribute('enterkeyhint', 'go');
    input.setAttribute('autocomplete', 'off');
    input.setAttribute('autocorrect', 'off');
    input.setAttribute('spellcheck', 'false');
    input.setAttribute('maxlength', String(LEN));
    input.setAttribute('aria-label', 'Early Access number, thirteen digits');

    host.appendChild(el);
    if (fit) fit(el);

    var typed = false, busy = false, run = 0;

    function paint(){
      var v = input.value;
      digits.forEach(function(c, i){
        var on = i < v.length;
        put(c, on ? v[i] : '*');
        c.classList.toggle('on', on);
        c.classList.toggle('next', i === v.length);
      });
    }

    /* the stars type themselves out, then the field is live */
    function typeOut(){
      var my = ++run;
      cells.forEach(function(c){ c.textContent = ''; });
      if (calm){ cells.forEach(function(c){ put(c, c.dataset.ch); }); done(); return; }
      var i = 0;
      (function step(){
        if (my !== run) return;
        if (i >= cells.length){ done(); return; }
        put(cells[i], cells[i].dataset.ch);
        i++;
        setTimeout(step, 34);
      })();
      function done(){ typed = true; paint(); }
    }
    function unType(after){
      var my = ++run, i = cells.length;
      typed = false;
      el.classList.remove('live');
      (function step(){
        if (my !== run) return;
        if (i <= 0){ if (after) after(); return; }
        i--;
        cells[i].textContent = '';
        setTimeout(step, 18);
      })();
    }

    async function check(){
      if (busy) return;
      var v = input.value;
      if (v.length < LEN){ shake(false); return; }
      busy = true;
      var h = await sha(v);
      if (h === HASH){
        el.classList.add('ok');
        el.classList.remove('live');
        input.blur();
        setTimeout(go, 260);
        return;
      }
      shake(true);
    }
    function shake(clear){
      el.classList.remove('bad');
      void el.offsetWidth;
      el.classList.add('bad');
      setTimeout(function(){
        el.classList.remove('bad');
        if (clear){ input.value = ''; paint(); }
        busy = false;
      }, 440);
    }

    input.addEventListener('input', function(){
      var clean = input.value.replace(/\D/g, '').slice(0, LEN);
      if (clean !== input.value) input.value = clean;
      if (typed) paint();
      if (touch && clean.length === LEN) check();
    });
    input.addEventListener('keydown', function(e){
      if (e.key === 'Enter'){ e.preventDefault(); check(); }
      else if (e.key === 'Escape'){ input.blur(); }
      e.stopPropagation();
    });
    input.addEventListener('focus', function(){ el.classList.add('live'); });
    input.addEventListener('blur', function(){
      el.classList.remove('live');
      if (!input.value && !busy) api.close();
    });
    /* The field sits inside the mask, over it, so a press anywhere on the
       stars is a press in the field. */
    el.appendChild(input);

    var api = {
      el: el,
      open: function(){
        /* focus inside the press itself: iOS only raises its keyboard for a
           focus that happens in the same gesture */
        try { input.focus({ preventScroll:true }); } catch(_){ input.focus(); }
        if (!typed) typeOut();
      },
      close: function(){
        unType(function(){
          if (el.parentNode) el.parentNode.removeChild(el);
          if (api.onclose) api.onclose();
        });
      },
      /* straight back to the padlock, no untyping: the reader has moved on */
      dismiss: function(){
        run++;
        busy = false;
        typed = false;
        if (document.activeElement === input) input.blur();
        if (el.parentNode) el.parentNode.removeChild(el);
        if (api.onclose) api.onclose();
      },
      reset: function(){
        run++;
        busy = false;
        if (el.parentNode) el.parentNode.removeChild(el);
        if (api.onclose) api.onclose();
      },
      onclose: null
    };
    return api;
  }

  var open = [];   // every mask on the page, for the cached-restore reset
  function track(m){
    open.push(m);
    return m;
  }

  /* ---------- the footer ---------- */
  document.querySelectorAll('.foot-locked').forEach(function(a){
    var m = null;
    a.setAttribute('aria-label', 'Early Access, enter the number');
    a.addEventListener('click', function(e){
      e.preventDefault();
      if (e.target && e.target.classList && e.target.classList.contains('nsn-in')) return;
      if (!m){
        m = track(Mask(a));
        m.onclose = function(){ m = null; };
      }
      m.open();
    });
  });

  /* ---------- a box that is a lock: one press ----------
     The home row's Early Access box, and the lock /earlyaccess shows a
     browser that arrives without the number. One press types the stars in
     where the padlock stood; the word stays greyed behind them. */
  function lockBox(btn, auto){
    var bm = null, y0 = 0;
    /* The box is 70px wide on a phone. The mask is set to whatever size
       fits inside it with a little room either side, and never larger than
       the box's own type. */
    function fitBox(el){
      var w = btn.clientWidth - 12;
      var base = parseFloat(getComputedStyle(btn).fontSize) || 13;
      el.style.fontSize = base + 'px';
      var need = el.getBoundingClientRect().width || 1;
      var size = Math.min(base, base * w / need);
      el.style.fontSize = Math.max(6, size).toFixed(2) + 'px';
    }
    function start(){
      if (bm){ bm.open(); return; }
      y0 = window.scrollY;
      btn.classList.add('nsn-open');
      bm = track(Mask(btn, fitBox));
      bm.onclose = function(){ bm = null; btn.classList.remove('nsn-open'); };
      bm.open();
    }
    btn.addEventListener('click', start);
    window.addEventListener('resize', function(){ if (bm) fitBox(bm.el); });
    if (auto) start();

    /* Moving away from the box puts the padlock back: a scroll, a wheel, a
       swipe, the arrow, or a press anywhere else. Left open, the focused
       field held the page while it was being carried to the footer and it
       stopped half way. */
    function away(){ if (bm) bm.dismiss(); }
    window.addEventListener('wheel', away, { passive:true, capture:true });
    window.addEventListener('touchmove', away, { passive:true, capture:true });
    window.addEventListener('scroll', function(){
      if (bm && Math.abs(window.scrollY - y0) > 4) away();
    }, { passive:true, capture:true });
    document.addEventListener('pointerdown', function(e){
      if (bm && !btn.contains(e.target)) away();
    }, true);
    document.addEventListener('keydown', function(e){
      if (!bm) return;
      if (['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].indexOf(e.key) >= 0 &&
          !(e.target && e.target.classList && e.target.classList.contains('nsn-in'))) away();
    }, true);
  }
  var btn = document.getElementById('earlyBtn');
  if (btn) lockBox(btn, false);
  document.querySelectorAll('.nsn-gate').forEach(function(g){
    if (document.documentElement.classList.contains('ea-locked')) lockBox(g, false);
  });

  /* Back from /earlyaccess through the browser's cache: the page comes back
     exactly as it was left, mask full and inked. Put the locks back. */
  window.addEventListener('pageshow', function(e){
    if (!e.persisted) return;
    open.splice(0).forEach(function(m){ m.reset(); });
  });
})();
