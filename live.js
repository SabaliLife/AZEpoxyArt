// The living resin. WebGL draws canyon layers as a glossy, moving pour, with words cast on top.
// Makes two things: the opening screen (touch stirs it, words melt into other words, the edge drips),
// and still pours that app.js uses to fill people's pieces. Without WebGL 2 the page falls back to plain color.
const LIVE = (() => {
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, hex = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255);
// Five pigments each: deepest, body, bright, light, vein
const SKY = {
  Dawn: ['#040404', '#121214', '#2a2b2f', '#63666c', '#e6b400'],
  Midday: ['#050505', '#141416', '#2c2d31', '#6c6f75', '#b5121a'],
  Sunset: ['#040404', '#161618', '#303136', '#74777d', '#e6b400'],
  Night: ['#060506', '#3b0609', '#a80f16', '#b9bcc1', '#e0a91b']
};
const POURS = {
  Canyon: ['#2b0f09', '#bf4a22', '#d9713b', '#f2e0cd', '#16958e'],
  Turquoise: ['#03181b', '#13938f', '#21b3a8', '#c9efe6', '#b5622d'],
  Monsoon: ['#050a1c', '#2450bd', '#3a67e0', '#dbe6ff', '#7b57d8'],
  Ember: ['#1a0305', '#b00d15', '#f01c25', '#eceef0', '#f0b92a'],
  Obsidian: ['#0c0c0e', '#565b61', '#9aa1a8', '#f6f8f9', '#d8141c'],
  Agave: ['#04140c', '#1a8048', '#2c9a55', '#d3ead2', '#c9a877'],
  'Night bloom': ['#0b0418', '#6334c6', '#7d48dc', '#e6dafc', '#1fa79f'],
  'Prickly pear': ['#1b0310', '#bb1c60', '#d32a6d', '#f6cfd6', '#2f8a52']
};
const NOISE = `#version 300 es
precision highp float;
uniform vec3 P[5];
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
float n1(float x){return n2(vec2(x,7.3));}
const mat2 M=mat2(.8,.6,-.6,.8);
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n2(p);p=M*p*2.03+11.7;a*=.5;}return s;}
// Layers of sandstone, folded like a pour. rgb is pigment, a is height
vec4 pour(vec2 p,float t){
  vec2 q=vec2(fbm(p*.8+vec2(0,t*.05)),fbm(p*.8+vec2(5.2,1.3-t*.04)));
  vec2 r=vec2(fbm(p*.9+2.4*q+vec2(1.7,9.2)+t*.03),fbm(p*.9+2.4*q+vec2(8.3,2.8)-t*.025));
  float s=p.y*.8+p.x*.3+2.9*r.x+.9*q.y,b=smoothstep(.12,.88,n1(s*3.1)),f=n1(s*15.+3.),g=n1(s*44.);
  float k=clamp(b*.78+f*.2+g*.06-.02,0.,1.);
  vec3 c=mix(P[0],P[1],smoothstep(.1,.36,k));c=mix(c,P[2],smoothstep(.42,.62,k));c=mix(c,P[3],smoothstep(.76,.93,k));
  float v=abs(fbm(p*1.1+2.6*r+4.)-.5),w=smoothstep(.035,.004,v)*smoothstep(.42,.6,q.x+.08);
  c=mix(c,P[4],w*.92);c*=.86+.28*g;
  return vec4(c,b*.7+f*.25+w*.25);
}
float env(vec3 r,vec2 l){ // what the gloss reflects: two long shop lights and a hot spot
  float a=r.x*.75+r.y+l.x*.25,e=smoothstep(.075,.03,abs(a-.42))*.75+smoothstep(.03,.01,abs(a-.57))*.4;
  return e+pow(max(dot(r,normalize(vec3(-.45+l.x*.5,.62+l.y*.4,.72))),0.),70.)*1.1;
}`;
const VERT = `#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0,1);}`;
const STILL = NOISE + `
uniform vec2 R;uniform vec2 O;uniform float Z;out vec4 o;
void main(){vec2 p=(gl_FragCoord.xy/R.y)*Z+O;vec4 c=pour(p,0.);vec2 g=vec2(dFdx(c.a),dFdy(c.a))*R.y*.011;vec3 n=normalize(vec3(-g,1));o=vec4(c.rgb*(.94+.12*n.y)+env(reflect(vec3(0,0,-1),n),vec2(0))*.16,1);}`;
// Velocity and displacement of the liquid. It is thick, so it follows a finger and then slowly heals
const STIR = `#version 300 es
precision highp float;uniform sampler2D S;uniform vec2 R;uniform vec4 T;uniform float A;out vec4 o;
void main(){vec2 u=gl_FragCoord.xy/R,x=1./R;vec2 v=texture(S,u).xy;vec4 s=texture(S,u-v*.016);
vec4 b=(texture(S,u+vec2(x.x,0))+texture(S,u-vec2(x.x,0))+texture(S,u+vec2(0,x.y))+texture(S,u-vec2(0,x.y)))*.25;
s=mix(s,b,.09);s.xy*=.965;vec2 d=(u-T.xy)*vec2(A,1);s.xy+=T.zw*exp(-dot(d,d)*190.);s.zw=(s.zw-s.xy*.016)*.9965;o=clamp(s,-6.,6.);}`;
const SHOW = NOISE + `
uniform sampler2D S,F,G;uniform vec2 R;uniform vec4 B;uniform vec4 Q[2];uniform float t,m,E,px,scr,has;uniform vec2 L;out vec4 o;
#define H R.y
float fld(vec2 f){if(has<.5)return -1e4;vec2 u=(f-B.xy)/B.zw;vec2 away=max(abs(u-.5)-.5,0.)*B.zw;return mix(texture(F,u).r,texture(G,u).r,m)*B.z-length(away)*3.;}
// Q: where living resin shows on screen right now (top, bottom, drip length, how far to dim away from the words)
float drips(vec2 f,float b,float g){ // positive is inside the resin
  float d=b-f.y,w=74.*px;float c=floor(f.x/w);if(d>90.*px)return d;
  for(float i=-1.;i<2.;i++){float k=c+i,a=h2(vec2(k,3.1)),e0=h2(vec2(k,8.7));float x=(k+.5+(a-.5)*.5)*w,l=(e0*e0*118.+6.)*px*g*(.9+.1*sin(t*.5+a*20.)),r=(8.+a*13.)*px;
    float y=clamp(f.y,b-60.*px,b+l);float e=r*(.8+.35*smoothstep(b,b+l,f.y))-length(f-vec2(x,y));float K=20.*px,h=clamp(.5+.5*(d-e)/K,0.,1.);d=mix(e,d,h)+K*h*(1.-h);}
  return d;}
void main(){
  vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);float D=-1.,sh=0.,dimk=0.,tp=-1e5;vec2 q=vec2(0);
  for(int i=0;i<2;i++){if(Q[i].y<=Q[i].x||f.y<Q[i].x||f.y>Q[i].y+190.*px)continue;float d=drips(f,Q[i].y,Q[i].z);if(d>=0.){D=d;q=Q[i].yz;dimk=Q[i].w;tp=Q[i].x;}else sh=max(sh,smoothstep(26.*px,0.,-drips(f-vec2(0,9.*px),Q[i].y,Q[i].z))*.5);}
  if(D<0.){o=vec4(0,0,0,sh);return;}
  vec4 s=texture(S,gl_FragCoord.xy/R);vec2 st=s.zw;vec2 uv=vec2(gl_FragCoord.x,gl_FragCoord.y-scr*.42)/H;
  vec2 wob=vec2(sin(f.y/H*9.+t*.9),cos(f.x/H*8.-t*.7))*1.6*px+vec2(st.x,-st.y)*H*.115;
  vec2 w=f+wob;float d=fld(w),e=5.*px;vec2 g=vec2(fld(w+vec2(e,0))-fld(w-vec2(e,0)),fld(w+vec2(0,e))-fld(w-vec2(0,e)))/(2.*e);g.y=-g.y;
  float ink=E*.62,face=smoothstep(-1.*px,1.*px,d),ring=smoothstep(-E-1.*px,-E+1.*px,d),line=smoothstep(-ink-1.*px,-ink+1.*px,d);
  float sf=(1.-smoothstep(0.,E*1.15,d))*face;vec2 tilt=-g*sf*.9;
  vec2 p=uv*vec2(1.55)+st*1.5+tilt*.16*face;vec4 c=pour(p,t);
  vec2 dh=vec2(dFdx(c.a),dFdy(c.a))*H*.008;dh*=.5/max(.5,length(dh));vec2 sw=vec2(n2(uv*1.7+t*.11)-.5,n2(uv*1.7+9.-t*.09)-.5)*.75+clamp(s.xy*.12,-.25,.25);
  float de=1.-smoothstep(0.,15.*px,D);vec2 dn=vec2(0,0);if(f.y>q.x-40.*px&&de>0.){dn=-vec2(drips(f+vec2(e,0),q.x,q.y)-drips(f-vec2(e,0),q.x,q.y),-(drips(f+vec2(0,e),q.x,q.y)-drips(f-vec2(0,e),q.x,q.y)))/(2.*e)*de;}
  vec3 nl=normalize(vec3(-dh*.9+sw+dn*1.2,1.));vec3 col=c.rgb*(.82+.25*nl.y+.1*nl.x)+env(reflect(vec3(0,0,-1),normalize(vec3(sw+dn*1.2,1.))),L)*.3;
  float away=max(B.y-40.*px-f.y,f.y-B.y-B.w-30.*px),dm=dimk*smoothstep(-20.*px,150.*px,away)*smoothstep(10.*px,190.*px,D)*smoothstep(20.*px,320.*px,f.y-tp);col=mix(col,col*col*.35+col*.07,dm);
  // three cans on black resin: a gray cloud, a fat black, then red. Yellow for the shine and the flecks
  float ap=smoothstep(.0,.12,m)*has,sp=px*clamp(B.z/(1150.*px),.55,1.1),out_=max(0.,-d),nz=(n2(f/(4.*sp))-.5)*2.6*sp,core=smoothstep(-1.8*sp,1.8*sp,d+nz);
  vec2 c1=floor(f/(1.25*px));float cs=3.2*sp+.6*px;vec2 c2=floor(f/cs);float h=h2(c1),h3=h2(c2+7.),spot=smoothstep(.5*cs,.3*cs,length(f-(c2+.5)*cs));
  float cloud=exp(-max(0.,out_-26.*sp)/(34.*sp))*(.92+.42*(n2(f/(70.*sp)+3.)-.5));col=mix(col,vec3(.70,.71,.72)*(.92+.16*h),clamp(cloud*.95*ap,0.,1.)*(.75+.25*step(h,cloud)));
  float db=max(d,fld(w-vec2(7.,10.)*sp)),bk=smoothstep(-12.5*sp,-10.*sp,db+nz*.8);bk=max(bk,step(1.-exp(-max(0.,-db-9.*sp)/(6.*sp))*.25,h2(c1+3.)));col=mix(col,vec3(.012,.011,.012),bk*ap);
  float red=max(core,max(exp(-out_/(3.5*sp))*.5,step(1.-exp(-out_/(9.*sp))*.22,h)*.9));
  vec3 pt=mix(vec3(.93,.055,.06),vec3(.80,.03,.045),smoothstep(.35,1.,(f.y-B.y)/B.w))*(.90+.16*n2(f/(34.*px))+.07*h);pt*=.80+.20*smoothstep(0.,9.*sp,d);col=mix(col,pt,clamp(red*ap,0.,1.));
  // shine: a broken yellow stroke just inside the upper left of every letter
  float up=dot(-g,normalize(vec2(-.55,.83))),sh2=smoothstep(3.6*sp,5.2*sp,d+nz*.4)*smoothstep(12.5*sp,10.5*sp,d+nz*.4)*smoothstep(.35,.65,up)*smoothstep(.34,.44,n2(f/(46.*sp)+11.));col=mix(col,vec3(1.,.80,.05),sh2*ap);
  col=mix(col,mix(vec3(1.,.78,.04),vec3(.93,.055,.06),step(.5,h2(c2+21.))),step(1.-exp(-out_/(44.*sp))*.045,h3)*spot*ap*(1.-core));
  float vg=smoothstep(1.25,.3,length((f/R-.5)*vec2(1.1,1.)));col*=.72+.28*vg;
  o=vec4(col,1.);
}`;
function gl2(c, opt) {
  const g = c.getContext('webgl2', opt); if (!g) return null;
  const b = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, b); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
  const prog = fs => {
    const p = g.createProgram(); for (const [k, s] of [[g.VERTEX_SHADER, VERT], [g.FRAGMENT_SHADER, fs]]) { const h = g.createShader(k); g.shaderSource(h, s); g.compileShader(h); g.attachShader(p, h) }
    g.bindAttribLocation(p, 0, 'a'); g.linkProgram(p); const u = {}; return { p, u: n => u[n] ??= g.getUniformLocation(p, n) };
  };
  return { g, prog };
}

