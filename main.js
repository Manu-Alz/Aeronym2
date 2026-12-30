(() => {
/* ---------- CONECTAR AQUÍ: link del calendario (Cal.com, Calendly o similar). Mientras esté vacío, el pedido no se envía a nadie ---------- */
const CALENDAR = '';

const $ = i => document.getElementById(i), all = q => [...document.querySelectorAll(q)], root = document.documentElement, cv = $('c'), still = matchMedia('(prefers-reduced-motion: reduce)').matches, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), out = t => 1 - (1 - cl(t)) ** 4, io = t => { t = cl(t); return t < .5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2; };
/* Contenido de la pantalla. Rojo = luz blanca, verde = campo de color, negro = apagado */
const CW = 840, CH = 200, SPAN = 1.1, k2 = document.createElement('canvas'); k2.width = CW; k2.height = CH; const c = k2.getContext('2d', { willReadFrequently: false }), mark = new Path2D(LOGO.mark), word = LOGO.letters.map(d => new Path2D(d)); let vis = 600, small = false;
const G = v => `rgb(0,${Math.round(v)},0)`, bg = v => { c.fillStyle = G(v); c.fillRect(0, 0, CW, CH); };
const say = (s, y, fill, max = .84) => { c.font = '600 100px "Host Grotesk",system-ui'; c.letterSpacing = '-4px'; const w = c.measureText(s).width, z = Math.min(vis * max / w, CH * max / 78); c.save(); c.translate(CW / 2 + 2 * z, CH / 2 + y); c.scale(z, z); c.textAlign = 'center'; c.fillStyle = fill; c.fillText(s, 0, 36); c.restore(); };
const LOOP = 11.2;
function show(T) {
  T %= LOOP; c.textBaseline = 'alphabetic';
  if (T < 2.7) { const n = Math.floor(T / .9), k = T / .9 - n; bg(n * 26 + 14); c.fillStyle = G(120 + n * 26); c.beginPath(); c.moveTo(CW / 2, CH / 2); c.arc(CW / 2, CH / 2, CW, -Math.PI / 2, -Math.PI / 2 + k * Math.PI * 2); c.fill(); say(String(3 - n), (1 - out(k * 3)) * CH * .8 - io((k - .82) / .18) * CH, 'rgb(255,0,0)'); return; }
  const t = T - 2.7;
  if (t < 3.6) { bg(66); const r = out(t / .9) * CW * .62; c.fillStyle = G(255); c.beginPath(); c.arc(CW / 2, CH / 2, r, 0, 7); c.fill();
    c.fillStyle = '#000'; const lock = !small && t > 1.75, e = lock ? out((t - 1.75) / .8) : out((t - .3) / .7), x = small || lock ? io((t - 3.15) / .45) : io((t - 1.4) / .4);
    if (!lock) { const z = Math.min(CH * .76 / 270, vis * .7 / 360) * (.7 + .3 * e); c.save(); c.translate(CW / 2 - 180 * z, CH / 2 - 135 * z + (1 - e) * CH - x * CH * 1.1); c.scale(z, z); c.fill(mark); c.restore(); }
    else { const z = vis * .82 / 2000; c.save(); c.translate(CW / 2 - 1000 * z, CH / 2 - 135 * z - x * CH); c.scale(z, z); c.save(); c.translate(0, (1 - e) * 900); c.fill(mark); c.restore(); word.forEach((p, i) => { c.save(); c.translate(0, (1 - out((t - 1.8 - i * .05) / .8)) * 900); c.fill(p, 'evenodd'); c.restore(); }); c.restore(); }
    return; }
  const u = t - 3.6, i = Math.min(2, Math.floor(u / 1.45)), k = u - i * 1.45, on = i % 2, e = io(k / .45); bg(on ? 128 : 255); c.fillStyle = G(on ? 255 : 128); const h = CH * e; if (i === 0) { bg(255); c.fillStyle = G(128); } c.fillRect(0, CH - h, CW, h);
  const off = i === 2 ? io((k - 1.2) / .4) : io((k - 1.2) / .25) * .999; say(['Films', 'Websites', 'Ads'][i], (1 - out((k - .18) / .7)) * CH * 1.1 - off * CH * 1.1, on ? '#000' : 'rgb(255,0,0)');
  if (i === 2 && k > 1.2) { const s = io((k - 1.25) / .4); c.fillStyle = '#000'; c.fillRect(0, 0, CW, CH / 2 * s); c.fillRect(0, CH - CH / 2 * s, CW, CH / 2 * s); }
}
const gl = cv.getContext('webgl2', { antialias: false, alpha: true });
const FS = `#version 300 es
precision highp float; out vec4 o; uniform vec2 uR,uP; uniform float uT,uK,uF,uY,uS,uH,uZ,uW,uN,uV; uniform sampler2D uC,uM;   // uZ: cuánto se acercó la cámara, uW: paso de la tarjeta a la película, uN: los puntos se funden, uV: medio ancho visible
const float HW=.52, SP=1.1; 
#define CAM vec3(0.,.20,-.55+uZ)
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
vec3 ray(vec2 p){ vec3 d=normalize(vec3(p.x,p.y-uY,uF)); float a=uP.x*.05,c=cos(a),s=sin(a); return vec3(d.x*c+d.z*s,d.y,d.z*c-d.x*s); }
float cyl(vec3 q,vec3 d){ float a=dot(d.xz,d.xz),b=dot(q.xz,d.xz),e=dot(q.xz,q.xz)-1.; return (-b+sqrt(max(b*b-a*e,0.)))/a; }
vec3 card(vec2 w,float lod){                      // lo que dibuja k2: rojo = luz blanca, verde = campo de color
  vec2 uv=vec2((w.x+SP)/(2.*SP),w.y/HW); vec2 t=textureLod(uC,uv,lod).rg*step(abs(w.x),SP);
  vec2 q=vec2(w.x*2.1,w.y*3.2); float f=n(q+vec2(uT*.22,-uT*.10)+n(q*1.7-uT*.16)*1.5), g=n(q*2.3+f*2.-uT*.2);
  vec3 c=mix(vec3(.0,.16,.13),vec3(.02,.62,.34),smoothstep(.15,.55,f)); c=mix(c,vec3(.70,1.,.62),smoothstep(.50,.88,f*.7+g*.42)); 
  return (c*t.y*t.y*1.25+vec3(1.,1.,.97)*t.x*1.15);
}
vec3 reel(vec2 w,float lod){ vec2 d=w-vec2(0.,HW*.5); float k=max(2.*uV,HW*16./9.); vec2 uv=.5+d/vec2(k,k*9./16.); return pow(textureLod(uM,clamp(uv,.004,.996),lod+.9*(1.-uN)).rgb,vec3(1.8))*1.25; }
vec3 lit(vec2 w,float lod){ vec3 c=vec3(0.); if(uW<1.) c=card(w,lod); if(uW>0.) c=mix(c,reel(w,lod)*step(abs(w.x),SP),smoothstep(0.,.10,uW*1.5-abs(w.x)*.9-.10*w.y/HW)); return c; }   // la película entra desde el centro
void main(){
  vec2 p=(gl_FragCoord.xy-.5*uR)/uR.y; vec3 d=ray(p), col=vec3(.012,.020,.017); float tw=cyl(CAM,d), tf=d.y<0.?-CAM.y/d.y:1e9;
  vec3 pd=ray(vec2(uP.x*uR.x/uR.y,uP.y)*.5); float pt=cyl(CAM,pd); vec3 ph=CAM+pd*pt; vec2 pw=vec2(atan(ph.x,ph.z),ph.y);
  if(tw<tf){ vec3 q=CAM+d*tw; vec2 w=vec2(atan(q.x,q.z),q.y);
    if(w.y<HW&&abs(w.x)<SP){ vec2 id=floor(w/uS)+.5, f=w/uS-id, wc=id*uS; 
      vec2 dl=wc-pw; float m=exp(-dot(dl,dl)*70.)*uH, on=smoothstep(0.,.25,uK*2.3-abs(wc.x)*1.1-h(id)*.35);
      vec3 e=lit(wc,1.); if(uN>0.) e=mix(e,lit(w,0.),uN*uN); if(uW>0.&&uW<1.){ float s=uW*1.5-abs(wc.x)*.9-h(id)*.16; e=s>.02?mix(reel(wc,1.),reel(w,0.),uN*uN):card(wc,1.); e=e*smoothstep(0.,.05,abs(s-.02))+vec3(.55,1.,.72)*exp(-abs(s-.02)*42.)*.45; }   // cada LED se da vuelta en su momento
      e*=on; e+=vec3(.55,1.,.72)*m*.5*(.4+.6*h(id+floor(uT*9.))); float L=clamp(max(e.r,max(e.g,e.b)),0.,1.), aa=tw/(uF*uR.y)/uS, r=mix(.17+.27*sqrt(L),.95,uN*uN);
      float dt=smoothstep(r+aa*.75,r-aa*.75,length(f)); col=vec3(.010,.016,.014)+dt*(e*1.45+vec3(.030,.042,.037)*(1.-uN)); col+=lit(w,4.5)*.16*on; col*=1.-.55*smoothstep(.55,1.05,abs(w.x))*(1.-uN); 
      vec2 sm=abs(fract(w/(uS*12.5))-.5); col*=1.-.35*(1.-uN)*smoothstep(.5-.06,.5,max(sm.x,sm.y));       // juntas entre paneles
    } else { float a=max(w.y-HW,0.); col+=lit(vec2(w.x,HW*.8),6.)*exp(-a*9.)*.20*uK; }
  } else { vec3 q=CAM+d*tf; vec3 rd=vec3(d.x,-d.y,d.z); float t2=cyl(q,rd); vec3 e=q+rd*t2; vec2 w=vec2(atan(e.x,e.z),e.y); float fr=mix(.05,.62,pow(1.-abs(d.y),5.));
    vec3 s=vec3(0.); for(int i=0;i<6;i++){ float j=(float(i)+h(gl_FragCoord.xy+float(i)*7.))/6.; s+=lit(vec2(w.x+(h(gl_FragCoord.yx+float(i))-.5)*.03*(.2+t2),clamp(w.y+(j-.5)*.34*t2,.02,HW-.02)),2.+t2*2.5)*step(w.y-.10,HW); }
    float edge=exp(-t2*1.35); col+=s/6.*fr*(.55*edge+.18)*1.25*uK; col+=lit(vec2(w.x,HW*.5),7.)*exp(-t2*2.6)*.16*uK; }
  col=1.-exp(-col*1.55); col=pow(col,vec3(.86)); col+=(h(gl_FragCoord.xy+fract(uT)*53.)-.5)*.016; o=vec4(clamp(col,0.,1.),1.);
}`;
let u; if (gl) { const P = gl.createProgram(), sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x)); return x; }; gl.attachShader(P, sh(gl.VERTEX_SHADER, '#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}')); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(P); gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); u = Object.fromEntries(['uR', 'uP', 'uT', 'uK', 'uF', 'uY', 'uS', 'uH', 'uZ', 'uW', 'uN', 'uV', 'uC', 'uM'].map(n => [n, gl.getUniformLocation(P, n)]));
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); [1, 0].forEach(i => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([4, 10, 8, 255])); gl.generateMipmap(gl.TEXTURE_2D); for (const [k, x] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, x); }); gl.uniform1i(u.uC, 0); gl.uniform1i(u.uM, 1); }
cv.addEventListener('webglcontextlost', e => { e.preventDefault(); cv.style.visibility = 'hidden'; }); cv.addEventListener('webglcontextrestored', () => location.reload());   // si el sistema apaga el lienzo, la página se rearma
const flat = still || !gl; if (!flat) root.classList.add('trip');

