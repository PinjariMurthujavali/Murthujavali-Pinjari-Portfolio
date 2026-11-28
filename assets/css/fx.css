/* ==========================================================================
   FX layer — subscribe gate · flying robot buddy · particles · automation lab
   Uses the tokens from style.css, so dark / light stay perfectly in sync.
   ========================================================================== */
[hidden] { display: none !important; }
main:focus { outline: none; }

/* ---------- 1. Hero intro (plays after the gate unlocks) ---------- */
.fx-pre .bento--hero > .tile { opacity: 0; }
.fx-go .bento--hero > .tile { animation: heroIn .95s cubic-bezier(.2,.75,.2,1) both; }
.fx-go .bento--hero > .tile:nth-child(2) { animation-delay: .12s; }
.fx-go .bento--hero > .tile:nth-child(3) { animation-delay: .24s; }
.fx-go .bento--hero > .tile:nth-child(4) { animation-delay: .36s; }
.fx-go .bento--hero > .tile:nth-child(5) { animation-delay: .48s; }
@keyframes heroIn { from { opacity: 0; transform: translateY(30px) scale(.97); filter: blur(8px); } to { opacity: 1; transform: none; filter: none; } }

/* ---------- 2. Particle canvas ---------- */
.fx-canvas { position: fixed; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 320; }

