/* ==========================================================================
   Murthu's Assistant: voice layer (speech out + speech in)
   · Uses the browser's built-in Web Speech API. No API key, no server of mine.
   · Speech OUT: picks the best installed voice (Indian English first), cleans the
     text so it is read clearly (no emoji, no "star star", phone numbers digit by
     digit, ERP / BCRM / GST spelled out), and speaks in short chunks so long
     answers never get cut off.
   · Speech IN: the browser's recognizer. Chrome, Edge and Safari send the mic
     audio to their own speech service to transcribe it, so chatbot.js tells the
     visitor that in the footer.
   · Everything degrades quietly: no support means no buttons, never an error.
   Tune pronunciation in the PRON list below.
   ========================================================================== */
(() => {
  'use strict';
  if (window.BotVoice) return;

  const synth = 'speechSynthesis' in window ? window.speechSynthesis : null;
  const canSpeak = !!(synth && 'SpeechSynthesisUtterance' in window);
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  const canListen = !!SR;

  /* ---------------------------------------------------------------- voices */
  let voices = [];
  const picked = {};
  const loadVoices = () => {
    try { voices = synth.getVoices() || []; } catch (e) { voices = []; }
    Object.keys(picked).forEach((k) => delete picked[k]);
  };
  if (canSpeak) {
    loadVoices();
    if (synth.addEventListener) synth.addEventListener('voiceschanged', loadVoices); else synth.onvoiceschanged = loadVoices;
    // some browsers fill the list late and never fire the event
    let tries = 0;
    const poll = setInterval(() => { if (voices.length || ++tries > 20) clearInterval(poll); else loadVoices(); }, 250);
  }

  const BAD = /espeak|compact|albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|kathy|ralph|agnes|princess/i;
  function scoreVoice(v, want) {
    const lang = String(v.lang || '').replace('_', '-').toLowerCase();
    const w = want.toLowerCase(), base = w.slice(0, 2);
    let s;
    if (lang === w) s = 100;
    else if (lang.indexOf(base) === 0) s = /^en/.test(base) ? (/-(gb|au)$/.test(lang) ? 55 : /-us$/.test(lang) ? 50 : 45) : 40;
    else return -1;
    const name = v.name || '';
    if (/natural|neural|online|enhanced|premium/i.test(name)) s += 40;
    if (/google/i.test(name)) s += 20;
    if (/microsoft/i.test(name)) s += 10;
    if (BAD.test(name)) s -= 90;
    return s;
  }
  function pickVoice(want) {
    if (picked[want] !== undefined) return picked[want];
    let best = null, top = 0;
    voices.forEach((v) => { const s = scoreVoice(v, want); if (s > top) { top = s; best = v; } });
    if (voices.length) picked[want] = best;
    return best;
  }

  /* ------------------------------------------------- text -> clear speech */
  const PRON = [
    [/\bERPNext\b/gi, 'ERP Next'], [/\bBCRM\b/g, 'B C R M'], [/\bHRMS\b/g, 'H R M S'], [/\bHMS\b/g, 'H M S'],
    [/\bERP\b/g, 'E R P'], [/\bCRM\b/g, 'C R M'], [/\bAMC\b/g, 'A M C'],
    [/\bCGST\b/g, 'C G S T'], [/\bSGST\b/g, 'S G S T'], [/\bIGST\b/g, 'I G S T'], [/\bGST\b/g, 'G S T'],
    [/\bSIH\b/g, 'S I H'], [/\bCGPA\b/g, 'C G P A'], [/\bCTC\b/g, 'C T C'], [/\bMPC\b/g, 'M P C'], [/\bSSC\b/g, 'S S C'],
    [/\bGPS\b/g, 'G P S'], [/\bFCM\b/g, 'F C M'], [/\bSMS\b/g, 'S M S'], [/\bHR\b/g, 'H R'], [/\bUI\b/g, 'U I'],
    [/\bAI\b/g, 'A I'], [/\bIoT\b/g, 'I o T'], [/\bDSA\b/g, 'D S A'], [/\bPDF\b/g, 'P D F'], [/\bCSS\b/g, 'C S S'], [/\bHTML\b/g, 'H T M L'],
    [/\bAPIs\b/g, 'A P Is'], [/\bAPI\b/g, 'A P I'],
    [/\bSQLite\b/gi, 'sequel lite'], [/\bSQL\b/g, 'sequel'], [/\bMariaDB\b/gi, 'Maria D B'],
    [/\bB\.?\s?Tech\b/gi, 'B Tech'], [/\bZKTeco\b/gi, 'Z K Teco'], [/\beSSL\b/g, 'e S S L'], [/\bpyzk\b/gi, 'pie Z K'],
    [/\bRazorpay\b/gi, 'Razor pay'], [/\bMurthujavali\b/gi, 'Murthu Javali'], [/\bWebSockets\b/gi, 'web sockets'],
    [/\bCtrl\s*\+\s*K\b/gi, 'Control K'], [/\bv(\d+)\b/g, 'version $1'], [/\bvs\.?(?=\s)/gi, 'versus']
  ];
  const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}\u{2190}-\u{21FF}\u{2300}-\u{23FF}]/gu;

  function cleanForSpeech(text) {
    let t = String(text == null ? '' : text);
    t = t.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');                       // [label](url) -> label
    t = t.replace(/https?:\/\/\S+/g, 'link');
    t = t.replace(/\b[\w-]+\.(?:com|net|in|org|io|dev)\/\S*/g, 'link');    // youtube.com/@x -> link
    t = t.replace(/\b[\w./-]+\.pdf\b/gi, 'the resume');
    t = t.replace(/\b([\w.+-]+)@([\w-]+(?:\.[\w-]+)+)\b/g, (m, u, d) => u.replace(/\./g, ' dot ') + ' at ' + d.replace(/\./g, ' dot '));
    t = t.replace(/(\+\d{1,3}[\s-]?)?\d[\d\s-]{8,}\d/g, (m) => {         // phone numbers, digit by digit
      if (m.replace(/\D/g, '').length < 10) return m;
      const plus = /^\+/.test(m.trim()) ? 'plus ' : '';
      return plus + m.replace(/^\+/, '').trim().split(/[\s-]+/).map((g) => g.replace(/\d/g, '$& ').trim()).join(', ');
    });
    t = t.replace(/(\d)\+/g, '$1 plus');                                   // 45+ -> 45 plus
    t = t.replace(/[→⟶➜➤]/g, ' to ').replace(/↔/g, ' and ');
    PRON.forEach((p) => { t = t.replace(p[0], p[1]); });
    t = t.replace(/(\d(?:\.\d+)?)\/10\b/g, '$1 out of 10');                // CGPA 8.0/10
    t = t.replace(/(version \d+)\s*\/\s*(version \d+)/g, '$1 and $2');     // v15 / v16
    t = t.replace(/\*\*|__|\*|`/g, '');
    t = t.replace(EMOJI, ' ');
    t = t.replace(/^\s*[•\-–]\s*/gm, '');                                  // bullets
    t = t.replace(/&/g, ' and ').replace(/\s\/\s|\//g, ', ').replace(/[·|]/g, ', ').replace(/…/g, ',').replace(/;/g, ',');
    t = t.replace(/\s*\n+\s*/g, '. ');
    t = t.replace(/\s{2,}/g, ' ').replace(/([.!?:,])(\s*[.,])+/g, '$1').replace(/\s+([.,!?])/g, '$1').trim();
    if (t && !/[.!?]$/.test(t)) t += '.';
    return t;
  }

  /* short chunks: natural pauses, and Chrome never cuts a long answer off */
  function chunks(t) {
    const parts = t.match(/[\s\S]+?(?:[.!?]+(?=\s|$)|$)/g) || [t];
    const out = []; let cur = '';
    parts.forEach((p) => {
      p = p.trim(); if (!p) return;
      const joined = cur ? cur + ' ' + p : p;
      if (joined.length <= 160) cur = joined; else { if (cur) out.push(cur); cur = p; }
    });
    if (cur) out.push(cur);
    const res = [];
    out.forEach((c) => {
      while (c.length > 220) {
        let i = c.lastIndexOf(',', 200); if (i < 60) i = c.lastIndexOf(' ', 200); if (i < 60) i = 200;
        res.push(c.slice(0, i + 1).trim()); c = c.slice(i + 1).trim();
      }
      if (c) res.push(c);
    });
    return res;
  }

  /* ----------------------------------------------------------- speech out */
  const S = { gen: 0, active: 0, speaking: false, keep: [], unlocked: false };
  const api = { canSpeak, canListen, onSpeaking: null };
  const setSpeaking = (on) => {
    if (S.speaking === on) return;
    S.speaking = on;
    try { if (api.onSpeaking) api.onSpeaking(on); } catch (e) { /* ignore */ }
  };

  /* iOS and Chrome only allow speech after a tap: call this from a click handler once */
  function unlock() {
    if (!canSpeak || S.unlocked) return;
    S.unlocked = true;
    try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; synth.speak(u); } catch (e) { /* ignore */ }
  }

  function cancel() {
    S.gen++; S.active = 0; S.keep = [];
    if (canSpeak) { try { synth.cancel(); } catch (e) { /* ignore */ } }
    setSpeaking(false);
  }

  /* speak(text, { queue, rate, onend(completed) }) : onend(false) means cut off or not possible */
  function speak(text, opt) {
    opt = opt || {};
    const done = (ok) => { if (opt.onend) { try { opt.onend(ok); } catch (e) { /* ignore */ } } };
    if (!canSpeak) { done(false); return false; }
    const clean = cleanForSpeech(text);
    if (!clean) { done(true); return false; }
    if (!opt.queue) cancel();
    const gen = S.gen, parts = chunks(clean);
    const want = /[ఀ-౿]/.test(clean) ? 'te-IN' : 'en-IN';
    let finished = false, count = 0;
    S.active++;
    const finish = () => {
      if (finished) return; finished = true; clearTimeout(watch);
      const ok = S.gen === gen;
      if (ok) { S.active = Math.max(0, S.active - 1); if (!S.active) setSpeaking(false); }
      done(ok);
    };
    const watch = setTimeout(finish, clean.length * 120 + 6000);        // some browsers never fire "end"
    const go = () => {
      if (S.gen !== gen) { finish(); return; }
      const voice = pickVoice(want);
      parts.forEach((part) => {
        const u = new SpeechSynthesisUtterance(part);
        u.lang = voice ? voice.lang : want;
        if (voice) u.voice = voice;
        u.rate = opt.rate || 0.95; u.pitch = 1; u.volume = 1;
        u.onstart = () => { if (S.gen === gen) setSpeaking(true); };
        u.onend = u.onerror = () => { if (++count >= parts.length) finish(); };
        S.keep.push(u);                                                 // keep a reference, or Chrome may drop the events
        try { synth.speak(u); } catch (e) { if (++count >= parts.length) finish(); }
      });
    };
    if (opt.queue) go(); else setTimeout(go, 60);                       // Chrome drops speak() right after cancel()
    return true;
  }

  /* ------------------------------------------------------------ speech in */
  let rec = null, listenId = 0, maxT = null;
  function stopListening(silent) {
    clearTimeout(maxT);
    if (silent) listenId++;                                             // ignore anything the old session still reports
    if (rec) { try { silent ? rec.abort() : rec.stop(); } catch (e) { /* ignore */ } }
  }

  /* listen({ lang, onStart, onInterim(text), onResult(alternatives[]), onError(code), onEnd({got, errored}) }) */
  function listen(opt) {
    opt = opt || {};
    if (!canListen) { if (opt.onError) opt.onError('unsupported'); return false; }
    stopListening(true);
    const id = ++listenId;
    let r;
    try { r = new SR(); } catch (e) { if (opt.onError) opt.onError('unsupported'); return false; }
    rec = r;
    let got = false, errored = false;
    r.lang = opt.lang || 'en-IN'; r.interimResults = true; r.continuous = false; r.maxAlternatives = 3;
    r.onstart = () => { if (id === listenId && opt.onStart) opt.onStart(); };
    r.onresult = (e) => {
      if (id !== listenId) return;
      let interim = '', fin = null;
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const res = e.results[i];
        if (res.isFinal) { fin = []; for (let k = 0; k < res.length; k++) fin.push(res[k].transcript); }
        else interim += res[0].transcript;
      }
      if (fin && fin.length) { got = true; if (opt.onResult) opt.onResult(fin); }
      else if (interim && opt.onInterim) opt.onInterim(interim);
    };
    r.onerror = (e) => { if (id !== listenId) return; errored = true; if (opt.onError) opt.onError((e && e.error) || 'error'); };
    r.onend = () => { clearTimeout(maxT); if (rec === r) rec = null; if (id === listenId && opt.onEnd) opt.onEnd({ got: got, errored: errored }); };
    try { r.start(); } catch (e) { rec = null; if (opt.onError) opt.onError('start-failed'); return false; }
    maxT = setTimeout(() => { try { r.stop(); } catch (e) { /* ignore */ } }, 15000);
    return true;
  }

  /* stop talking when the tab is hidden or the page closes */
  document.addEventListener('visibilitychange', () => { if (document.hidden) { cancel(); stopListening(true); } });
  window.addEventListener('pagehide', () => { cancel(); stopListening(true); });

  Object.assign(api, {
    speak: speak, cancel: cancel, unlock: unlock, listen: listen, stopListening: stopListening,
    clean: cleanForSpeech, chunks: chunks, pickVoice: pickVoice, scoreVoice: scoreVoice,
    isSpeaking: () => S.speaking
  });
  window.BotVoice = api;
})();