/* La película de la pared es la misma que después queda a pantalla completa */
const v = $('v'), show2 = $('show'), hero = $('hero'), bar = $('top'), copy = $('copy'), reel = $('reel'), over = $('over'), player = $('player'), seg = (x, a, b) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); }; let shot = -1, P = 0, wave = 0, melt = 0, zoom = 0, half = 1;
const upload = s => { gl.activeTexture(gl.TEXTURE1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, s); gl.generateMipmap(gl.TEXTURE_2D); gl.activeTexture(gl.TEXTURE0); }; if (!flat) { const im = new Image(); im.onload = () => { if (shot < 0) upload(im); }; im.src = v.poster; }
let F = 1.45, Y = .07, S = .0105, px = 0, py = 0, sx = 0, sy = 0, hov = 0, hand = 0, born = 0, T = 0, last = 0;
const size = () => { const W = cv.clientWidth, H = cv.clientHeight, d = Math.min(devicePixelRatio || 1, 1.75); cv.width = W * d; cv.height = H * d; if (gl) gl.viewport(0, 0, cv.width, cv.height); const a = W / H; small = a < .9; F = small ? .98 : 1.45; Y = small ? .115 : .075; S = small ? .0072 : .0105;
  const X = a / 2 / F, A = X * X + 1, t = (.55 + Math.sqrt(.3025 + A * (1 - .3025))) / A, th = Math.min(SPAN, Math.atan2(X * t, t - .55)); vis = Math.min(CW, th / SPAN * CW) * .94; half = Math.min(SPAN, th * .99); if (still) draw(0); };