/* ---------- 3. YouTube gate ---------- */
.gate {
  position: fixed; inset: 0; z-index: 300; display: none; place-items: center; padding: 16px; overflow: auto;
  background:
    radial-gradient(60% 50% at 18% 8%, var(--aurora-1), transparent 62%),
    radial-gradient(50% 50% at 92% 92%, var(--aurora-2), transparent 62%),
    radial-gradient(40% 40% at 80% 10%, var(--aurora-3), transparent 62%),
    var(--bg);
}
.gate::before { content: ""; position: absolute; inset: 0; pointer-events: none; background-image: radial-gradient(var(--dots) 1px, transparent 1.2px); background-size: 28px 28px; -webkit-mask-image: radial-gradient(ellipse 70% 60% at 50% 40%, #000 20%, transparent 80%); mask-image: radial-gradient(ellipse 70% 60% at 50% 40%, #000 20%, transparent 80%); }
.gate-open .gate { display: grid; }
html.gate-open { overflow: hidden; }
.gate.is-leaving { animation: gateOut .8s cubic-bezier(.5,0,.2,1) forwards; pointer-events: none; }
@keyframes gateOut { 40% { opacity: 1; } to { opacity: 0; transform: scale(1.06); filter: blur(12px); } }

.gate__card { position: relative; width: min(540px, 100%); margin: auto; text-align: center; padding: clamp(20px, 4vw, 32px); animation: cardIn .8s cubic-bezier(.2,.75,.2,1) both; }
@keyframes cardIn { from { opacity: 0; transform: translateY(24px) scale(.96); } }
.gate__card::after { content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; background: linear-gradient(120deg, transparent 40%, rgba(94,234,212,.10) 50%, transparent 60%); background-size: 250% 100%; animation: sheen 4.5s ease-in-out infinite; }
@keyframes sheen { from { background-position: 150% 0; } to { background-position: -50% 0; } }
.gate__bot { width: 122px; height: 132px; margin: -4px auto 0; --flame: .35; }
.gate__kicker { font-family: var(--mono); font-size: .74rem; letter-spacing: .14em; text-transform: uppercase; color: var(--accent-3); margin: 0 0 6px; }
.gate h2 { font-size: clamp(1.55rem, 1.15rem + 2vw, 2.15rem); font-weight: 800; margin: 0 0 10px; }
.bell { display: inline-block; transform-origin: 50% 8%; animation: ring 2.2s ease-in-out infinite; }
@keyframes ring { 0%, 55%, 100% { transform: rotate(0); } 6% { transform: rotate(16deg); } 12% { transform: rotate(-14deg); } 18% { transform: rotate(10deg); } 24% { transform: rotate(-8deg); } 30% { transform: rotate(4deg); } }
.gate p { color: var(--muted); margin: 0 0 4px; }
.gate p strong { color: var(--text); }
.steps { display: grid; gap: 10px; margin: 18px 0 14px; padding: 0; list-style: none; text-align: left; }
.step { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; padding: 12px 14px; border-radius: 16px; border: 1px solid var(--line); background: rgba(169,157,255,.05); transition: border-color .3s, background .3s, opacity .3s; }
.step.is-active { border-color: var(--accent); background: rgba(169,157,255,.10); }
.step.is-done { border-color: color-mix(in srgb, var(--ok) 55%, transparent); background: color-mix(in srgb, var(--ok) 9%, transparent); }
.step:not(.is-active):not(.is-done) { opacity: .62; }
.step__num { flex: none; width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; font-weight: 800; font-family: var(--font-head); background: var(--surface-2); border: 1px solid var(--line-2); transition: all .3s; }
.step.is-done .step__num { background: var(--ok); border-color: transparent; color: #06240f; transform: scale(1.08); }
.step__txt { flex: 1 1 150px; min-width: 0; line-height: 1.3; }
.step__txt strong { display: block; font-size: .96rem; }
.step__txt small { display: block; color: var(--muted); font-size: .8rem; margin-top: 2px; }
.step__ok { font-weight: 700; color: var(--ok); font-size: .88rem; }
.btn--yt { background: #e62117; color: #fff; box-shadow: 0 10px 26px -10px rgba(230,33,23,.7); }
.btn--yt:hover { background: #c81b11; transform: translateY(-2px); }
.btn--yt svg { width: 20px; height: 20px; flex: none; }
.btn--bell { background: var(--btn); color: #fff; box-shadow: var(--btn-glow); }
.btn--bell:hover { transform: translateY(-2px); }
.btn[aria-disabled="true"] { opacity: .45; pointer-events: none; }
.gate__confirm { min-height: 40px; padding: 0 14px; border-radius: 999px; border: 1px dashed var(--accent-3); background: transparent; color: var(--accent-3); font-weight: 600; font-size: .85rem; animation: rise .4s ease; }
.gate__confirm:hover { background: color-mix(in srgb, var(--accent-3) 14%, transparent); }
.gate__prog { height: 6px; border-radius: 6px; background: var(--line); overflow: hidden; margin: 6px 0 14px; }
.gate__prog i { display: block; height: 100%; width: 0; border-radius: inherit; background: var(--grad); transition: width .6s cubic-bezier(.2,.75,.2,1); }
.gate__enter { width: 100%; min-height: 54px; font-size: 1.02rem; }
.gate__enter:disabled { opacity: .5; cursor: not-allowed; box-shadow: none; transform: none; background: var(--surface-2); color: var(--muted); border-color: var(--line-2); }
.gate__enter.is-ready { animation: readyPulse 1.8s ease-in-out infinite; }
@keyframes readyPulse { 50% { box-shadow: 0 0 0 10px rgba(169,157,255,.18), var(--btn-glow); } }
.gate__fine { font-size: .8rem; color: var(--faint) !important; margin-top: 14px !important; line-height: 1.5; }
.gate__skip { margin-top: 6px; min-height: 44px; padding: 0 14px; border: 0; background: transparent; color: var(--faint); font-size: .85rem; text-decoration: underline; text-underline-offset: 3px; }
.gate__skip:hover { color: var(--text); }
@media (max-width: 420px) { .step .btn { width: 100%; } .gate__bot { width: 104px; height: 114px; } }

/* ---------- 4. The robot ("Bolt") ---------- */
.bolt { display: block; width: 100%; height: 100%; overflow: visible; --px: 0; --py: 0; }
.bolt__float { animation: boltFloat 3.2s ease-in-out infinite; }
@keyframes boltFloat { 50% { transform: translateY(-4px); } }
.bolt__flame { transform-box: fill-box; transform-origin: 50% 0; transform: scaleY(calc(.45 + var(--flame, 0) * .9)); animation: flick .14s steps(2) infinite alternate; }
@keyframes flick { from { opacity: .78; } to { opacity: 1; } }
.bolt__eyes { transform: translate(calc(var(--px, 0) * 1px), calc(var(--py, 0) * 1px)); transition: transform .12s ease-out; }
.bolt__eye ellipse { transform-box: fill-box; transform-origin: center; animation: blink 5.2s infinite; }
.bolt__chest { animation: chest 1.8s ease-in-out infinite; }
@keyframes chest { 50% { opacity: .3; } }
.bolt__bulb { transform-box: fill-box; transform-origin: center; animation: glow 2.4s ease-in-out infinite; }
.bolt__armL { transform-origin: 36px 92px; transition: transform .28s cubic-bezier(.3,1.4,.5,1); }
.bolt__armR { transform-origin: 84px 92px; transition: transform .28s cubic-bezier(.3,1.4,.5,1); }
.bolt__happy, .bolt__sleep, .bolt__zzz { display: none; }
.is-party .bolt__eyes, .is-sleep .bolt__eyes { display: none; }
.is-party .bolt__happy { display: inline; }
.is-sleep .bolt__sleep, .is-sleep .bolt__zzz { display: inline; }
.is-party .bolt__armL { transform: rotate(125deg); }
.is-party .bolt__armR { transform: rotate(-122deg); }
.is-wave .bolt__armR { animation: wave .9s ease-in-out 1; }
.bolt__zzz text { font: 800 15px var(--font-head); fill: var(--accent-3); opacity: 0; animation: zzz 2.6s ease-in-out infinite; }
.bolt__zzz text:nth-child(2) { animation-delay: .8s; font-size: 12px; }
.bolt__zzz text:nth-child(3) { animation-delay: 1.6s; font-size: 10px; }
@keyframes zzz { 0% { opacity: 0; transform: translate(0, 8px); } 35% { opacity: 1; } 100% { opacity: 0; transform: translate(10px, -16px); } }
.is-party .bolt__float { animation: boltHop .5s ease-in-out infinite; }
@keyframes boltHop { 50% { transform: translateY(-9px); } }

/* ---------- 5. Flying buddy (follows your scroll) ---------- */
.buddy { position: fixed; left: 0; top: 0; z-index: 88; width: 64px; height: 64px; pointer-events: none; will-change: transform; --flame: 0; }
.buddy__bot, .buddy__tilt { width: 100%; height: 100%; }
.buddy__tilt { will-change: transform; filter: drop-shadow(0 10px 14px rgba(0,0,0,.35)); }
[data-theme="light"] .buddy__tilt { filter: drop-shadow(0 10px 14px rgba(60,40,160,.3)); }
@media (hover: hover) and (pointer: fine) { .buddy__bot { pointer-events: auto; cursor: pointer; } }
.buddy__bot.spin { animation: spinFlip .95s cubic-bezier(.5,0,.2,1); }
@keyframes spinFlip { 0% { transform: rotate(0) scale(1); } 45% { transform: rotate(200deg) scale(1.28); } 100% { transform: rotate(360deg) scale(1); } }
.buddy__bubble { position: absolute; right: calc(100% + 4px); top: 4px; width: max-content; max-width: 230px; padding: 9px 13px; border-radius: 14px 14px 4px 14px; background: var(--surface-2); border: 1px solid var(--line-2); box-shadow: var(--shadow); font-size: .82rem; line-height: 1.35; color: var(--text); opacity: 0; transform: translateX(10px) scale(.94); transform-origin: 100% 30%; transition: opacity .25s ease, transform .35s cubic-bezier(.3,1.4,.5,1); pointer-events: none; }
.buddy__bubble.show { opacity: 1; transform: none; }
@media (max-width: 699px) { .buddy { width: 52px; height: 52px; } .buddy__bubble { display: none; } }

/* ---------- 6. Hero photo HUD ---------- */
.hud { position: absolute; z-index: 2; width: 28px; height: 28px; pointer-events: none; border: 2px solid var(--accent-3); opacity: .95; }
.hud--tl { left: 10px; top: 10px; border-right: 0; border-bottom: 0; border-top-left-radius: 10px; }
.hud--br { right: 10px; bottom: 10px; border-left: 0; border-top: 0; border-bottom-right-radius: 10px; }
.hud-tag { position: absolute; z-index: 2; left: 46px; top: 12px; display: inline-flex; align-items: center; gap: 8px; padding: 4px 10px; border-radius: 999px; font: 600 .68rem/1 var(--mono); letter-spacing: .08em; color: #d9fff7; background: rgba(8,12,28,.72); border: 1px solid rgba(94,234,212,.5); -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px); }
.hud-tag i { width: 7px; height: 7px; border-radius: 50%; background: var(--ok); animation: pulse 2s infinite; }
.scanline { position: absolute; z-index: 1; left: 0; right: 0; top: -90px; height: 90px; pointer-events: none; background: linear-gradient(180deg, transparent, rgba(94,234,212,.22), transparent); animation: scanY 5.5s linear infinite; }
@keyframes scanY { from { transform: translateY(0); } to { transform: translateY(760px); } }
@media (max-width: 380px) { .hud-tag { display: none; } }

/* ---------- 7. Tilt, scan-in sweep, magnetic ---------- */
.tilt-live { transition: transform .16s ease-out, opacity .3s ease, border-color .3s ease !important; transition-delay: 0s !important; }
.js .tile.rv.in::after { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 28%; z-index: -1; pointer-events: none; background: linear-gradient(180deg, transparent, rgba(94,234,212,.13), transparent); transform: translateY(-110%); animation: sweep 1.4s .25s cubic-bezier(.4,0,.2,1) 1 both; }
@keyframes sweep { 0% { transform: translateY(-110%); opacity: 0; } 15% { opacity: 1; } 100% { transform: translateY(420%); opacity: 0; } }

/* ---------- 8. Automation lab ---------- */
.lab { display: grid; grid-template-columns: repeat(12, 1fr); gap: 16px; }
.lab__flow { grid-column: span 12; }
.lab__term { grid-column: span 7; padding: 0; display: flex; flex-direction: column; background: #090c1b; border-color: rgba(169,157,255,.25); }
.lab__metrics { grid-column: span 5; }

.flow { display: flex; align-items: flex-start; justify-content: space-between; padding: 6px 4px 4px; }
.node { flex: none; width: clamp(92px, 13vw, 128px); display: flex; flex-direction: column; align-items: center; text-align: center; gap: 6px; }
.node__ico { width: 62px; height: 62px; display: grid; place-items: center; border-radius: 20px; font-size: 1.4rem; color: var(--accent); background: var(--surface-2); border: 1px solid var(--line-2); transition: transform .35s cubic-bezier(.3,1.4,.5,1), box-shadow .35s, border-color .35s, color .35s, background .35s; }
.node__txt { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.node b { font-family: var(--font-head); font-size: .92rem; line-height: 1.2; }
.node small { color: var(--muted); font-size: .74rem; line-height: 1.25; }
.node.on .node__ico { transform: scale(1.14) translateY(-3px); color: #fff; background: var(--btn); border-color: transparent; box-shadow: 0 0 0 7px color-mix(in srgb, var(--accent-3) 22%, transparent), 0 0 30px color-mix(in srgb, var(--accent-3) 55%, transparent); }
.link { position: relative; flex: 1; height: 3px; margin: 30px 4px 0; border-radius: 3px; background: repeating-linear-gradient(90deg, var(--line-2) 0 8px, transparent 8px 14px); animation: dashes 1s linear infinite; }
@keyframes dashes { to { background-position: 14px 0; } }
.packet { position: absolute; left: 0; top: 50%; width: 15px; height: 15px; margin-top: -7.5px; border-radius: 50%; opacity: 0; background: radial-gradient(circle, #fff 0 30%, var(--accent-3) 70%); box-shadow: 0 0 16px 3px color-mix(in srgb, var(--accent-3) 70%, transparent); }
.link.go .packet { animation: travelX .78s cubic-bezier(.45,0,.55,1) forwards; }
@keyframes travelX { 0% { left: 0; opacity: 1; } 100% { left: calc(100% - 15px); opacity: 1; } }
@keyframes travelY { 0% { top: 0; opacity: 1; } 100% { top: calc(100% - 7px); opacity: 1; } }

.lab__ctrl { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; margin-top: 22px; padding-top: 18px; border-top: 1px dashed var(--line-2); }
.tick { flex: 1 1 220px; min-width: 0; display: grid; gap: 6px; }
.tick__lbl { font-size: .72rem; color: var(--faint); letter-spacing: .04em; }
.tick__lbl em { font-style: normal; color: var(--accent-3); }
.tick__bar { display: block; height: 6px; border-radius: 6px; background: var(--line); overflow: hidden; }
.tick__bar i { display: block; height: 100%; width: 100%; border-radius: inherit; background: var(--grad); transform-origin: 0 50%; transform: scaleX(0); }

.term__bar { display: flex; align-items: center; gap: 6px; padding: 12px 14px; border-bottom: 1px solid rgba(255,255,255,.08); }
.term__bar i { width: 10px; height: 10px; border-radius: 50%; background: #ff6b6b; }
.term__bar i:nth-child(2) { background: #ffd166; } .term__bar i:nth-child(3) { background: #4ade80; }
.term__bar span { margin-left: 8px; font-size: .74rem; color: #8e97c0; }
.term__body { flex: 1; min-height: 268px; max-height: 268px; padding: 14px 16px; display: flex; flex-direction: column; justify-content: flex-end; gap: 4px; overflow: hidden; font: 500 .78rem/1.55 var(--mono); color: #cfd5ff; }
.term__body .ln { white-space: pre-wrap; overflow-wrap: anywhere; animation: lnIn .35s ease both; }
@keyframes lnIn { from { opacity: 0; transform: translateX(-8px); } }
.term__body .t-time { color: #6f78a8; }
.term__body .t-ok { color: #4ade80; } .term__body .t-warn { color: #ffd27a; } .term__body .t-info { color: #a99dff; }
.term__body .ln--cursor::after { content: "▍"; margin-left: 4px; color: #5eead4; animation: blink-caret 1s steps(1) infinite; }

.meters { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin: 8px 0 16px; }
.meter { padding: 14px 10px; border-radius: 16px; border: 1px solid var(--line); background: rgba(169,157,255,.06); text-align: center; }
.meter b { display: block; font-family: var(--font-head); font-size: clamp(1.5rem, 1.1rem + 1.4vw, 2.1rem); font-weight: 800; line-height: 1; font-variant-numeric: tabular-nums; }
.meter span { display: block; margin-top: 6px; font-size: .74rem; color: var(--muted); line-height: 1.25; }
.meter.bump b { animation: bump .45s ease; }
@keyframes bump { 40% { transform: scale(1.22); color: var(--accent-3); } }
.lab__metrics p { margin: 0; color: var(--muted); font-size: .88rem; }

@media (max-width: 1023px) {
  .lab__term, .lab__metrics { grid-column: span 12; }
}
@media (max-width: 699px) {
  .flow { flex-direction: column; align-items: flex-start; gap: 0; padding-left: 4px; }
  .node { width: 100%; flex-direction: row; text-align: left; gap: 14px; align-items: center; }
  .node__ico { width: 52px; height: 52px; border-radius: 16px; flex: none; }
  .link { flex: none; width: 3px; height: 30px; margin: 4px 0 4px 24.5px; background: repeating-linear-gradient(180deg, var(--line-2) 0 7px, transparent 7px 12px); animation-name: dashesY; }
  @keyframes dashesY { to { background-position: 0 12px; } }
  .packet { left: 50%; top: 0; margin: 0 0 0 -7.5px; }
  .link.go .packet { animation-name: travelY; }
  .meters { gap: 8px; }
  .term__body { min-height: 236px; max-height: 236px; font-size: .72rem; }
}

/* ---------- 9. Reduced motion: keep everything calm and static ---------- */
@media (prefers-reduced-motion: reduce) {
  .buddy, .fx-canvas, .scanline { display: none !important; }
  .fx-pre .bento--hero > .tile { opacity: 1; }
  .js .tile.rv.in::after { display: none; }
  .link { animation: none; }
}

/* ---------- 9. Status badges, project details dialog, case studies ---------- */
.proj__status { margin-bottom: 8px; }
.status { display: inline-flex; align-items: center; padding: 3px 10px; border-radius: 999px; font-size: .72rem; font-weight: 700; letter-spacing: .02em; border: 1px solid transparent; white-space: nowrap; }
.status--ok { color: #0d6b3a; background: rgba(74,222,128,.16); border-color: rgba(74,222,128,.4); }
.status--now { color: #8a5a00; background: rgba(255,210,122,.25); border-color: rgba(255,210,122,.6); }
.status--exp { color: #8a2a64; background: rgba(255,143,176,.2); border-color: rgba(255,143,176,.5); }
.status--acad { color: #4a3fc4; background: rgba(169,157,255,.2); border-color: rgba(169,157,255,.5); }
:root[data-theme="dark"] .status--ok { color: #86efac; } :root[data-theme="dark"] .status--now { color: #ffd27a; }
:root[data-theme="dark"] .status--exp { color: #ffb3cb; } :root[data-theme="dark"] .status--acad { color: #c9c2ff; }
.plink--detail { cursor: pointer; font-family: inherit; background: rgba(169,157,255,.12); border-color: var(--accent); color: var(--text); }

.pmodal { width: min(680px, calc(100vw - 24px)); max-height: min(86dvh, 760px); padding: 0; border: 1px solid var(--line-2); border-radius: 26px; background: var(--surface); color: var(--text); box-shadow: 0 40px 100px -20px rgba(40,20,120,.6); overflow: hidden; }
.pmodal[open] { animation: pmIn .45s cubic-bezier(.2,.85,.25,1.1) both; }
.pmodal::backdrop { background: rgba(8,10,28,.62); -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px); animation: fadeIn .3s both; }
@keyframes pmIn { from { opacity: 0; transform: translateY(30px) scale(.92); } }
@keyframes fadeIn { from { opacity: 0; } }
.pmodal__in { max-height: min(86dvh, 760px); overflow-y: auto; padding: 26px clamp(18px, 4vw, 30px) 28px; }
.pmodal__in::before { content: ""; position: absolute; inset: 0 0 auto; height: 3px; background: var(--grad); }
.pmodal h3 { font-size: clamp(1.3rem, 1rem + 1.4vw, 1.75rem); margin: 6px 36px 10px 0; }
.pmodal h4 { font-size: .74rem; letter-spacing: .12em; text-transform: uppercase; color: var(--accent); margin: 18px 0 6px; font-family: var(--mono); }
.pmodal p { margin: 0; color: var(--muted); } .pmodal ul { list-style: disc; margin: 0; padding-left: 20px; color: var(--muted); display: grid; gap: 4px; }
.pmodal__meta { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin: 0; }
.pmodal__x { position: absolute; right: 14px; top: 14px; width: 44px; height: 44px; border-radius: 14px; border: 1px solid var(--line-2); background: var(--surface-2); color: var(--text); cursor: pointer; transition: .25s; }
.pmodal__x:hover { transform: rotate(90deg); background: rgba(169,157,255,.18); }
.pmodal .proj__links { margin-top: 18px; }

.cs { padding: 0; margin-bottom: 14px; overflow: hidden; }
.cs > summary { list-style: none; cursor: pointer; display: flex; align-items: center; gap: 14px; padding: 18px clamp(16px, 3vw, 24px); }
.cs > summary::-webkit-details-marker { display: none; }
.cs__idx { flex: none; width: 46px; height: 46px; display: grid; place-items: center; border-radius: 14px; font: 800 1rem var(--font-head); color: #fff; background: var(--btn); }
.cs__ttl { flex: 1; min-width: 0; } .cs__ttl strong { display: block; font: 700 clamp(1.02rem, .95rem + .4vw, 1.2rem) var(--font-head); } .cs__ttl small { color: var(--muted); }
.cs__chev { flex: none; width: 1em; text-align: center; transition: transform .35s; color: var(--muted); } .cs[open] .cs__chev { transform: rotate(180deg); }
.cs[open] > summary { border-bottom: 1px dashed var(--line-2); }
.cs__body { padding: 20px clamp(16px, 3vw, 24px) 24px; display: grid; gap: 20px; animation: rise .5s ease both; }
.cs__n { display: inline-grid; place-items: center; width: 22px; height: 22px; margin-right: 8px; border-radius: 7px; font-size: .72rem; color: #fff; background: var(--btn); font-family: var(--font-head); }
.cs h4 { margin: 0 0 8px; font-size: .84rem; letter-spacing: .04em; font-family: var(--font-head); display: flex; align-items: center; }
.cs__grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px 22px; }
.cs__blk p, .cs__blk ul { margin: 0; color: var(--muted); font-size: .94rem; } .cs__blk ul { padding-left: 18px; display: grid; gap: 4px; list-style: disc; }
.cs__wide, .cs__impact { grid-column: 1 / -1; }
.cs__impact { padding: 14px 16px; border-radius: 16px; background: rgba(94,234,212,.09); border: 1px solid rgba(94,234,212,.35); } .cs__impact p { color: var(--text); }
.arch { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px 6px; align-items: center; }
.arch li { display: inline-flex; align-items: center; gap: 6px; animation: archIn .5s both; animation-delay: calc(var(--k) * 90ms); }
.arch li span { padding: 8px 13px; border-radius: 12px; font-size: .82rem; font-weight: 600; border: 1px solid var(--line-2); background: var(--surface-2); }
.arch li:not(:last-child)::after { content: "→"; color: var(--accent-2); font-weight: 800; animation: nudgeX 1.6s ease-in-out infinite; animation-delay: calc(var(--k) * 120ms); }
@keyframes archIn { from { opacity: 0; transform: translateY(8px); } }
@keyframes nudgeX { 50% { transform: translateX(3px); } }
@media (max-width: 699px) { .cs__grid { grid-template-columns: 1fr; } .cs > summary .status { display: none; } }

/* ---------- 10. Click celebration, cursor glow, parallax, boot splash, footer ---------- */
.clk-ring { position: fixed; z-index: 318; left: 0; top: 0; width: 18px; height: 18px; margin: -9px 0 0 -9px; border-radius: 50%; pointer-events: none; border: 2px solid var(--accent-3); animation: clkRing .65s cubic-bezier(.2,.7,.3,1) forwards; }
.clk-ring--b { border-color: var(--accent-2); animation-duration: .85s; animation-delay: .06s; }
@keyframes clkRing { from { transform: scale(.3); opacity: 1; } to { transform: scale(5.2); opacity: 0; } }
.clk-pop { position: fixed; z-index: 319; pointer-events: none; font: 800 .95rem var(--font-head); color: #fff; padding: 5px 12px; border-radius: 999px; background: var(--btn); box-shadow: var(--btn-glow); transform: translate(-50%, -50%); animation: clkPop 1.1s cubic-bezier(.2,.8,.3,1) forwards; }
@keyframes clkPop { 0% { opacity: 0; transform: translate(-50%, -30%) scale(.5); } 20% { opacity: 1; transform: translate(-50%, -90%) scale(1.15); } 100% { opacity: 0; transform: translate(-50%, -220%) scale(1); } }
.cursor-glow { position: fixed; z-index: 1; left: 0; top: 0; width: 460px; height: 460px; margin: -230px 0 0 -230px; border-radius: 50%; pointer-events: none; opacity: 0; transition: opacity .4s;
  background: radial-gradient(circle, rgba(169,157,255,.16), rgba(255,143,176,.07) 45%, transparent 70%); will-change: transform; }
.cursor-glow.on { opacity: 1; }
.hero__title { transform: translate3d(0, calc(var(--sy, 0) * .05px), 0); }
.tile--photo .photo picture { display: block; transform: translate3d(0, calc(var(--sy, 0) * -.035px), 0); }
.boot { display: none; }
.fx-pre:not(.gate-open) .boot { position: fixed; inset: 0; z-index: 310; display: grid; place-content: center; justify-items: center; gap: 18px; background: var(--bg); }
.boot__mark { width: 68px; height: 68px; display: grid; place-items: center; border-radius: 22px; font: 800 2rem var(--font-head); color: #fff; background: var(--btn); box-shadow: var(--btn-glow); animation: bootPulse 1s ease-in-out infinite; }
.boot__bar { width: 160px; height: 4px; border-radius: 4px; background: var(--line); overflow: hidden; } .boot__bar i { display: block; height: 100%; background: var(--grad); animation: bootLoad .7s ease-out forwards; }
.boot__txt { font: 600 .75rem var(--mono); letter-spacing: .14em; text-transform: uppercase; color: var(--muted); }
@keyframes bootPulse { 50% { transform: scale(1.1) rotate(-4deg); } } @keyframes bootLoad { from { width: 0; } to { width: 100%; } }
.footer { position: relative; }
.footer::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 2px; background: linear-gradient(90deg, transparent, var(--accent), var(--accent-2), var(--accent-3), transparent); background-size: 200% 100%; animation: shift 6s linear infinite; }
@keyframes shift { to { background-position: 200% 0; } }
@media (prefers-reduced-motion: reduce) { .clk-ring, .clk-pop, .cursor-glow, .boot { display: none !important; } .hero__title, .tile--photo .photo picture { transform: none; } .footer::before { animation: none; } }

.footer__links { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px 18px; } .footer__links a { min-height: 44px; display: inline-flex; align-items: center; color: var(--muted); font-weight: 600; font-size: .9rem; } .footer__links a:hover { color: var(--accent); }

/* ---------- YouTube support banner (non-blocking replacement for the full-screen gate) ---------- */
.ytbar { position: fixed; left: 16px; bottom: 16px; z-index: 96; display: flex; align-items: center; gap: 12px; max-width: min(92vw, 460px); padding: 10px 12px 10px 16px; border-radius: 16px; background: var(--surface-2); border: 1px solid var(--line-2); box-shadow: var(--shadow); -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); font-size: .9rem; color: var(--text); opacity: 0; transform: translateY(16px); transition: opacity .4s, transform .4s; }
.ytbar[hidden] { display: none; }
.ytbar.is-in { opacity: 1; transform: none; }
.ytbar__txt { line-height: 1.35; }
.ytbar__btn { min-height: 38px; padding: 0 16px; font-size: .85rem; flex: none; }
.ytbar__x { flex: none; width: 32px; height: 32px; border-radius: 50%; border: 1px solid var(--line); background: transparent; color: var(--muted); cursor: pointer; font-size: .85rem; line-height: 1; }
.ytbar__x:hover { color: var(--text); border-color: var(--line-2); }
@media (max-width: 760px) { .ytbar { left: 10px; right: 10px; bottom: 150px; max-width: none; } }
@media (prefers-reduced-motion: reduce) { .ytbar { transition: none; } }

/* ---------- Static SEO fallback (crawlers / no-JS). Hidden when JS is on; JS replaces it on load. ---------- */
.js .seo-fb { display: none; }
.seo-fb h3 { font-size: 1.05rem; margin: 14px 0 4px; }
.seo-fb p { margin: 0 0 6px; color: var(--muted); }

/* ---------- ERPNext modules ---------- */
.mods { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
@media (max-width: 1020px) { .mods { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 640px) { .mods { grid-template-columns: 1fr; } }
.mod { display: flex; flex-direction: column; gap: 10px; }
.mod__ico { width: 60px; height: 60px; border-radius: 18px; display: grid; place-items: center; background: rgba(169, 157, 255, .12); border: 1px solid var(--line); }
.mod h3 { margin: 4px 0 0; font-family: var(--font-head); font-size: 1.15rem; }
.mod__plain { margin: 0; color: var(--text); font-size: .98rem; line-height: 1.5; }
.mod__list { margin: 4px 0 0; padding: 0; list-style: none; display: grid; gap: 8px; color: var(--muted); font-size: .9rem; line-height: 1.45; }
.mod__list li { position: relative; padding-left: 20px; }
.mod__list li::before { content: ""; position: absolute; left: 2px; top: .5em; width: 8px; height: 8px; border-radius: 50%; background: var(--accent-3); }
.mod__tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: auto; padding-top: 10px; }
.mod__tag { font-size: .72rem; padding: 3px 10px; border-radius: 999px; border: 1px solid var(--line-2); color: var(--faint); }

.mi { width: 40px; height: 40px; fill: none; stroke: var(--accent); stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; color: var(--accent); overflow: visible; }
.mi .fill { fill: rgba(169, 157, 255, .18); }
.mi .acc { stroke: var(--accent-3); }
.mi-a { transform-box: fill-box; transform-origin: center; }
.mod.in .mi-a { animation-duration: 2.4s; animation-timing-function: ease-in-out; animation-iteration-count: 2; }
.mod:hover .mi-a { animation-iteration-count: infinite; }
.mod.in .mi-pop { animation-name: miPop; }
.mod.in .mi-bob { animation-name: miBob; }
.mod.in .mi-drop { animation-name: miDrop; }
.mod.in .mi-spin { animation-name: miSpin; animation-timing-function: linear; animation-duration: 6s; }
.mod.in .mi-spin2 { animation-name: miSpin; animation-timing-function: linear; animation-duration: 5s; }
.mod.in .mi-hop { animation-name: miHop; }
.mod.in .mi-shadow { animation-name: miShadow; }
.mod.in .mi-hand { animation-name: miSpin; animation-timing-function: linear; animation-duration: 4s; transform-origin: 24px 30px; transform-box: view-box; }
.mod.in .mi-pkt { animation-name: miPkt; }
.mod.in .mi-pulse { animation-name: miPulse; }
.mod.in .mi-grow { animation-name: miGrow; transform-origin: bottom; }
.mod.in .mi-d2 { animation-delay: .25s; }
.mod.in .mi-d3 { animation-delay: .5s; }
@keyframes miPop { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.18); } }
@keyframes miBob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
@keyframes miDrop { 0% { transform: translateY(0); opacity: 1; } 80% { transform: translateY(14px); opacity: 0; } 100% { transform: translateY(14px); opacity: 0; } }
@keyframes miSpin { to { transform: rotate(360deg); } }
@keyframes miHop { 0%, 100% { transform: translateY(0); } 40% { transform: translateY(-6px); } }
@keyframes miShadow { 0%, 100% { transform: scale(1); opacity: 1; } 40% { transform: scale(.7); opacity: .5; } }
@keyframes miPkt { 0% { transform: translateX(0); } 100% { transform: translateX(20px); } }
@keyframes miPulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.06); } }
@keyframes miGrow { 0%, 100% { transform: scaleY(1); } 50% { transform: scaleY(.55); } }
@media (prefers-reduced-motion: reduce) { .mod .mi-a { animation: none !important; } }
