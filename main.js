(() => {
const cv = document.getElementById('c'), still = matchMedia('(prefers-reduced-motion: reduce)').matches, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), out = t => 1 - (1 - cl(t)) ** 4, io = t => { t = cl(t); return t < .5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2; };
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
const gl = cv.getContext('webgl2', { antialias: false, alpha: false });
const FS = `#version 300 es
precision highp float; out vec4 o; uniform vec2 uR,uP; uniform float uT,uK,uF,uY,uS,uH; uniform sampler2D uC;
const float HW=.52, SP=1.1; const vec3 CAM=vec3(0.,.20,-.55);
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
vec3 ray(vec2 p){ vec3 d=normalize(vec3(p.x,p.y-uY,uF)); float a=uP.x*.05,c=cos(a),s=sin(a); return vec3(d.x*c+d.z*s,d.y,d.z*c-d.x*s); }
float cyl(vec3 q,vec3 d){ float a=dot(d.xz,d.xz),b=dot(q.xz,d.xz),e=dot(q.xz,q.xz)-1.; return (-b+sqrt(max(b*b-a*e,0.)))/a; }
vec3 lit(vec2 w,float lod){                       // luz que emite la pantalla en ese punto (ángulo, altura)
  vec2 uv=vec2((w.x+SP)/(2.*SP),w.y/HW); vec2 t=textureLod(uC,uv,lod).rg*step(abs(w.x),SP);
  vec2 q=vec2(w.x*2.1,w.y*3.2); float f=n(q+vec2(uT*.22,-uT*.10)+n(q*1.7-uT*.16)*1.5), g=n(q*2.3+f*2.-uT*.2);
  vec3 c=mix(vec3(.0,.16,.13),vec3(.02,.62,.34),smoothstep(.15,.55,f)); c=mix(c,vec3(.70,1.,.62),smoothstep(.50,.88,f*.7+g*.42)); 
  return (c*t.y*t.y*1.25+vec3(1.,1.,.97)*t.x*1.15);
}
void main(){
  vec2 p=(gl_FragCoord.xy-.5*uR)/uR.y; vec3 d=ray(p), col=vec3(.012,.020,.017); float tw=cyl(CAM,d), tf=d.y<0.?-CAM.y/d.y:1e9;
  vec3 pd=ray(vec2(uP.x*uR.x/uR.y,uP.y)*.5); float pt=cyl(CAM,pd); vec3 ph=CAM+pd*pt; vec2 pw=vec2(atan(ph.x,ph.z),ph.y);
  if(tw<tf){ vec3 q=CAM+d*tw; vec2 w=vec2(atan(q.x,q.z),q.y);
    if(w.y<HW&&abs(w.x)<SP){ vec2 id=floor(w/uS)+.5, f=w/uS-id, wc=id*uS; 
      vec2 dl=wc-pw; float m=exp(-dot(dl,dl)*70.)*uH, on=smoothstep(0.,.25,uK*2.3-abs(wc.x)*1.1-h(id)*.35);
      vec3 e=lit(wc,1.)*on; e+=vec3(.55,1.,.72)*m*.5*(.4+.6*h(id+floor(uT*9.))); float L=clamp(max(e.r,max(e.g,e.b)),0.,1.), aa=tw/(uF*uR.y)/uS, r=.17+.27*sqrt(L);
      float dt=smoothstep(r+aa*.75,r-aa*.75,length(f)); col=vec3(.010,.016,.014)+dt*(e*1.45+vec3(.030,.042,.037)); col+=lit(w,4.5)*.16*on; col*=1.-.55*smoothstep(.55,1.05,abs(w.x)); 
      vec2 sm=abs(fract(vec2(w.x,w.y)/(uS*12.5))-.5); col*=1.-.35*smoothstep(.5-.06,.5,max(sm.x,sm.y));       // juntas entre paneles
    } else { float a=max(w.y-HW,0.); col+=lit(vec2(w.x,HW*.8),6.)*exp(-a*9.)*.20*uK; }
  } else { vec3 q=CAM+d*tf; vec3 rd=vec3(d.x,-d.y,d.z); float t2=cyl(q,rd); vec3 e=q+rd*t2; vec2 w=vec2(atan(e.x,e.z),e.y); float fr=mix(.05,.62,pow(1.-abs(d.y),5.));
    vec3 s=vec3(0.); for(int i=0;i<6;i++){ float j=(float(i)+h(gl_FragCoord.xy+float(i)*7.))/6.; s+=lit(vec2(w.x+(h(gl_FragCoord.yx+float(i))-.5)*.03*(.2+t2),clamp(w.y+(j-.5)*.34*t2,.02,HW-.02)),2.+t2*2.5)*step(w.y-.10,HW); }
    float edge=exp(-t2*1.35); col+=s/6.*fr*(.55*edge+.18)*1.25*uK; col+=lit(vec2(w.x,HW*.5),7.)*exp(-t2*2.6)*.16*uK; }
  col=1.-exp(-col*1.55); col=pow(col,vec3(.86)); col+=(h(gl_FragCoord.xy+fract(uT)*53.)-.5)*.016; o=vec4(clamp(col,0.,1.),1.);
}`;
let u, tex; if (gl) { const P = gl.createProgram(), sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x)); return x; }; gl.attachShader(P, sh(gl.VERTEX_SHADER, '#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}')); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(P); gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); u = Object.fromEntries(['uR', 'uP', 'uT', 'uK', 'uF', 'uY', 'uS', 'uH'].map(n => [n, gl.getUniformLocation(P, n)]));
  tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); }