addEventListener('pointermove', e => { px = e.clientX / innerWidth * 2 - 1; py = 1 - e.clientY / innerHeight * 2; hand = performance.now(); }, { passive: true });
function draw(now) {
  const dt = Math.min(.1, Math.max(0, now - last) / 1000), q = 1 - Math.exp(-dt * 7); last = now; sx += (px - sx) * q; sy += (py - sy) * q; hov += ((hand && now - hand < 2500 ? 1 : 0) - hov) * (1 - Math.exp(-dt * 3)); if (born) T += dt;
  if (!flat) {
    const vh = innerHeight, g = scrollY / vh; P += (g - P) * (1 - Math.exp(-dt * 9)); if (Math.abs(g - P) < .0006) P = g; const stage = P < show2.offsetHeight / vh;
    const o = cl(1 - P / .4); [...copy.children].forEach(e => { if (root.classList.contains('logo-in')) { e.style.transition = P > 0 ? 'none' : ''; e.style.opacity = P > 0 ? o : ''; } }); copy.style.visibility = o ? '' : 'hidden'; bar.classList.toggle('solid', P > .4);
    wave = cl((P - .15) / .85); melt = cl((P - 1.0) / .75); const near = cl((P - .2) / 1.6); zoom = .74 * near * near * (3 - 2 * near); const f = seg(P, 1.62, 1.95); reel.style.opacity = f; reel.style.visibility = f ? 'visible' : 'hidden'; hero.style.visibility = f >= 1 ? 'hidden' : ''; over.classList.toggle('on', P > 1.9 && P < 2.95); reel.classList.toggle('dim', P > 1.9);
    const run = P > .02 && stage && !player.open; if (run && v.paused) v.play().catch(() => {}); else if (!run && !v.paused) v.pause(); if (v.readyState >= 2 && v.currentTime !== shot && wave > 0 && f < 1) { shot = v.currentTime; upload(v); }
    piece(dt, now); if (f >= 1 || !stage) return;
  }
  show(still ? 5.4 : T); if (!gl) return;
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, k2); gl.generateMipmap(gl.TEXTURE_2D);
  gl.uniform2f(u.uR, cv.width, cv.height); gl.uniform2f(u.uP, sx, sy); gl.uniform1f(u.uT, still ? 4 : now / 1000); gl.uniform1f(u.uK, still ? 1 : born ? cl((now - born) / 1100) : 0); gl.uniform1f(u.uF, F); gl.uniform1f(u.uY, Y); gl.uniform1f(u.uS, S); gl.uniform1f(u.uH, still ? 0 : hov); gl.uniform1f(u.uZ, zoom); gl.uniform1f(u.uW, wave); gl.uniform1f(u.uN, melt); gl.uniform1f(u.uV, half); gl.drawArrays(gl.TRIANGLES, 0, 3);
}
size(); addEventListener('resize', () => { size(); M?.size(); });
if (!still) requestAnimationFrame(function loop(n) { requestAnimationFrame(loop); if (!document.hidden) draw(n); });
Loader({ ready: document.fonts.load('600 100px "Host Grotesk"'), onReveal() { born = performance.now(); T = 0; size(); } });

