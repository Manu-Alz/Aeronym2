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
/* Los otros dos momentos de la pared: la cuenta regresiva y el nombre de la persona */
const digit = (n, e, k) => { c.textBaseline = 'alphabetic'; const i = 3 - n; bg(i * 26 + 14); c.fillStyle = G(120 + i * 26); c.beginPath(); c.moveTo(CW / 2, CH / 2); c.arc(CW / 2, CH / 2, CW, -Math.PI / 2, -Math.PI / 2 + k * Math.PI * 2); c.fill(); say(String(n), (1 - out(e * 1.6)) * CH * .9, 'rgb(255,0,0)'); };
const title = (s, e) => { c.textBaseline = 'alphabetic'; bg(255); say(s, (1 - out(e * 1.6)) * CH, '#000', .8); };
const gl = cv.getContext('webgl2', { antialias: false, alpha: true });
const FS = `#version 300 es
precision highp float; out vec4 o; uniform vec2 uR,uP; uniform float uT,uK,uF,uY,uS,uH,uZ,uA,uB,uW,uV; uniform sampler2D uC,uM;   // uZ: cuánto se acercó la cámara, uA y uB: qué se ve antes y después, uW: avance del cambio, uV: medio ancho visible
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
/* La misma película en tres formas. c: centro del recorte, s: tamaño en la pared (la proporción se respeta) */
vec3 cut(vec2 d,vec2 s,vec2 c,float z,float lod){ float k=max(s.x,s.y*16./9.)/z; vec2 uv=c+d/vec2(k,k*9./16.); return pow(textureLod(uM,clamp(uv,.004,.996),lod+.9+log2(z)).rgb,vec3(1.8))*1.25; }
float ez(float t){ t=clamp(t,0.,1.); return t*t*(3.-2.*t); }
vec3 reel(vec2 w,float lod){ return cut(w-vec2(0.,HW*.5),vec2(2.*uV,HW),vec2(.5),1.,lod); }
vec3 page(vec2 w,float lod){                      // un sitio que se recorre: una franja entera, dos mitades, tres columnas
  float W=2.*uV, y=(HW-w.y)/HW+uT*.10, P=2.05, r=mod(y,P), id=floor(y/P), top, hh, n, g=.026; if(r<.86){top=0.;hh=.86;n=1.;} else if(r<1.50){top=.86;hh=.64;n=2.;} else {top=1.50;hh=.55;n=3.;}
  float cw=W/n, x=w.x+uV, k=floor(x/cw); vec2 sz=vec2(cw,hh*HW)-g, d=vec2(x-(k+.5)*cw,(top+hh*.5-r)*HW); float in_=step(abs(d.x),sz.x*.5)*step(abs(d.y),sz.y*.5);
  vec2 c=n<1.5?vec2(.5):vec2(.32+.36*fract(k*.5+id*.37),.5+.12*sin(k*2.+n)); return mix(vec3(.07,.24,.16),cut(d,sz,c,n<1.5?1.:1.35,lod)+vec3(.01,.02,.016),in_); }
vec3 feed(vec2 w,float lod){                      // avisos verticales que pasan de a uno, como en un celular
  float g=.022, sw=HW*9./16., k=floor(w.x/(sw+g)+.5), t=uT*.42+h(vec2(k,3.))*2., y=w.y/HW+floor(t)+ez((fract(t)-.55)/.45), id=floor(y); vec2 sz=vec2(sw,HW-g), d=vec2(w.x-k*(sw+g),(fract(y)-.5)*HW);
  float in_=step(abs(d.x),sz.x*.5)*step(abs(d.y),sz.y*.5); return cut(d,sz,vec2(.17+.66*fract(k*.38+id*.55+.12),.5),1.,lod)*in_; }
vec3 pick(float m,vec2 w,float lod){ return m<.5?card(w,lod):(m<1.5?reel(w,lod):(m<2.5?page(w,lod):feed(w,lod)))*step(abs(w.x),SP); }
float turn(vec2 w){ return smoothstep(0.,.10,uW*1.5-abs(w.x)*.9-.10*w.y/HW); }                                // el cambio sale del centro
vec3 lit(vec2 w,float lod){ if(uW<=0.) return pick(uA,w,lod); if(uW>=1.) return pick(uB,w,lod); return mix(pick(uA,w,lod),pick(uB,w,lod),turn(w)); }
void main(){
  vec2 p=(gl_FragCoord.xy-.5*uR)/uR.y; vec3 d=ray(p), col=vec3(.012,.020,.017); float tw=cyl(CAM,d), tf=d.y<0.?-CAM.y/d.y:1e9;
  vec3 pd=ray(vec2(uP.x*uR.x/uR.y,uP.y)*.5); float pt=cyl(CAM,pd); vec3 ph=CAM+pd*pt; vec2 pw=vec2(atan(ph.x,ph.z),ph.y);
  if(tw<tf){ vec3 q=CAM+d*tw; vec2 w=vec2(atan(q.x,q.z),q.y);
    if(w.y<HW&&abs(w.x)<SP){ vec2 id=floor(w/uS)+.5, f=w/uS-id, wc=id*uS; 
      vec2 dl=wc-pw; float m=exp(-dot(dl,dl)*70.)*uH, on=smoothstep(0.,.25,uK*2.3-abs(wc.x)*1.1-h(id)*.35);
      vec3 e; if(uW<=0.||uW>=1.) e=lit(wc,1.); else { float s=uW*1.5-abs(wc.x)*.9-h(id)*.16; e=s>.02?pick(uB,wc,1.):pick(uA,wc,1.); e=e*smoothstep(0.,.05,abs(s-.02))+vec3(.55,1.,.72)*exp(-abs(s-.02)*42.)*.55; }   // cada LED se da vuelta en su momento
      e*=on; e+=vec3(.55,1.,.72)*m*.5*(.4+.6*h(id+floor(uT*9.))); float L=clamp(max(e.r,max(e.g,e.b)),0.,1.), aa=tw/(uF*uR.y)/uS, r=.17+.27*sqrt(L);
      float dt=smoothstep(r+aa*.75,r-aa*.75,length(f)); col=vec3(.010,.016,.014)+dt*(e*1.45+vec3(.030,.042,.037)); col+=lit(w,4.5)*.16*on; col*=1.-.55*smoothstep(.55,1.05,abs(w.x)); 
      vec2 sm=abs(fract(w/(uS*12.5))-.5); col*=1.-.35*smoothstep(.5-.06,.5,max(sm.x,sm.y));       // juntas entre paneles
    } else { float a=max(w.y-HW,0.); col+=lit(vec2(w.x,HW*.8),6.)*exp(-a*9.)*.20*uK; }
  } else { vec3 q=CAM+d*tf; vec3 rd=vec3(d.x,-d.y,d.z); float t2=cyl(q,rd); vec3 e=q+rd*t2; vec2 w=vec2(atan(e.x,e.z),e.y); float fr=mix(.05,.62,pow(1.-abs(d.y),5.));
    vec3 s=vec3(0.); for(int i=0;i<6;i++){ float j=(float(i)+h(gl_FragCoord.xy+float(i)*7.))/6.; s+=lit(vec2(w.x+(h(gl_FragCoord.yx+float(i))-.5)*.03*(.2+t2),clamp(w.y+(j-.5)*.34*t2,.02,HW-.02)),2.+t2*2.5)*step(w.y-.10,HW); }
    float edge=exp(-t2*1.35); col+=s/6.*fr*(.55*edge+.18)*1.25*uK; col+=lit(vec2(w.x,HW*.5),7.)*exp(-t2*2.6)*.16*uK; }
  col=1.-exp(-col*1.55); col=pow(col,vec3(.86)); col+=(h(gl_FragCoord.xy+fract(uT)*53.)-.5)*.016; o=vec4(clamp(col,0.,1.),1.);
}`;
let u; if (gl) { const P = gl.createProgram(), sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x)); return x; }; gl.attachShader(P, sh(gl.VERTEX_SHADER, '#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}')); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(P); gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); u = Object.fromEntries(['uR', 'uP', 'uT', 'uK', 'uF', 'uY', 'uS', 'uH', 'uZ', 'uA', 'uB', 'uW', 'uV', 'uC', 'uM'].map(n => [n, gl.getUniformLocation(P, n)]));
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); [1, 0].forEach(i => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([4, 10, 8, 255])); gl.generateMipmap(gl.TEXTURE_2D); for (const [k, x] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, x); }); gl.uniform1i(u.uC, 0); gl.uniform1i(u.uM, 1); }
cv.addEventListener('webglcontextlost', e => e.preventDefault()); cv.addEventListener('webglcontextrestored', () => location.reload());   // si el sistema apaga el lienzo, la página se rearma
const flat = still || !gl; if (!flat) root.classList.add('trip');