let F = 1.45, Y = .07, S = .0105, px = 0, py = 0, sx = 0, sy = 0, hov = 0, hand = 0, born = 0, T = 0, last = 0;
const size = () => { const W = cv.clientWidth, H = cv.clientHeight, d = Math.min(devicePixelRatio || 1, 1.75); cv.width = W * d; cv.height = H * d; if (gl) gl.viewport(0, 0, cv.width, cv.height); const a = W / H; small = a < .9; F = small ? .98 : 1.45; Y = small ? .115 : .075; S = small ? .0072 : .0105;
  const X = a / 2 / F, A = X * X + 1, t = (.55 + Math.sqrt(.3025 + A * (1 - .3025))) / A, th = Math.min(SPAN, Math.atan2(X * t, t - .55)); vis = Math.min(CW, th / SPAN * CW) * .94; if (still) draw(0); };
addEventListener('pointermove', e => { px = e.clientX / innerWidth * 2 - 1; py = 1 - e.clientY / innerHeight * 2; hand = performance.now(); }, { passive: true });
function draw(now) {
  const dt = Math.min(.1, Math.max(0, now - last) / 1000), q = 1 - Math.exp(-dt * 7); last = now; sx += (px - sx) * q; sy += (py - sy) * q; hov += ((hand && now - hand < 2500 ? 1 : 0) - hov) * (1 - Math.exp(-dt * 3)); if (born) T += dt;
  show(still ? 5.4 : T); if (!gl) return;
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, k2); gl.generateMipmap(gl.TEXTURE_2D);
  gl.uniform2f(u.uR, cv.width, cv.height); gl.uniform2f(u.uP, sx, sy); gl.uniform1f(u.uT, still ? 4 : now / 1000); gl.uniform1f(u.uK, still ? 1 : born ? cl((now - born) / 1100) : 0); gl.uniform1f(u.uF, F); gl.uniform1f(u.uY, Y); gl.uniform1f(u.uS, S); gl.uniform1f(u.uH, still ? 0 : hov); gl.drawArrays(gl.TRIANGLES, 0, 3);
}
size(); addEventListener('resize', size);
if (!still) requestAnimationFrame(function loop(n) { requestAnimationFrame(loop); if (!document.hidden) draw(n); });
Loader({ ready: document.fonts.load('600 100px "Host Grotesk"'), onReveal() { born = performance.now(); T = 0; if (still) draw(0); } });
})();