/* ---------- La pieza: se elige una parte y gira para mostrarla; se puede arrastrar ---------- */
$('year').textContent = '© ' + new Date().getFullYear() + ' Aeronym';
const k = $('k'), view = $('view'), view2 = $('view2'), M = Mark(k, { lights: [[.30, 1, .62], [.95, 1, .97], [.62, 1, .40]], scale: 1.5 }), tape = Object.assign(document.createElement('video'), { muted: true, loop: true, playsInline: true, preload: 'none' }), hostK = el => { if (k.parentNode !== el) { el.append(k); M.size(); } };
let pick = 0, L3 = [1, 1, 1], U3 = [0, 0, 0], A3 = [0, 0, 0], g2 = .006, yaw = -.5, turn = 0, spun = 0, drag = null, wide = 0;
const opts = all('.opt'), choose = i => { pick = i; spun = 0; opts.forEach((o, n) => { o.classList.toggle('on', n === i); o.firstElementChild.setAttribute('aria-expanded', n === i); }); if (still) pose(0); }; opts.forEach((o, i) => o.firstElementChild.onclick = () => choose(i));
const near = el => { const r = el.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; };
function pose(dt, now = 0) {
  const e = dt ? 1 - Math.exp(-dt * 4.2) : 1, last = k.parentNode === view2, J = last ? [1, 1, 1] : [0, 1, 2].map(n => +(n === pick)); const W2 = k.clientWidth / k.clientHeight;
  J.forEach((on, n) => { L3[n] += ((on ? 1.1 : .13) - L3[n]) * e; U3[n] += ((!last && on ? (n ? .38 : .10) : 0) - U3[n]) * e; A3[n] += ((!last && on ? 1 : 0) - A3[n]) * e; }); U3 = U3.map(n => n < .0005 ? 0 : n); g2 += ((last ? .006 : .30) - g2) * e; yaw += ((last ? -.56 : [-.50, -.66, -.80][pick]) - yaw) * e; if (!drag) spun *= Math.exp(-dt * .8); turn += ((drag ? drag.to : spun) - turn) * (dt ? 1 - Math.exp(-dt * 10) : 1); wide += ((!last && W2 > 1.3 ? .20 * W2 : 0) - wide) * e;
  M.draw({ dist: 6.4, zoom: Math.min(last ? 2.2 : 2.25, 2.15 * W2), yaw: yaw + turn + Math.sin(now / 2900) * .05 + sx * .06, pitch: .22 - sy * .05, x: wide, y: last ? .01 : -.05, gap: g2, lit: L3, up: U3, face: A3, key: 1.25, sweep: .46 });
}
function piece(dt, now) { if (!M) return; const a = near(view), b = near(view2), run = a && !player.open; if (run && tape.paused) { if (!tape.src) tape.src = 'films/eventos-pde-clip.mp4'; tape.play().catch(() => {}); } else if (!run && !tape.paused) tape.pause(); if (!a && !b) return; hostK(b && !a || b && view2.getBoundingClientRect().top < innerHeight * .6 ? view2 : view); M.pace(dt); if (a) M.film(tape); pose(dt, now); }
for (const w of [view, view2]) { w.addEventListener('pointerdown', e => { drag = { x: e.clientX, at: turn, to: turn }; w.setPointerCapture(e.pointerId); }); w.addEventListener('pointermove', e => { if (drag) drag.to = cl(drag.at + (e.clientX - drag.x) * .008, -2.4, 2.4); }); for (const n of ['pointerup', 'pointercancel']) w.addEventListener(n, () => { if (drag) { spun = drag.to; drag = null; } }); }
if (M) { M.size(); const im = new Image(); im.onload = () => { if (tape.readyState < 2) M.still(im); if (still) pose(0); }; im.src = 'films/eventos-pde-clip.jpg'; if (flat) view2.remove(); } else all('.view').forEach(e => e.remove());

