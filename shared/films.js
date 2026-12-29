/* Los videos de la sección Work. Un solo <video>, que además es la textura del efecto.
   F = Films({ ready }) · F.tick(dt, on): on = la sección está a la vista · F.sharp: 0 dentro del efecto, 1 nítido · F.up(gl): sube el cuadro nuevo si lo hay */
window.Films = ({ calm = false } = {}) => {
  const v = document.getElementById('v'), tabs = [...document.querySelectorAll('[data-film]')], name = document.getElementById('name'), open = document.getElementById('full'), src = k => `films/${k.dataset.film}.mp4`, F = { v, i: 0, sharp: 0 };
  let next = -1, ready = false, seen = -1, img = null, wait = 0, playing = false, loaded = false;
  const mark = () => { tabs.forEach((t, k) => { t.setAttribute('aria-pressed', k === F.i); t.style.setProperty('--at', 0); }); if (name) name.textContent = tabs[F.i].textContent; open.textContent = 'silent' in tabs[F.i].dataset ? 'Watch full screen' : 'Watch with sound'; };
  const poster = k => { const m = new Image(); m.onload = () => { if (k === F.i && !ready) img = m; }; m.src = `films/${tabs[k].dataset.film}.jpg`; };
  const load = k => { ready = false; seen = -1; wait = 0; loaded = true; v.src = src(tabs[k]); v.load(); poster(k); };
  F.pick = k => { k = (k + tabs.length) % tabs.length; if (k === F.i && next < 0) return; F.i = k; mark(); if (calm) { v.src = src(tabs[k]); v.poster = `films/${tabs[k].dataset.film}.jpg`; return; } next = k; };
  tabs.forEach((t, k) => t.onclick = () => F.pick(k)); mark();
  if (calm) return F;
  v.controls = false; v.muted = true; v.removeAttribute('poster');
  const full = () => document.fullscreenElement === v || v.webkitDisplayingFullscreen;
  v.addEventListener('loadeddata', () => ready = true);
  v.addEventListener('ended', () => { if (!full()) F.pick(F.i + 1); });
  const back = () => { if (!full()) { v.controls = false; v.muted = true; if (v.ended) F.pick(F.i + 1); } };
  document.addEventListener('visibilitychange', () => { if (document.hidden && !full()) v.pause(); });
  document.addEventListener('fullscreenchange', back); v.addEventListener('webkitendfullscreen', back);
  open.onclick = async () => { v.muted = false; v.controls = true; try { if (v.requestFullscreen) await v.requestFullscreen(); else v.webkitEnterFullscreen(); v.play(); } catch { back(); } };
  F.warm = () => { if (!loaded) load(0); };                       // el primer video se empieza a bajar cuando el hero ya se vio
  F.tick = (dt, on, clear) => {
    if (on && !loaded) load(F.i);
    if (next >= 0 && F.sharp <= .001) { load(next); next = -1; }
    const has = ready || (wait += on ? dt : 0) > 2.5, goal = on && clear && next < 0 && has ? 1 : 0;
    F.sharp = Math.max(0, Math.min(1, F.sharp + (goal ? dt / 1.1 : -dt / .45)));
    if (on !== playing || (on && ready && v.paused && !v.ended && !full())) { playing = on; if (on) v.play().catch(() => {}); else if (!full()) v.pause(); }
    if (on && v.duration) tabs[F.i].style.setProperty('--at', v.currentTime / v.duration);
  };
  F.rewind = () => { if (ready && v.currentTime > .1) v.currentTime = 0; };
  F.up = gl => { const s = ready && v.readyState >= 2 && v.currentTime !== seen ? v : img; if (!s) return; if (s === v) seen = v.currentTime; img = null; gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, s); gl.generateMipmap(gl.TEXTURE_2D); };
  return F;
};