/* ---------- Still pours ---------- */
let still = () => null;
try {
  const c = document.createElement('canvas'), k = gl2(c, { preserveDrawingBuffer: true });
  if (k) { const { g, prog } = k, P = prog(STILL); still = (name, w, h, zoom = 2.1, seed = 3) => { const p = POURS[name]; if (!p || g.isContextLost()) return null; c.width = w; c.height = h; g.viewport(0, 0, w, h); g.useProgram(P.p); const v = p.map(hex); v[0] = v[0].map((x, i) => x * .2 + v[1][i] * .8); v[1] = v[1].map((x, i) => x * .55 + v[2][i] * .45); g.uniform3fv(P.u('P[0]'), v.flat()); g.uniform2f(P.u('R'), w, h); g.uniform2f(P.u('O'), seed * 3.7, seed * 1.9); g.uniform1f(P.u('Z'), zoom); g.drawArrays(g.TRIANGLES, 0, 3); return c.toDataURL('image/jpeg', .85) } }
} catch (e) { console.warn('Still pours unavailable', e) }

/* ---------- Words as distance fields, which is what lets one melt into another ---------- */
const small = Math.min(screen.width, innerWidth) < 760, FW = small ? 560 : 768, tc = document.createElement('canvas'), tx = tc.getContext('2d', { willReadFrequently: true });
function edt(a, w, h) { // exact squared distance to the nearest zero
  const n = Math.max(w, h), f = new Float64Array(n), v = new Int32Array(n), z = new Float64Array(n + 1);
  const pass = (at, st, len) => {
    for (let i = 0; i < len; i++) f[i] = a[at + i * st]; let k = 0; v[0] = 0; z[0] = -1e20; z[1] = 1e20;
    for (let q = 1; q < len; q++) { let s; do { const r = v[k]; s = (f[q] - f[r] + q * q - r * r) / (q - r) / 2 } while (s <= z[k] && --k > -1); k++; v[k] = q; z[k] = s; z[k + 1] = 1e20 }
    for (let q = 0, j = 0; q < len; q++) { while (z[j + 1] < q) j++; const r = v[j]; a[at + q * st] = f[r] + (q - r) ** 2 }
  };
  for (let x = 0; x < w; x++) pass(x, w, h); for (let y = 0; y < h; y++) pass(y * w, 1, w);
}
const kept = new Map(); // words already worked out, so the ones that repeat cost nothing
function field(lines, asp) { const k = lines.join('|') + asp.toFixed(2); let f = kept.get(k); if (!f) { f = shapeOf(lines, asp); kept.set(k, f); if (kept.size > 8) kept.delete(kept.keys().next().value) } return f }
// Painted like a throw-up: fat tag letters, each with its own tilt and size, cut into the one before, then drips and flicks of paint
const WILD = "TagHand, Impact, sans-serif", FAT = 6, CUT = 0, WIDE = 1.2;
function shapeOf(lines, asp) {
  const w = FW, h = Math.round(FW / asp); tc.width = w; tc.height = h; tx.fillStyle = tx.strokeStyle = '#fff'; tx.textAlign = 'left'; tx.lineJoin = 'miter'; tx.miterLimit = 2.5;
  let sd = lines.join('').length * 7 + lines[0].charCodeAt(0); const rnd = () => (sd = (sd * 16807 + 11) % 2147483647) / 2147483647; rnd(); rnd();
  const L = lines.map(t => { // every line laid out at 100px
    const C = [...t.toUpperCase()], G = []; let x = 0; C.forEach((c, i) => {
      if (c === ' ') return x += 34; const k = (i === 0 || i === C.length - 1 ? 1.14 : .96) + rnd() * .12, r = (rnd() - .5) * .2; tx.font = `${100 * k}px ${WILD}`; const m = tx.measureText(c), W = (m.actualBoundingBoxRight + m.actualBoundingBoxLeft) * WIDE;
      G.push({ c, k, r, x, l: m.actualBoundingBoxLeft * WIDE, W, a: m.actualBoundingBoxAscent, d: m.actualBoundingBoxDescent, y: (i % 2 ? 1 : -1) * (2 + rnd() * 5) }); x += W + FAT + 7 });
    const top = Math.max(...G.map(g => g.a - g.y)) + FAT / 2, bot = Math.max(...G.map(g => g.d + g.y)) + FAT / 2; return { G, w: x, top, H: top + bot } });
  const pad = w * .065, drip = h * .115; let sz = L.map(l => Math.min((w - 2 * pad) / l.w, 4.4)); const big = Math.max(...sz), lap = .9; sz = sz.map(v => Math.min(v, Math.min(...sz) * 1.55)); const tall = () => L.reduce((q, l, i) => q + l.H * sz[i] * (i ? lap : 1), 0), room = h - pad * 1.5 - drip; if (tall() > room) { const q = room / tall(); sz = sz.map(v => v * q) }
  const pen = (x, y, rot, k, f) => { tx.save(); tx.translate(x, y); tx.rotate(rot); tx.scale(k, k); f(); tx.restore() };
  tx.save(); tx.translate(w / 2, h / 2); tx.rotate(-.05); tx.translate(-w / 2, -h / 2);
  let y = (h - drip - tall()) / 2; const feet = [];
  L.forEach((l, i) => { const k = sz[i], x0 = (w - l.w * k) / 2 + (i % 2 ? 1 : -1) * w * .012; if (i) y -= l.H * k * (1 - lap); const base = y + l.top * k;
    l.G.forEach(g => pen(x0 + (g.x + g.W / 2) * k, base + g.y * k, g.r, k, () => { tx.font = `${100 * g.k}px ${WILD}`; const x = (g.l - g.W / 2) / WIDE; tx.scale(WIDE, 1);
      tx.globalCompositeOperation = 'destination-out'; tx.lineWidth = FAT + CUT * 2; tx.strokeText(g.c, x, 0); tx.globalCompositeOperation = 'source-over'; tx.lineWidth = FAT; tx.strokeText(g.c, x, 0); tx.fillText(g.c, x, 0) }));
    if (i === L.length - 1) l.G.forEach(g => feet.push([x0 + (g.x + g.W * (.2 + .6 * rnd())) * k, k])); y += l.H * k });
  tx.restore();
  // drips run from wherever a letter really ends
  const px = tx.getImageData(0, 0, w, h).data; tx.lineCap = 'round'; feet.forEach(([x, k], n) => { if (n % 3 === 1 && feet.length > 3) return; x = Math.round(x); let b = h - 1; while (b > 0 && px[(b * w + x) * 4 + 3] < 200) b--; if (b < h * .4) return;
    const len = drip * (.3 + rnd() * .8), R = Math.max(2.2, k * (1.9 + rnd() * 1.1)); tx.beginPath(); tx.moveTo(x - R * 2.1, b - 2); tx.quadraticCurveTo(x - R * .8, b + 2, x - R * .7, b + len * .45); tx.lineTo(x - R, b + len); tx.arc(x, b + len, R, Math.PI, 0, true); tx.lineTo(x + R * .7, b + len * .45); tx.quadraticCurveTo(x + R * .8, b + 2, x + R * 2.1, b - 2); tx.fill() });
  const d = tx.getImageData(0, 0, w, h).data, n = w * h, A = new Float64Array(n), B = new Float64Array(n), o = new Float32Array(n);
  for (let i = 0; i < n; i++) { const v = d[i * 4 + 3] / 255; A[i] = v >= 1 ? 0 : v <= 0 ? 1e9 : Math.max(0, .5 - v) ** 2; B[i] = v <= 0 ? 0 : v >= 1 ? 1e9 : Math.max(0, v - .5) ** 2 }
  edt(A, w, h); edt(B, w, h); for (let i = 0; i < n; i++) o[i] = (Math.sqrt(B[i]) - Math.sqrt(A[i])) / w; return { o, w, h };
}
const split = (t, tallish) => { const W = t.trim().toUpperCase().split(/\s+/).filter(Boolean), L = [], max = tallish ? 6 : 7; for (const w of W) { const l = L[L.length - 1]; l !== undefined && ((l + ' ' + w).length <= max || L.length > 2) ? L[L.length - 1] += ' ' + w : L.push(w) } return L.length ? L : ['AZ'] };