/* La película de la pared: un video sin sonido que solo corre mientras se ve */
const tape = Object.assign(document.createElement('video'), { muted: true, loop: true, playsInline: true, preload: 'none' }); let shot = -1; { const m = new Image(); m.onload = () => { if (shot < 0) upload(m); }; if (!flat) m.src = 'films/eventos-pde-clip.jpg'; }
const upload = s => { gl.activeTexture(gl.TEXTURE1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, s); gl.generateMipmap(gl.TEXTURE_2D); gl.activeTexture(gl.TEXTURE0); };

/* Un solo lienzo para toda la página: la pared se muda a la sección que la necesita */
const hero = $('hero'), count = $('count'), end = $('contact'), bar = $('top'), copy = $('copy'), svc = all('.svc'), step = all('.step'), host = el => { if (cv.parentNode !== el) { el.prepend(cv); size(); } };
let place = hero, cue = -1, turn3 = -1, mA = 0, mB = 0, wave = 1, zoom = 0, half = 1, dt3 = 0, pie = 0, name = '', dtN = 9, y0 = 0;
const light = (L, i) => L.forEach((el, k) => { const was = el.classList.contains('on'); el.classList.toggle('on', k === i); el.classList.toggle('bye', was && k !== i); if (k === i || (k !== i && !was && !el.classList.contains('bye'))) el.classList.remove('bye'); el.classList.toggle('wait', k > i && !was); });
const mode = m => { if (m === mB) return; if (wave >= .5) mA = mB; mB = m; wave = 0; };
function where() {
  const vh = innerHeight, y = scrollY, a = $('show').getBoundingClientRect(), b = $('process').getBoundingClientRect(), z = end.getBoundingClientRect();
  place = z.top < vh ? end : b.top < vh && b.bottom > 0 ? count : a.bottom > 0 ? hero : null;
  if (place === hero) { const s = -a.top / vh, i = s < .32 ? -1 : s < 1.75 ? 0 : s < 2.95 ? 1 : 2; if (i !== cue) { cue = i; copy.classList.toggle('on', i < 0); light(svc, i); mode(i + 1); } }
  if (place === count) { const s = cl(-b.top / (b.height - vh)) * 2.999, i = b.top > vh * .45 ? -1 : Math.floor(s); pie = s % 1; if (i !== turn3) { turn3 = i; dt3 = 0; light(step, i); } }
  const over = place && (place === hero ? a.bottom > vh * .1 : true); bar.classList.toggle('solid', !over); bar.classList.toggle('over', !!over && !(place === hero && cue < 0)); if (Math.abs(y - y0) > 6) { bar.classList.toggle('away', !over && y > y0); y0 = y; }
}
let F = 1.45, Y = .07, S = .0105, px = 0, py = 0, sx = 0, sy = 0, hov = 0, hand = 0, born = 0, T = 0, last = 0;
const size = () => { const W = cv.clientWidth, H = cv.clientHeight, d = Math.min(devicePixelRatio || 1, 1.75); cv.width = W * d; cv.height = H * d; if (gl) gl.viewport(0, 0, cv.width, cv.height); const a = W / H; small = a < .9; F = small ? .98 : 1.45; Y = small ? .115 : .075; S = small ? .0072 : .0105;
  const X = a / 2 / F, A = X * X + 1, t = (.55 + Math.sqrt(.3025 + A * (1 - .3025))) / A, th = Math.min(SPAN, Math.atan2(X * t, t - .55)); vis = Math.min(CW, th / SPAN * CW) * .94; half = Math.min(SPAN, th * .99); if (still) draw(0); };