/* ---------- Películas ---------- */
const film = $('film'), ease = still ? 'auto' : 'smooth'; $('shut').onclick = () => player.close(); all('[data-play]').forEach(b => b.onclick = () => { film.src = 'films/' + b.dataset.play + '.mp4'; player.showModal(); film.play().catch(() => {}); }); player.addEventListener('close', () => { film.pause(); film.removeAttribute('src'); film.load(); });
if (!still) { const run = new IntersectionObserver(L => L.forEach(({ target: w, isIntersecting: on }) => { if (on) { w.src ||= w.dataset.src; w.play().catch(() => {}); } else if (!w.paused) w.pause(); }), { threshold: .25 }); all('.card video').forEach(w => run.observe(w)); }
if (!flat) { const eye = new IntersectionObserver(L => L.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); eye.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' }); all('.up').forEach(e => eye.observe(e));
  const p = document.querySelector('.lit'), W = p.textContent.trim().split(/\s+/).map(t => Object.assign(document.createElement('span'), { textContent: t })); p.replaceChildren(...W.flatMap((s, i) => i ? [' ', s] : [s]));
  const glow = () => { const r = p.getBoundingClientRect(), h = innerHeight; if (r.bottom < -100 || r.top > h + 100) return; const q = (h * .84 - r.top) / (r.height + h * .24); W.forEach((s, i) => s.style.opacity = .2 + .8 * cl(q * (W.length + 4) - i)); }; addEventListener('scroll', glow, { passive: true }); addEventListener('resize', glow); glow(); }