// Wide screens get one long line, like a burner down a wall
const wall = (t, asp) => { const W = t.trim().toUpperCase().split(/\s+/); if (asp < 1.8) return split(t, asp < 1.5); if (t.trim().length < 12) return [W.join(' ')]; const L = split(t, false); return L.length > 2 ? [L[0], L.slice(1).join(' ')] : L };

// A drop, for words to grow out of
function drop(asp) { const w = 192, h = Math.round(w / asp), o = new Float32Array(w * h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const X = (x - w / 2) / w, Y = (y - h / 2) / w, a = .2, b = .05; o[y * w + x] = (1 - Math.hypot(X / a, Y / b)) * b * .8 - .012 } return { o, w, h } }

/* ---------- One sheet of living resin behind the whole page ----------
   regions: elements that let the resin show. words: [{ el, text(), sky(), box?, cycle? }], spelled in resin where el sits */
function sheet(c, regions, words, first) {
  const k = gl2(c, { alpha: true, premultipliedAlpha: false, antialias: false, powerPreference: 'high-performance' }); if (!k) return null;
  const { g, prog } = k, show = prog(SHOW), fl = g.getExtension('EXT_color_buffer_float') || g.getExtension('EXT_color_buffer_half_float'), stir = fl && prog(STIR);
  const tex = (w, h, fmt, f, ty, data) => { const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); for (const p of [g.TEXTURE_MIN_FILTER, g.TEXTURE_MAG_FILTER]) g.texParameteri(g.TEXTURE_2D, p, g.LINEAR); for (const p of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T]) g.texParameteri(g.TEXTURE_2D, p, g.CLAMP_TO_EDGE); g.texImage2D(g.TEXTURE_2D, 0, fmt, w, h, 0, f, ty, data); return t };
  const ftex = f => tex(f.w, f.h, g.R16F, g.RED, g.FLOAT, f.o);
  let S = [0, 1].map(() => { const t = tex(192, 128, g.RGBA16F, g.RGBA, g.HALF_FLOAT, null), b = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, b); if (stir) { g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, t, 0); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT) } return { t, b } });
  let W = 0, H = 0, q = Math.min(devicePixelRatio || 1, 1.5), raf = 0, running = false, last = 0, t = 40, cur = words[0], pal = SKY[cur.sky()].flatMap(hex), slow = 0, lights = [0, 0], sy = scrollY; const P = { x: .5, y: .5, dx: 0, dy: 0, at: -9 }; let born = false, moved = 0, odd = false;
  const make = (w, txt, asp) => ftex(field(wall(txt, asp), asp));
  function ready(w, r) { // build or rebuild the word when its text or shape changes
    const asp = r[2] / r[3], txt = w.text();
    if (!w.B || Math.abs(asp - w.asp) > .02) { [w.A, w.B].forEach(x => x && g.deleteTexture(x)); w.asp = asp; w.txt = txt; w.B = make(w, txt, asp); w.A = w.cycle ? null : ftex(drop(asp)); w.m = 1 }
    else if (txt !== w.txt) { if (w.cycle) { w.A && g.deleteTexture(w.A); w.A = w.B; w.m = 0 } else g.deleteTexture(w.B); w.txt = txt; w.B = make(w, txt, asp) }
  }
  function size() { const r = c.getBoundingClientRect(); W = r.width; H = r.height; c.width = Math.max(1, Math.round(W * q)); c.height = Math.max(1, Math.round(H * q)) }
  const rectOf = w => { if (w.box) return w.box(); const b = w.el.getBoundingClientRect(); return [b.left, b.top, b.width, b.height] };
  function draw(now) {
    const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; t += calm ? 0 : dt;
    const Q = regions.map(e => [e, e.getBoundingClientRect()]).filter(([, b]) => b.bottom > -190 && b.top < H).slice(0, 2).map(([e, b]) => [b.top, b.bottom, Math.min(1, Math.max(.22, .25 + (H - b.bottom) / (H * .6))), e.dataset.dim ? +e.dataset.dim : 0]);
    if (Q[1] && Math.abs(Q[0][1] - Q[1][0]) < 3) Q[0][1] += 500; // two stretches that touch flow together
    if (!Q.length) { g.bindFramebuffer(g.FRAMEBUFFER, null); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); return false }
    let best = 1e9; for (const w of words) { const b = rectOf(w), d = w.quiet ? (b[1] + b[3] > -60 ? H * .62 : 1e8) : Math.abs(b[1] + b[3] / 2 - H / 2); if (d < best) { best = d; cur = w; cur.r = b } }
    ready(cur, cur.r); const r = cur.r, seen = !cur.quiet && r[1] < H && r[1] + r[3] > 0; // quiet: sets the colors when no words are near
    if (cur.cycle) cur.m = calm ? 1 : Math.min(1, cur.m + dt / .95); else { const goal = calm ? 1 : Math.min(1, Math.max(0, (H * .98 - r[1]) / (H * (small ? .2 : .5)))); cur.m += (goal - cur.m) * .12 }
    const m = cur.m, e = m < .5 ? 4 * m ** 3 : 1 - (2 - 2 * m) ** 3 / 2, to = SKY[cur.sky()].flatMap(hex); pal = pal.map((v, i) => v + (to[i] - v) * (calm ? 1 : .035)); sy += (scrollY - sy) * (calm ? 1 : .25);
    if (stir && !calm) {
      if (now - P.at > 2600) { const a = t * .5; P.x = .5 + .36 * Math.sin(a * 1.3); P.y = .58 + .22 * Math.sin(a * 2.1 + 1); P.dx = Math.cos(a * 1.3) * .03; P.dy = Math.cos(a * 2.1 + 1) * .03 } // it stirs itself when left alone
      const v = Math.max(-.5, Math.min(.5, (scrollY - sy) / H)); // scrolling drags the resin along
      g.useProgram(stir.p); g.bindFramebuffer(g.FRAMEBUFFER, S[1].b); g.viewport(0, 0, 192, 128); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, S[0].t); g.uniform1i(stir.u('S'), 0); g.uniform2f(stir.u('R'), 192, 128); g.uniform4f(stir.u('T'), P.x, P.y, P.dx, P.dy + v * .1); g.uniform1f(stir.u('A'), W / H); g.drawArrays(g.TRIANGLES, 0, 3); S.reverse(); P.dx *= .6; P.dy *= .6;
    }
    lights = lights.map((v, i) => v + ((i ? P.y - .5 : P.x - .5) - v) * .05);
    g.bindFramebuffer(g.FRAMEBUFFER, null); g.viewport(0, 0, c.width, c.height); g.useProgram(show.p); const u = show.u;
    [[S[0].t, 'S'], [cur.A || cur.B, 'F'], [cur.B, 'G']].forEach(([x, n], i) => { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, x); g.uniform1i(u(n), i) });
    const z = [...Q, [0, -1, 0, 0]].slice(0, 2).flatMap(a => [a[0] * q, a[1] * q, a[2], a[3]]);
    g.uniform3fv(u('P[0]'), pal); g.uniform4fv(u('Q[0]'), z); g.uniform2f(u('R'), c.width, c.height); g.uniform4f(u('B'), ...r.map(v => v * q)); g.uniform1f(u('has'), seen ? 1 : 0); g.uniform1f(u('t'), t); g.uniform1f(u('m'), e); g.uniform1f(u('E'), Math.max(7, Math.min(r[2], r[3] * 1.6) * .017) * q); g.uniform1f(u('px'), q); g.uniform1f(u('scr'), sy * q); g.uniform2f(u('L'), ...lights); g.drawArrays(g.TRIANGLES, 0, 3);
    if (dt > .045) slow++; else slow = Math.max(0, slow - .5); if (slow > 24 && q > .7) { q *= .85; slow = 0; size() } // ease off on slower phones
    return true;
  }
  const loop = now => {
    if (document.documentElement.classList.contains('paged')) { running = false; return } // a piece's page covers this
    if (small && now - P.at > 1500 && now - moved > 400 && cur.m >= 1 && (odd = !odd)) return void (raf = requestAnimationFrame(loop)); // half speed at rest saves battery
    raf = draw(now) ? requestAnimationFrame(loop) : (running = false, 0) };
  const go = () => { if (!born) return; if (calm) return void requestAnimationFrame(draw); if (!running) { running = true; last = performance.now(); raf = requestAnimationFrame(loop) } };
  const move = e => { const u = e.clientX / W, v = 1 - e.clientY / H; if (performance.now() - P.at < 300) { P.dx += (u - P.x) * 9; P.dy += (v - P.y) * 9 } P.x = u; P.y = v; P.at = performance.now() };
  addEventListener('pointermove', move, { passive: true }); addEventListener('pointerdown', e => { P.at = -9; move(e); P.dy -= .5 }, { passive: true });
  addEventListener('scroll', () => { moved = performance.now(); go() }, { passive: true }); new ResizeObserver(() => { size(); go() }).observe(c); size();
  // Let the graphics chip build the shader in the background, then start
  const ext = g.getExtension('KHR_parallel_shader_compile'), fail = () => { c.remove(); document.body.classList.add('nogl') };
  const wait = () => {
    if (ext && ![show, stir].every(x => !x || g.getProgramParameter(x.p, ext.COMPLETION_STATUS_KHR))) return void setTimeout(wait, 30);
    if (!g.getProgramParameter(show.p, g.LINK_STATUS)) { console.warn(g.getProgramInfoLog(show.p)); return fail() }
    born = true; go(); requestAnimationFrame(() => requestAnimationFrame(() => first?.()));
  }; wait();
  c.addEventListener('webglcontextlost', () => { cancelAnimationFrame(raf); document.body.classList.add('nogl') });
  return { go, refit: () => { words.forEach(w => w.asp = 0); go() } };
}
return { still, sheet, SKY, POURS };
})();