addEventListener('pointermove', e => { px = e.clientX / innerWidth * 2 - 1; py = 1 - e.clientY / innerHeight * 2; hand = performance.now(); }, { passive: true });
function draw(now) {
  const dt = Math.min(.1, Math.max(0, now - last) / 1000), q = 1 - Math.exp(-dt * 7); last = now; sx += (px - sx) * q; sy += (py - sy) * q; hov += ((hand && now - hand < 2500 ? 1 : 0) - hov) * (1 - Math.exp(-dt * 3)); if (born) T += dt;
  if (!flat) { where(); if (!place) { if (!tape.paused) tape.pause(); return; } host(place); const run = place === hero && scrollY > 0; if (run && tape.paused) { if (!tape.src) tape.src = 'films/eventos-pde-clip.mp4'; tape.play().catch(() => {}); } else if (!run && !tape.paused) tape.pause(); if (tape.readyState >= 2 && tape.currentTime !== shot && place === hero && (mA || mB)) { shot = tape.currentTime; upload(tape); }
    wave = Math.min(1, wave + dt / 1.25); zoom += ((place === hero && cue >= 0 ? .27 : place === count ? .16 : 0) - zoom) * (1 - Math.exp(-dt * 1.9)); }
  dt3 += dt; dtN += dt;
  if (cv.parentNode === count) digit(3 - Math.max(0, turn3), dt3, pie); else if (cv.parentNode === end) title(name || 'Your name', dtN); else show(still ? 5.4 : T); if (!gl) return;
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, k2); gl.generateMipmap(gl.TEXTURE_2D);
  gl.uniform2f(u.uR, cv.width, cv.height); gl.uniform2f(u.uP, sx, sy); gl.uniform1f(u.uT, still ? 4 : now / 1000); gl.uniform1f(u.uK, still ? 1 : born ? cl((now - born) / 1100) : 0); gl.uniform1f(u.uF, F); gl.uniform1f(u.uY, Y); gl.uniform1f(u.uS, S); gl.uniform1f(u.uH, still ? 0 : hov); const inHero = cv.parentNode === hero; gl.uniform1f(u.uZ, zoom); gl.uniform1f(u.uA, inHero ? mA : 0); gl.uniform1f(u.uB, inHero ? mB : 0); gl.uniform1f(u.uW, wave); gl.uniform1f(u.uV, half); gl.drawArrays(gl.TRIANGLES, 0, 3);
}
size(); addEventListener('resize', size);
if (!still) requestAnimationFrame(function loop(n) { requestAnimationFrame(loop); if (!document.hidden) draw(n); });
Loader({ ready: document.fonts.load('600 100px "Host Grotesk"'), onReveal() { born = performance.now(); T = 0; size(); } });