else root.classList.add('flat');

/* ---------- Pedido ---------- */
const tell = (t = '', err = false) => { $('say').textContent = t; $('say').className = err ? 'err' : ''; }, chips = all('[data-need]'), press = (b, on) => b.setAttribute('aria-pressed', on), picked = () => chips.filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.dataset.need);
['n', 'm'].forEach(i => $(i).addEventListener('input', () => { $(i).removeAttribute('aria-invalid'); tell(); }));
chips.forEach(b => b.onclick = () => { press(b, b.getAttribute('aria-pressed') !== 'true'); tell(); });
$('f').addEventListener('submit', e => {
  e.preventDefault(); const name = $('n').value.trim(), mail = $('m').value.trim(), miss = (t, el, mark) => { tell(t, true); if (mark) el.setAttribute('aria-invalid', 'true'); el.focus(); };
  if (!name) return miss('Add the name of your startup.', $('n'), true); if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) return miss('Add an email we can reply to.', $('m'), true); if (!picked().length) return miss('Choose what you need.', chips[0]);
  if (!CALENDAR) return tell('Our calendar is not connected yet, so nothing has been sent.');
  const u = new URL(CALENDAR), note = 'Startup: ' + name + '\nNeeds: ' + picked().join(', '); u.searchParams.set('name', name); u.searchParams.set('email', mail); u.searchParams.set(/calendly/.test(u.host) ? 'a1' : 'notes', note); window.open(u, '_blank', 'noopener'); tell('The calendar is open in a new tab, already filled in.');
});
})();
