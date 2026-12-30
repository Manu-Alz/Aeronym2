/* La pieza: el símbolo de Aeronym mecanizado en tres láminas, dibujado en tiempo real.
   const m = Mark(canvas, { lights }) · m.size() · m.draw({ yaw, pitch, dist, zoom, x, y, tx, ty, gap, lit:[a,b,c], up:[0,0,0], key, sweep, face, flat }) · m.film(video) */
window.Mark = (cv, { lights, scale = 1.5 } = {}) => {
  const gl = cv.getContext('webgl2', { antialias: false, alpha: true, premultipliedAlpha: true }); if (!gl) return null;
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); cv.style.visibility = 'hidden'; }); cv.addEventListener('webglcontextrestored', () => location.reload());   // si el sistema apaga el lienzo, la página se rearma
  const FS = `#version 300 es
precision highp float; out vec4 o;
uniform vec2 uR,uPan,uTar; uniform float uYaw,uPitch,uD,uF,uGap,uKey,uSweep,uFlat,uA,uLift; uniform vec3 uLit,uUp,uFace,uC0,uC1,uC2; uniform sampler2D uV; uniform int uN;
const float H=.115, RD=.016; const vec2 P[7]=vec2[7](vec2(111,0),vec2(238,0),vec2(238,135),vec2(173,135),vec2(92,270),vec2(0,270),vec2(0,184));
float sd2(vec2 p){ vec2 q=vec2(p.x*180.+180.,135.-p.y*180.); float d=dot(q-P[0],q-P[0]),s=1.; for(int i=0,j=6;i<7;j=i,i++){ vec2 e=P[j]-P[i],w=q-P[i],b=w-e*clamp(dot(w,e)/dot(e,e),0.,1.); d=min(d,dot(b,b)); bvec3 c=bvec3(q.y>=P[i].y,q.y<P[j].y,e.x*w.y>e.y*w.x); if(all(c)||all(not(c))) s=-s; }
  float a=s*sqrt(d); vec2 k=abs(q-vec2(298.,201.))-vec2(62.,69.); float b=length(max(k,0.))+min(max(k.x,k.y),0.); return min(a,b)/180.; }
float gid,edge;
float map(vec3 p){ float s=uLift>0.?0.:sd2(p.xy)+RD, r=1e9; for(int i=0;i<3;i++){ float z=abs(p.z-(1.-float(i))*(2.*H+uGap))-H+RD; if(z-RD>r) continue; if(uLift>.0) s=sd2(p.xy-vec2(0.,uUp[i]))+RD; vec2 w=vec2(s,z); float d=min(max(w.x,w.y),0.)+length(max(w,0.))-RD; if(d<r){ r=d; gid=float(i); edge=w.x>0.&&w.y>0.?1.:0.; } } return r; }
vec3 nor(vec3 p){ vec2 e=vec2(.0011,-.0011); return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx)); }
mat3 rot; float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
/* luces de estudio: paneles rectangulares; b es cuánto los difumina la superficie */
float panel(vec3 p,vec3 d,vec3 c,vec3 n,vec3 u,vec2 s,float b){ float k=dot(d,n); if(k>-.001) return 0.; float t=dot(c-p,n)/k; if(t<0.) return 0.; vec3 q=p+d*t-c; vec2 a=abs(vec2(dot(q,u),dot(q,cross(n,u)))); float w=b*t+.02; vec2 g=smoothstep(s+w,s-w,a); return g.x*g.y*min(1.,s.x/(w*.8))*min(1.,s.y/(w*.8))*mix(.12,1.25,smoothstep(-s.x,s.x,dot(q,u))); }
vec3 env(vec3 p,vec3 d,float b){ vec3 c=vec3(.004,.0045,.0055);
  c+=uC1*.10*pow(max(d.y*.5+.5,0.),3.)+uC0*.16*pow(max(-d.x*.5+.5,0.),4.)+uC2*.05*pow(max(d.x*.5+.5,0.),6.);          // ambiente
  c+=uC1*3.2*panel(p,d,vec3(0.,3.1,.4),vec3(0.,-1.,0.),vec3(1.,0.,0.),vec2(2.6,.6),b);                                    // techo
  c+=uC0*3.6*panel(p,d,vec3(-3.3,.6,1.2),normalize(vec3(1.,-.1,-.32)),vec3(0.,1.,0.),vec2(2.4,.60),b);                    // costado frío
  c+=uC0*3.0*panel(p,d,vec3(-3.0,.2,-2.),normalize(vec3(1.,0.,.6)),vec3(0.,1.,0.),vec2(2.4,.34),b);
  c+=uC2*2.6*panel(p,d,vec3(3.4,-.4,-.6),normalize(vec3(-1.,.05,.2)),vec3(0.,-1.,0.),vec2(2.0,.40),b);                    // costado cálido
  c+=uC2*1.5*panel(p,d,vec3(.4,-3.,.2),vec3(0.,1.,0.),vec3(1.,0.,0.),vec2(2.2,.30),b);                                     // reflejo de abajo
  c+=uC1*.62*panel(p,d,vec3(2.6,1.9,3.0),normalize(vec3(-.6,-.45,-.7)),normalize(vec3(.1,1.,-.6)),vec2(2.6,1.5),b+.25);      // relleno frontal, muy suave
  float x=mix(-6.,6.,uSweep); c+=uC1*2.0*panel(p,d,vec3(x,.6,4.4),vec3(0.,0.,-1.),normalize(vec3(.42,1.,0.)),vec2(3.8,.46),b); // barrido frontal
  return c; }
float ao(vec3 p,vec3 n){ return clamp(.35+map(p+n*.12)/.12*.65,0.,1.); }
vec4 shade(vec2 fc){
  vec2 p=(fc-.5*uR)/uR.y-uPan; vec3 rd=normalize(vec3(p,-uF)), ro=vec3(uTar,uD); rd=rot*rd; ro=rot*(ro-vec3(uTar,0.))+vec3(uTar,0.);
  float B=.62+uGap*1.1; vec3 m=1./rd, n0=-ro*m, k=abs(m)*vec3(1.06,.82+uLift,B), a=n0-k,b=n0+k; float t=max(max(a.x,a.y),a.z), t1=min(min(b.x,b.y),b.z); if(t>t1||t1<0.) return vec4(0.);
  t=max(t,0.); float d=0.,px=1./(uF*uR.y), near=1e9; bool hit=false; for(int i=0;i<72;i++){ d=map(ro+rd*t); near=min(near,d/(px*t)); if(d<.0006){ hit=true; break; } t+=d*.96; if(t>t1) break; }
  if(!hit) return vec4(0.);
  vec3 q=ro+rd*t, n=nor(q); map(q); float id=gid, ed=edge, L=id<.5?uLit.x:(id<1.5?uLit.y:uLit.z);
  vec3 g=vec3(h(floor(q.xy*520.)),h(floor(q.yz*520.)+7.),h(floor(q.zx*520.)+3.))-.5; vec3 nn=normalize(n+g*.022*(1.-ed)); vec3 r=reflect(rd,nn); float fr=pow(1.-max(dot(-rd,n),0.),5.), rough=mix(.20,.04,ed);
  float s=.03,oc=1.; for(int i=0;i<14;i++){ float e=map(q+n*.004+r*s); oc=min(oc,e*14./(s+.15)); s+=max(e,.02); if(s>1.6||oc<.01) break; } oc=clamp(oc,0.,1.);
  vec3 F=mix(vec3(.42,.425,.44),vec3(1.),fr); if(ed>.5) F=mix(vec3(.72,.73,.76),vec3(1.),fr);
  vec3 c=env(q,r,rough)*F*mix(.10,1.,oc); vec3 w=env(q,normalize(n+vec3(0.,.12,.0)),.95); c+=w*vec3(.050,.052,.058)*ao(q,n);
  c*=uKey*L; 
  float fa=id<.5?uFace.x:(id<1.5?uFace.y:uFace.z); if(fa>0.&&n.z>.7){ vec2 u=fc/uR; float ar=uR.x/uR.y; vec2 z=ar>uA?vec2(1.,uA/ar):vec2(ar/uA,1.), w=(q.xy-vec2(0.,id<.5?uUp.x:(id<1.5?uUp.y:uUp.z)))/vec2(1.54*uA,1.54)+.5; if(id>1.5){ float c=(w.x-.5)*3.2*uA/1.777; float k=floor(c+.5); w.x=.5+k*.24+(c-k)*.30; fa*=smoothstep(.5,.485,abs(c-k)); } else if(id>.5) w=(w-vec2(.5,.62))*.72+vec2(.5,.56); vec3 v=texture(uV,mix(w,(u-.5)*z+.5,uFlat)).rgb; v=v*v; c=mix(c,-log(max(1.-v,.004))/1.25+(c*.4+uC0*.012)*(1.-uFlat),fa*smoothstep(.7,.96,n.z)); }
  return vec4(c,1.); }
void main(){ float cy=cos(uYaw),sy=sin(uYaw),cp=cos(uPitch),sp=sin(uPitch); rot=mat3(cy,0.,-sy, 0.,1.,0., sy,0.,cy)*mat3(1.,0.,0., 0.,cp,sp, 0.,-sp,cp);
  vec4 s=vec4(0.); vec2 J[4]=vec2[4](vec2(-.125,-.375),vec2(.375,-.125),vec2(-.375,.125),vec2(.125,.375)); for(int i=0;i<uN;i++){ vec4 c=shade(gl_FragCoord.xy+(uN>1?J[i]:vec2(0.))); c.rgb=1.-exp(-c.rgb*1.25); s+=c; } s/=float(uN);
  s.rgb=pow(s.rgb,vec3(.5)); s.rgb+=(h(gl_FragCoord.xy)-.5)*.012*s.a; o=vec4(clamp(s.rgb,0.,1.)*1.,s.a); o.rgb=min(o.rgb,vec3(s.a)); }`;
  const P = gl.createProgram(), sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x)); gl.attachShader(P, x); };
  sh(gl.VERTEX_SHADER, '#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'); sh(gl.FRAGMENT_SHADER, FS); gl.linkProgram(P); gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const L = {}, u = n => L[n] ??= gl.getUniformLocation(P, n), f = (n, ...v) => gl['uniform' + v.length + 'f'](u(n), ...v);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([10, 12, 16, 255])); for (const [k, x] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, x);
  let at = -1, ar = 16 / 9, slow = 0, seen = 0, most = matchMedia('(pointer:coarse)').matches ? 2 : 4; const C = lights;
  return { gl,
    /* si la placa de video no llega, baja primero el suavizado y después la resolución, nunca la fluidez */
    pace(dt) { if (dt > .09) return; seen++; slow += ((dt > .024 ? 1 : 0) - slow) * .06; if (seen > 40 && slow > .6) { slow = 0; seen = 0; if (most > 2) most = 2; else if (scale > .9) { scale *= .8; this.size(); } } },
    size() { const d = Math.min(devicePixelRatio || 1, scale), w = Math.round(cv.clientWidth * d), hh = Math.round(cv.clientHeight * d); if (cv.width !== w || cv.height !== hh) { cv.width = w; cv.height = hh; } gl.viewport(0, 0, w, hh); },
    still(im) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); },
    film(v) { if (v.readyState < 2 || v.currentTime === at) return; at = v.currentTime; ar = v.videoWidth / v.videoHeight; gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, v); },
    draw({ yaw = 0, pitch = 0, dist = 6, zoom = 2, x = 0, y = 0, tx = 0, ty = 0, gap = .006, lit = [1, 1, 1], up = [0, 0, 0], key = 1, sweep = .5, face = 0, flat = 0, aa = 4 }) {
      f('uR', cv.width, cv.height); f('uPan', x, y); f('uTar', tx, ty); f('uYaw', yaw); f('uPitch', pitch); f('uD', dist); f('uF', zoom); f('uGap', gap); f('uKey', key); f('uSweep', sweep); f('uFace', ...[face, face, face].map((v, i) => Array.isArray(v) ? v[i] : i ? 0 : v)); f('uA', ar); f('uLit', ...lit); f('uUp', ...up); f('uLift', Math.max(...up)); f('uFlat', flat); f('uC0', ...C[0]); f('uC1', ...C[1]); f('uC2', ...C[2]); gl.uniform1i(u('uN'), Math.min(aa, most)); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3); } };
};