/* ---------- Cartelera ---------- */
$('year').textContent = '© ' + new Date().getFullYear() + ' Aeronym';
const rail = $('rail'), slides = [...rail.children], vid = i => slides[i].querySelector('video'), ease = still ? 'auto' : 'smooth'; let act = -1, seen = false, loud = false, full = 0;
const goTo = i => { const s = slides[i]; if (s) rail.scrollTo({ left: s.offsetLeft - (rail.clientWidth - s.offsetWidth) / 2, behavior: ease }); };
const sync = () => { slides.forEach((s, i) => { const v = vid(i); if (i === act && seen && (!still || loud)) { v.muted = !(loud && 'sound' in s.dataset); v.play().catch(() => {}); } else if (!v.paused) v.pause(); }); const has = act >= 0 && 'sound' in slides[act].dataset; $('sound').disabled = !has; $('sound').textContent = !has ? 'No sound' : loud ? 'Turn sound off' : 'Turn sound on'; $('sound').setAttribute('aria-pressed', loud && has); };
const choose = i => { if (i === act) return; act = i; clearTimeout(full); slides.forEach((s, k) => { s.classList.toggle('on', k === i); s.classList.remove('full'); if (k !== i) { const v = vid(k); if (v.currentTime) { v.pause(); v.load(); } } }); full = setTimeout(() => slides[i].classList.add('full'), 950); $('fn').textContent = slides[i].dataset.name; $('fk').textContent = slides[i].dataset.kind; $('prev').disabled = i === 0; $('nextf').disabled = i === slides.length - 1; sync(); };
const near = () => { const m = rail.scrollLeft + rail.clientWidth / 2; let b = 0, d = 1e9; slides.forEach((s, i) => { const e = Math.abs(s.offsetLeft + s.offsetWidth / 2 - m); if (e < d) { d = e; b = i; } }); choose(b); };
rail.addEventListener('scroll', near, { passive: true }); near(); slides.forEach((s, i) => { s.firstElementChild.onclick = () => goTo(i); vid(i).addEventListener('ended', () => i < slides.length - 1 ? goTo(i + 1) : goTo(0)); });
$('prev').onclick = () => goTo(act - 1); $('nextf').onclick = () => goTo(act + 1); $('sound').onclick = () => { loud = !loud; sync(); };
rail.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); goTo(act + d); } });
new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); }, { threshold: .35 }).observe(rail); document.addEventListener('visibilitychange', () => { if (document.hidden) act >= 0 && vid(act).pause(); else sync(); });
if (!flat) { const eye = new IntersectionObserver(L => L.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); eye.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' }); all('.up').forEach(e => eye.observe(e)); }
else if (gl) new IntersectionObserver(([e]) => { host(e.isIntersecting ? end : hero); draw(0); }, { threshold: .3 }).observe(end);

/* ---------- Pedido ---------- */
const tell = (t = '', err = false) => { $('say').textContent = t; $('say').className = err ? 'err' : ''; }, chips = all('[data-need]'), press = (b, on) => b.setAttribute('aria-pressed', on), picked = () => chips.filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.dataset.need);
$('n').addEventListener('input', () => { const was = name; name = $('n').value.trim().replace(/\s+/g, ' '); if (!was !== !name) dtN = 0; $('n').removeAttribute('aria-invalid'); tell(); if (still) draw(0); }); $('m').addEventListener('input', () => { $('m').removeAttribute('aria-invalid'); tell(); });
chips.forEach(b => b.onclick = () => { press(b, b.getAttribute('aria-pressed') !== 'true'); tell(); });
all('[data-pack]').forEach(b => b.onclick = () => { const L = b.dataset.pack.split(','); chips.forEach(x => press(x, L.includes(x.dataset.need))); end.scrollIntoView({ behavior: ease }); $('n').focus({ preventScroll: true }); });
$('f').addEventListener('submit', e => {
  e.preventDefault(); const mail = $('m').value.trim(), miss = (t, el, mark) => { tell(t, true); if (mark) el.setAttribute('aria-invalid', 'true'); el.focus(); };
  if (!name) return miss('Add the name of your startup.', $('n'), true); if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) return miss('Add an email we can reply to.', $('m'), true); if (!picked().length) return miss('Choose what you need.', chips[0]);
  dtN = 0; if (!CALENDAR) return tell('Our calendar is not connected yet, so nothing has been sent.');
  const u = new URL(CALENDAR), note = 'Startup: ' + name + '\nNeeds: ' + picked().join(', '); u.searchParams.set('name', name); u.searchParams.set('email', mail); u.searchParams.set(/calendly/.test(u.host) ? 'a1' : 'notes', note); window.open(u, '_blank', 'noopener'); tell('The calendar is open in a new tab, already filled in.');
});
})();
