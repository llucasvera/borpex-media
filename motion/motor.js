import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
const W=1080,H=1350,L='#C6F82A',K='#0B0C0A',I='#F1F2EA',V='#7B2CFF',R='#FF5A4F';
const gl=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});gl.setSize(W,H);gl.toneMapping=T.NeutralToneMapping;gl.toneMappingExposure=.85;gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;
const env=new T.PMREMGenerator(gl).fromScene(new RoomEnvironment(),.04).texture;
const mat=(c,r=.38,x={})=>new T.MeshPhysicalMaterial({color:c,roughness:r,clearcoat:.6,clearcoatRoughness:.25,envMapIntensity:.7,...x});
const add=(g,geo,m,x=0,y=0,z=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);return o};
const rbox=(w,h,d,r)=>new RoundedBoxGeometry(w,h,d,6,r);
function tex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
const label=(g,w,h,tx,py)=>add(g,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tx,transparent:true,toneMapped:false}),0,0,py);
/* muela inflada */
function muela(feliz){const g=new T.Group(),s=new T.Shape();s.moveTo(-1.5,1.1);s.bezierCurveTo(-1.7,2,-.7,2.15,0,1.65);s.bezierCurveTo(.7,2.15,1.7,2,1.5,1.1);s.bezierCurveTo(1.4,.3,1.25,0,1.1,-.8);s.bezierCurveTo(.98,-1.7,.55,-2,.4,-1.2);s.bezierCurveTo(.28,-.6,.2,-.45,0,-.45);s.bezierCurveTo(-.2,-.45,-.28,-.6,-.4,-1.2);s.bezierCurveTo(-.55,-2,-.98,-1.7,-1.1,-.8);s.bezierCurveTo(-1.25,0,-1.4,.3,-1.5,1.1);
 const geo=new T.ExtrudeGeometry(s,{depth:.5,bevelThickness:.45,bevelSize:.22,bevelSegments:14,curveSegments:40});geo.translate(0,0,-.25);add(g,geo,mat('#F4F5F0',.22,{sheen:.5}));
 const n=mat('#14150f',.15),z=.74;
 [-.52,.52].forEach(x=>{if(feliz){add(g,new T.TorusGeometry(.22,.07,16,40,Math.PI),n,x,.72,z)}else{add(g,new T.SphereGeometry(.17,32,32),n,x,.68,z);add(g,new T.SphereGeometry(.05,16,16),mat('#fff'),x+.05,.74,z+.15);const b=add(g,new T.CapsuleGeometry(.065,.42,8,16),n,x,1.06,z);b.rotation.z=Math.PI/2+(x<0?.38:-.38)}
  const m=add(g,new T.SphereGeometry(.2,32,16),mat(feliz?'#ff9c93':R,.5),x*1.75,.3,z-.12);m.scale.z=.4});
 const boca=add(g,new T.TorusGeometry(.3,.075,16,40,Math.PI),n,0,feliz?.32:.02,z);if(feliz)boca.rotation.z=Math.PI;return g}
function celu(pant){const g=new T.Group();add(g,rbox(3,5.9,.42,.2),mat('#2a2d22',.25,{metalness:.7}));label(g,2.76,5.62,tex(552,1124,(c,w,h)=>{c.beginPath();c.roundRect(0,0,w,h,48);c.clip();pant(c,w,h);c.fillStyle=K;c.beginPath();c.roundRect(w/2-75,18,150,38,19);c.fill()}),.222);return g}
const t2=(c,s,x,y,z,col,f='An',a='center')=>{c.font=`${f==='An'?400:500} ${z}px ${f}`;c.fillStyle=col;c.textAlign=a;c.fillText(s,x,y)};
const rr=(c,x,y,w,h,r,f)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill()};
function placa(txt,sub,col,fg,w=4.2,h=2){const g=new T.Group();add(g,rbox(w,h,.55,.26),mat(col,.3));label(g,w,h,tex(w*200,h*200,(c,a,b)=>{const z=sub?b*.4:b*.46;c.font=`400 ${z}px An`;const m=c.measureText(txt).width;t2(c,txt,a/2,sub?b*.57:b*.66,m>a*.86?z*a*.86/m:z,fg);if(sub){c.font=`500 ${b*.13}px Mo`;const n=c.measureText(sub).width;t2(c,sub,a/2,b*.82,n>a*.9?b*.13*a*.9/n:b*.13,fg,'Mo')}}),.285);return g}
function lupa(){const g=new T.Group();add(g,new T.TorusGeometry(1,.24,32,80),mat(L,.25));add(g,new T.CircleGeometry(.86,64),mat('#bfe7ff',.05,{transparent:true,opacity:.35}));const m=add(g,new T.CapsuleGeometry(.26,1.2,12,24),mat(V,.25),1.28,-1.28,0);m.rotation.z=Math.PI/4;return g}
function check(){const g=new T.Group();const d=add(g,new T.CylinderGeometry(1,1,.4,64),mat(L,.25));d.rotation.x=Math.PI/2;const n=mat(K,.2);const a=add(g,new T.CapsuleGeometry(.13,.5,8,16),n,-.35,-.12,.28);a.rotation.z=Math.PI/4;const b=add(g,new T.CapsuleGeometry(.13,1,8,16),n,.22,.08,.28);b.rotation.z=-Math.PI/4;return g}
function equis(){const g=new T.Group();[1,-1].forEach(s=>{const o=add(g,new T.CapsuleGeometry(.28,1.7,12,24),mat(R,.25));o.rotation.z=s*Math.PI/4});return g}
function luna(){const s=new T.Shape();s.absarc(0,0,1,Math.PI*.42,Math.PI*1.78,false);s.quadraticCurveTo(-.55,-.35,Math.cos(Math.PI*.42),Math.sin(Math.PI*.42));const g=new T.Group();add(g,new T.ExtrudeGeometry(s,{depth:.25,bevelThickness:.2,bevelSize:.13,bevelSegments:10,curveSegments:48}),mat('#FFD94D',.3));return g}
const orb=(c,r)=>{const g=new T.Group();add(g,new T.SphereGeometry(r,48,48),mat(c,.15));return g};

/* ===== Motor: window.G = pieza {formato:'carrusel'|'historia'|'reel', pasos[], escenas[]} ===== */
const G=window.G,RE=G.formato==='reel',CW=1080,CH=G.formato==='carrusel'?1350:1920;
gl.setSize(RE?720:CW,RE?1280:CH);gl.shadowMap.enabled=!RE;
const cl=x=>Math.max(0,Math.min(1,x)),out=x=>1-Math.pow(1-cl(x),4),back=x=>{x=cl(x);return 1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2)};
const FONDOS={lima:['#3d5210','#0B0C0A'],oscuro:['#2b3310','#0B0C0A'],violeta:['#2d1760','#0B0718'],rojo:['#541b17','#120605'],gris:['#2a2b27','#060606']};
function wrap(c,s,max){const r=[];let l='';for(const w of String(s).split(' ')){if(l&&c.measureText(l+' '+w).width>max){r.push(l);l=w}else l=l?l+' '+w:w}r.push(l);return r}
const fit=(c,s,x,y,z,col,max,f='An',a='center')=>{c.font=`${f==='An'?400:500} ${z}px ${f}`;const m=c.measureText(s).width;t2(c,s,x,y,m>max?z*max/m:z,col,f,a)};
/* ---- catálogo de objetos (todos centrados) ---- */
function pantalla(p={}){return celu((c,w,h)=>{
 if(p.tipo==='lista'){c.fillStyle=I;c.fillRect(0,0,w,h);rr(c,30,100,w-60,92,46,'#fff');fit(c,p.titulo||'',64,160,40,K,w-130,'Ar','left');(p.items||[]).slice(0,4).forEach((it,i)=>{const y=230+i*215;rr(c,30,y,w-60,190,32,it.mal?'#FFE3E0':'#fff');rr(c,52,y+30,128,128,26,it.mal?'#FFB8B0':L);t2(c,it.mal?'?':'✓',116,y+122,80,K);fit(c,it.a,205,y+82,36,K,w-250,'Ar','left');fit(c,it.b||'',205,y+135,28,it.mal?R:V,w-250,'Mo','left')})}
 else if(p.tipo==='web'){c.fillStyle='#15170F';c.fillRect(0,0,w,h);fit(c,p.titulo||'',w/2,170,62,I,w-60);fit(c,p.sub||'',w/2,225,24,'#B9BBB0',w-60,'Mo');rr(c,40,280,w-80,330,36,V);fit(c,p.pregunta||'',w/2,420,80,I,w-120);fit(c,p.apoyo||'',w/2,500,44,I,w-120,'Ar');rr(c,40,660,w-80,130,65,L);fit(c,p.boton||'',w/2,748,58,K,w-140);(p.items||[]).slice(0,2).forEach((s,i)=>{rr(c,40,830+i*115,w-80,95,28,'#262a1c');fit(c,s,w/2,892+i*115,36,I,w-120,'Mo')})}
 else{const gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#2d1760');gr.addColorStop(1,'#07060d');c.fillStyle=gr;c.fillRect(0,0,w,h);t2(c,p.hora||'23:47',w/2,270,170,'#fff');fit(c,p.fecha||'',w/2,335,30,'#c9c3e0',w-60,'Mo')}})}
function solido(pts,col,depth=.5){const s=new T.Shape();pts.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));const geo=new T.ExtrudeGeometry(s,{depth,bevelThickness:.22,bevelSize:.14,bevelSegments:10});geo.translate(0,0,-depth/2);const g=new T.Group();add(g,geo,mat(col,.28));return g}
const cil=(g,r,h,col,x=0,y=0,z=0,rz=0)=>{const o=add(g,new T.CylinderGeometry(r,r,h,48),mat(col,.28),x,y,z);o.rotation.z=rz;return o};
const bx=(g,w,h,d,col,x=0,y=0,z=0,r=.12)=>add(g,rbox(w,h,d,Math.min(r,w/2.2,h/2.2,d/2.2)),mat(col,.28),x,y,z);
const OBJ={
 muela:p=>muela(p.animo!=='mal'),
 casa:()=>{const g=solido([[-1.5,-1.4],[1.5,-1.4],[1.5,.4],[0,1.7],[-1.5,.4]],I);bx(g,.7,1.1,.2,V,0,-.9,.5);bx(g,.55,.55,.2,L,-.85,.05,.5);bx(g,.55,.55,.2,L,.85,.05,.5);return g},
 taza:()=>{const g=new T.Group();cil(g,1.05,1.9,I,-.2,-.3);cil(g,.9,.06,'#5a3520',-.2,.67);add(g,new T.TorusGeometry(.55,.17,24,48),mat(I,.28),1,-.3,0);cil(g,1.7,.18,V,-.2,-1.35);[-.55,.15].forEach(x=>add(g,new T.TorusGeometry(.28,.07,12,32,Math.PI),mat(L,.3),x,1.25,0).rotation.z=Math.PI/2);return g},
 balanza:()=>{const g=new T.Group();cil(g,.14,3,L);cil(g,.9,.25,L,0,-1.55);cil(g,.1,3,L,0,1.25,0,Math.PI/2);[-1.4,1.4].forEach(x=>{cil(g,.025,1,I,x,.75);const d=cil(g,.75,.16,I,x,.2)});add(g,new T.SphereGeometry(.28,32,32),mat(V,.2),0,1.55,0);return g},
 pesa:()=>{const g=new T.Group();cil(g,.2,3,I,0,0,0,Math.PI/2);[-1,1].forEach(s=>{cil(g,1,.38,V,s*1.1,0,0,Math.PI/2);cil(g,.72,.32,L,s*1.52,0,0,Math.PI/2)});g.rotation.z=.2;const w=new T.Group();w.add(g);return w},
 calculadora:()=>{const g=new T.Group();bx(g,2.4,3.3,.5,V,0,0,0,.3);bx(g,1.9,.75,.2,I,0,1.05,.3);for(let r=0;r<3;r++)for(let k=0;k<3;k++)bx(g,.5,.45,.3,r===2&&k===2?L:I,-.65+k*.65,.1-r*.62,.3);return g},
 herramienta:()=>{const g=new T.Group(),w=new T.Group();bx(g,.55,2.8,.45,I,0,-.5,0,.25);add(g,new T.TorusGeometry(.65,.28,24,48,Math.PI*1.55),mat(I,.25),0,1.4,0).rotation.z=Math.PI*.725;g.rotation.z=-.6;w.add(g);return w},
 tijera:()=>{const g=new T.Group(),w=new T.Group();[-1,1].forEach(a=>{const h=new T.Group();bx(h,.34,2.3,.22,I,0,.9,a*.12,.1);add(h,new T.TorusGeometry(.48,.17,24,48),mat(a<0?L:V,.25),0,-.72,a*.12);h.rotation.z=a*.36;g.add(h)});add(g,new T.SphereGeometry(.17,32,32),mat(K,.2),0,0,.32);w.add(g);return w},
 tienda:()=>{const g=new T.Group();bx(g,3,2,.6,I,0,-.6);bx(g,.8,1.3,.2,V,-.7,-.9,.35);bx(g,1,.8,.2,L,.65,-.45,.35);for(let k=0;k<5;k++){bx(g,.68,.75,1,k%2?I:L,-1.36+k*.68,.75,.15,.3)}return g},
 burbuja:p=>{const g=placa(p.texto||'…','',p.color==='lima'?L:p.color==='violeta'?V:I,p.color==='violeta'?'#fff':K,3.6,1.5);return g},
 celu:p=>pantalla(p.pantalla),lupa:()=>lupa(),check:()=>check(),equis:()=>equis(),luna:()=>luna(),
 cartel:p=>placa(p.texto||'',p.sub||'',I,K,4.2,2),ficha:p=>placa(p.texto||'',p.sub||'',p.color==='lima'?L:I,K,2.2,1.9),
 lista:p=>{const g=new T.Group();(p.items||[]).slice(0,3).forEach((s,i)=>{const q=new T.Group();bx(q,4.4,.95,.45,i===2?L:I,0,0,0,.22);label(q,4.4,.95,tex(880,190,(c,w,h)=>fit(c,s,215,118,54,K,620,'Ar','left')),.232);const k=check();k.scale.setScalar(.34);k.position.set(-1.8,0,.4);q.add(k);q.position.set((i-1)*.14,1.15-i*1.15,0);q.rotation.set(0,(i-1)*-.1,(i-1)*.025);g.add(q)});return g}};
/* alto aproximado de cada objeto, para encuadrar sin solapes */
const ALTO={muela:4.2,casa:3.4,taza:3.2,balanza:3.6,pesa:2.4,calculadora:3.3,herramienta:3.8,tienda:2.8,tijera:3.6,burbuja:1.5,celu:5.9,lupa:3.4,check:2,equis:2.4,luna:2,cartel:2,ficha:1.9,lista:3.3};
function aviso(msg,col,fg,quien){const g=new T.Group();add(g,rbox(4.3,1.15,.3,.14),mat(col,.28));label(g,4.3,1.15,tex(860,230,(c,w,h)=>{rr(c,34,55,120,120,34,fg);t2(c,'…',94,128,70,col);fit(c,quien,190,92,34,fg,640,'Mo','left');fit(c,msg,190,165,52,fg,640,'Ar','left')}),.156);return g}
const POS=[[-.2,2.4,.8,.04],[.25,1.2,1.2,-.05],[-.3,0,1.6,.06],[.3,-1.15,2,-.04],[-.15,-2.25,2.3,.05],[.1,.6,2.9,-.07]];
const rnd=i=>{const x=Math.sin(i*91.7)*43758.5;return x-Math.floor(x)};
/* ---- escena 3D ---- */
function crear(e){const S=new T.Scene();S.environment=env;const sun=new T.DirectionalLight('#fff',2);sun.position.set(-4,6,8);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);S.add(sun);const rim=new T.DirectionalLight(e.fondo==='rojo'?R:L,2.4);rim.position.set(6,1,-2);S.add(rim);const r2=new T.DirectionalLight(V,2.2);r2.position.set(-7,-3,1);S.add(r2);
 const W3=new T.Group();S.add(W3);const E={S,W3,obj:[]};
 if(e.avisos){const c=pantalla({tipo:'bloqueo',hora:e.hora,fecha:e.fecha});c.position.z=-1;W3.add(c);E.av=(e.avisos||[]).slice(0,6).map((m,i)=>{const a=aviso(m,e.estado==='grises'||e.estado==='polvo'?'#55564f':I,e.estado?'#c4c5bc':K,e.quien||'MENSAJE NUEVO');W3.add(a);return a});
  if(e.estado==='polvo'){E.pg=new T.InstancedMesh(new T.BoxGeometry(.13,.13,.13),mat('#77796f',.5),900);W3.add(E.pg);E.av.forEach(a=>a.visible=false)}return E}
 const [p,...resto]=e.objetos||[];const ponen=(d,x,y,z,s,ry,rz)=>{if(!OBJ[d.o])throw new Error('objeto desconocido: '+d.o);const o=OBJ[d.o](d),w=new T.Group();w.add(o);w.position.set(x,y,z);w.rotation.set(0,ry,rz);W3.add(w);E.obj.push({w,s,y,ry})};
 if(p)ponen(p,resto.length?-.35:0,0,0,Math.min(1.12,4.4/ALTO[p.o]),.24,.04);
 [[1.55,-1.5,1.4],[-1.75,1.4,.3]].forEach(([x,y,z],i)=>{const d=resto[i];if(d)ponen(d,x,y,z,Math.min(.8,1.7/ALTO[d.o]),i?.3:-.3,i?-.12:.12)});
 [[V,.28,-2.05,-1.9],[L,.18,2.1,1.7]].forEach(([c,r,x,y])=>ponen2(W3,c,r,x,y));return E}
function ponen2(W3,c,r,x,y){const o=add(W3,new T.SphereGeometry(r,48,48),mat(c,.15),x,y,0)}
const cam=new T.PerspectiveCamera(30,CW/CH,.1,100);const o3=new T.Object3D();
/* anima: t = segundos dentro de la escena (fija=true en imágenes) */
function animar(E,e,t,fija){
 if(E.av){E.av.forEach((a,i)=>{const [x,y,z,rz]=POS[i],t0=e.estado?0:.15+i*(e.ritmo||.5),p=e.estado||fija?1:back((t-t0)/.45);a.visible=!E.pg&&(fija||t>=t0);a.position.set(x*p,y*p,-.5+(z+.5)*p);a.scale.setScalar(.35+.6*p);a.rotation.set(0,x*-.2,rz)});
  if(E.pg){const d=fija?.6:t;for(let i=0;i<900;i++){const [x,y,z]=POS[i%E.av.length];o3.position.set(x+(rnd(i)-.5)*4+(rnd(i+3)-.5)*d*1.6,y+(rnd(i+7)-.5)+d*.8*rnd(i+5)-d*d*(.6+rnd(i+9)),z+(rnd(i+11)-.3)*d);o3.rotation.set(d*rnd(i)*5,d*rnd(i+1)*5,0);o3.scale.setScalar(Math.max(0,1-d/3));o3.updateMatrix();E.pg.setMatrixAt(i,o3.matrix)}E.pg.instanceMatrix.needsUpdate=true}}
 E.obj.forEach((b,i)=>{const p=fija?1:back((t-.1-i*.3)/.55);b.w.scale.setScalar(Math.max(.001,b.s*p));if(!fija){b.w.position.y=b.y+Math.sin(t*2.2+i*2)*.1;b.w.rotation.y=b.ry+Math.sin(t*1.4+i)*.16}})}
/* ---- direcciones de arte: cada una cambia fondo, tipografía, composición, entrada, transición y portada ---- */
const c=document.createElement('canvas');c.width=CW;c.height=CH;const g=c.getContext('2d');
const TALL=CH>1400,TOP=TALL?250:170,BOT=RE?CH-390:G.formato==='historia'?CH-280:CH-170,FW={An:400,Ar:500,Mo:500,Se:400,Sg:700,Ca:700,Ru:400};
const font=(f,z)=>g.font=`${FW[f]} ${z}px ${f}`;
function txt(s,x,y,z,col,f='Ar',a='left',max=940){font(f,z);const m=g.measureText(s).width;if(m>max){z*=max/m;font(f,z)}g.fillStyle=col;g.textAlign=a;g.fillText(s,x,y);return z}
const medir=(s,f,z,max)=>{font(f,z);return Math.min(z,z*max/g.measureText(s).width)};
function parrafo(s,x,y,col,max=940,z=37,f='Ar',a='left'){if(!s)return y;font(f,z);for(const l of wrap(g,s,max).slice(0,6)){txt(l,x,y,z,col,f,a,max);y+=z*1.38}return y}
const fill=col=>{g.fillStyle=col;g.fillRect(0,0,CW,CH)};
const pill=(s,x,y,bg,fg,f='Mo',a='left',z=34)=>{if(!s)return;font(f,z);const w=g.measureText(s).width+52,x0=a==='center'?x-w/2:a==='right'?x-w:x;rr(g,x0,y,w,z+32,(z+32)/2,bg);txt(s,x0+26,y+z+9,z,fg,f)};
const boton=(e,p,bg,fg,y=BOT-50,r=64,f='An')=>{if(!e.boton||p<=0)return;g.save();g.translate(540,y);g.scale(p,p);rr(g,-390,-62,780,124,r,bg);txt(e.boton,0,20,f==='An'?56:40,fg,f,'center',700);g.restore()};
const tit=e=>(e.titulo||[]).slice(0,2);
/* cada estilo: (e,i,p,t) dibuja fondo y texto trasero, llama obj3d(rect) y dibuja el frente. p(k) = entrada 0..1 del elemento k */
const ESTILOS={
 /* tipografía gigante de borde a borde sobre color pleno */
 poster(e,i,p,t,obj3d){const [bg,fg,ac]=[[L,K,K],[K,I,L],[V,I,L]][i%3];fill(e.fondo==='rojo'?R:bg);const f=e.fondo==='rojo'?K:fg;let y=TOP;
  tit(e).forEach((s,k)=>{const z=medir(s,'An',300,1000);y+=z*1.02;g.save();g.translate((1-out(p(k)))*(k?1100:-1100),0);txt(s,40,y,z,k&&e.fondo!=='rojo'?ac:f,'An','left',1000);g.restore();y+=14});
  g.fillStyle=f;g.fillRect(40,y+20,1000,10);let yy=parrafo(e.texto,40,y+95,f,1000,40);obj3d([140,yy-30,1040,BOT+(e.boton?-120:110)]);
  pill(e.chip,40,TOP-80,f,e.fondo==='rojo'?R:bg);boton(e,back(p(2)),f,e.fondo==='rojo'?R:bg,BOT-50,10)},
 /* editorial: papel, serif, filetes, objeto dentro de un círculo */
 revista(e,i,p,t,obj3d){fill('#EDE9DC');g.fillStyle=K;g.fillRect(60,TOP-70,960,3);g.fillRect(60,TOP-58,960,1);txt((e.chip||'BORPEX').toUpperCase(),60,TOP-88,28,K,'Mo');
  let y=TOP+30;g.globalAlpha=out(p(0));tit(e).forEach((s,k)=>{const low=s.toLowerCase(),m=k?low:low.replace(/\p{L}/u,x=>x.toUpperCase()),z=medir(m,'Se',130,960);y+=z;txt(m,60,y+(1-out(p(k)))*60,z,k?V:K,'Se')});g.globalAlpha=1;
  y=parrafo(e.texto,60,y+90,K,e.texto?620:940);const y1=BOT+(e.boton?-130:70),y0=y-20,cx=e.texto?620:540,r=Math.min((y1-y0)/2,440)*out(p(1));g.beginPath();g.arc(cx,(y0+y1)/2,Math.max(1,r),0,7);g.fillStyle=e.fondo==='rojo'?R:i%2?V:L;g.fill();obj3d([cx-440,y0,cx+440,y1]);
  txt(String(i+1).padStart(2,'0'),60,y1-10,150,'rgba(11,12,10,.18)','Se');boton(e,out(p(2)),K,'#EDE9DC',BOT-50,4,'Mo')},
 /* plano técnico: grilla, objeto arriba con marcas de medida, texto abajo escrito a máquina */
 plano(e,i,p,t,obj3d){fill(e.fondo==='rojo'?'#3a0f0c':'#171046');g.strokeStyle='rgba(241,242,234,.09)';g.lineWidth=2;for(let x=0;x<CW;x+=60){g.beginPath();g.moveTo(x,0);g.lineTo(x,CH);g.stroke()}for(let y=0;y<CH;y+=60){g.beginPath();g.moveTo(0,y);g.lineTo(CW,y);g.stroke()}
  const alto=(e.texto?230:0)+(e.boton?140:0)+250,y1=BOT-alto,y0=TOP;g.strokeStyle=L;g.lineWidth=5;[[90,y0,1,1],[990,y0,-1,1],[90,y1,1,-1],[990,y1,-1,-1]].forEach(([x,y,a,b])=>{g.beginPath();g.moveTo(x+a*70,y);g.lineTo(x,y);g.lineTo(x,y+b*70);g.stroke()});
  obj3d([130,y0+20,950,y1-20]);txt(`FIG. ${i+1} — ${e.chip||'BORPEX'}`,90,y0-30,30,L,'Mo');
  let y=y1+60,n=Math.floor(p(0)*30+p(1)*30);tit(e).forEach((s,k)=>{const z=medir(s,'Sg',92,900);y+=z*1.05;const v=s.slice(0,Math.max(0,n-k*s.length));font('Sg',z);g.fillStyle=k?L:I;g.textAlign='left';g.fillText(v,90,y)});
  parrafo(e.texto,90,y+70,'#C9C6EA',900,34,'Mo');boton(e,out(p(2)),L,K,BOT-50,0,'Mo')},
 /* conversación: los títulos son mensajes */
 chat(e,i,p,t,obj3d){fill('#E6E8DD');g.fillStyle=K;g.fillRect(0,0,CW,TOP-50);g.beginPath();g.arc(100,TOP-120,44,0,7);g.fillStyle=L;g.fill();txt('?',100,TOP-103,50,K,'Sg','center');txt(e.chip||'Un cliente',170,TOP-108,40,I,'Sg');
  let y=TOP;const burbuja=(s,k,mia,z,f)=>{font(f,z);const ls=wrap(g,s,760),w=Math.max(...ls.map(l=>g.measureText(l).width))+80,h=ls.length*z*1.25+55,x=mia?1030-w:50,q=back(p(k));if(q>0){g.save();g.translate(mia?x+w:x,y);g.scale(q,q);g.translate(mia?-w:0,0);rr(g,0,0,w,h,48,mia?(e.fondo==='rojo'?R:L):'#fff');ls.forEach((l,j)=>txt(l,40,z+25+j*z*1.25,z,K,f,'left',w-60));g.restore()}y+=h+28};
  tit(e).forEach((s,k)=>burbuja(s,k,k===1,medir(s,'Sg',82,760),'Sg'));if(e.texto)burbuja(e.texto,2,false,38,'Ar');obj3d([90,y,990,BOT-(e.boton?130:0)]);boton(e,back(p(2)),K,L,BOT-50,64,'Sg')},
 /* collage: cintas torcidas, trama de puntos, nota manuscrita */
 collage(e,i,p,t,obj3d){fill([V,'#FF6A3D',K][i%3]);g.fillStyle='rgba(241,242,234,.14)';for(let x=20;x<CW;x+=44)for(let y=20;y<CH;y+=44){g.beginPath();g.arc(x,y,2+5*cl(y/CH-.4),0,7);g.fill()}
  g.save();g.translate(540,CH*.6);g.rotate(i%2?.09:-.09);rr(g,-420,-360,840,720,6,'#F4F1E6');rr(g,-150,-392,300,70,0,'rgba(198,248,42,.85)');g.restore();
  let y=TOP-20;tit(e).forEach((s,k)=>{const z=medir(s,'Ru',90,900),q=out(p(k));y+=z+62;g.save();g.translate(540,y-z*.35);g.rotate(k?.035:-.045);g.scale(1+(1-q)*2,1+(1-q)*2);g.globalAlpha=cl(q*2);font('Ru',z);const w=g.measureText(s).width+60;g.fillStyle=k?(e.fondo==='rojo'?R:L):I;g.fillRect(-w/2,-z*.85,w,z*1.55);txt(s,0,z*.3,z,K,'Ru','center',900);g.restore()});
  if(e.texto){font('Ar',37);const h=wrap(g,e.texto,860).length*51+60;rr(g,60,y+55,960,h,6,K);y=parrafo(e.texto,100,y+120,I,880)}
  obj3d([140,y+60,940,BOT-(e.boton?150:60)]);if(e.chip){g.save();g.translate(90,BOT-(e.boton?150:30));g.rotate(-.08);font('Ca',60);rr(g,-20,-62,g.measureText('↳ '+e.chip.toLowerCase()).width+40,84,8,K);txt('↳ '+e.chip.toLowerCase(),0,0,60,L,'Ca');g.restore()}boton(e,back(p(2)),K,L,BOT-45,12)},
 /* cartel: palabra enorme detrás del objeto, texto anclado abajo */
 gigante(e,i,p,t,obj3d){fill(e.fondo==='rojo'?'#140302':K);const ac=e.fondo==='rojo'?R:[L,'#A77BFF','#FF8A5C'][i%3],w=(e.fondo_texto||(tit(e)[1]||tit(e)[0]||'').replace(/[^\p{L}\p{N} ]/gu,'').split(' ').sort((a,b)=>b.length-a.length)[0]);
  g.save();g.translate(540,CH*.4);g.rotate(-Math.PI/2);const z=medir(w,'An',900,CH*.7),s=1+(1-out(p(0)))*.5;g.scale(s,s);g.globalAlpha=.9;txt(w,0,z*.36,z,ac,'An','center',CH);g.restore();
  font('Ar',37);const lt=e.texto?wrap(g,e.texto,940).length*51+50:0,alto=250+lt+(e.boton?140:0),y1=BOT-alto;obj3d([90,TOP-40,990,y1+30]);
  const gr=g.createLinearGradient(0,y1-120,0,y1+80);gr.addColorStop(0,'rgba(11,12,10,0)');gr.addColorStop(1,K);g.fillStyle=gr;g.fillRect(0,y1-120,CW,200);g.fillStyle=K;g.fillRect(0,y1+80,CW,CH);
  pill(e.chip,60,y1-10,ac,K);let y=y1+60;tit(e).forEach((s,k)=>{const q=medir(s,'Sg',100,960);y+=q*1.05;g.globalAlpha=out(p(k));txt(s,60,y+(1-out(p(k)))*50,q,k?ac:I,'Sg');g.globalAlpha=1});parrafo(e.texto,60,y+70,'#C8CABF');boton(e,out(p(2)),ac,K,BOT-50,20,'Sg')},
 /* corte en dos mitades con el objeto sobre la unión */
 split(e,i,p,t,obj3d){const col=e.fondo==='rojo'?R:[L,I,'#B89BFF'][i%3],corte=CH*(i%2?.5:.46);fill(K);g.fillStyle=col;g.beginPath();g.moveTo(0,0);g.lineTo(CW,0);g.lineTo(CW,(corte-90)*out(p(0)));g.lineTo(0,(corte+90)*out(p(0)));g.fill();
  let y=TOP;pill(e.chip,540,y-70,K,col,'Mo','center');tit(e).forEach((s,k)=>{const z=medir(s,'An',170,960);y+=z*1.1;txt(s,540,y,z,K,'An','center',960)});
  font('Ar',37);const lt=e.texto?wrap(g,e.texto,900).length*51+20:0,abajo=BOT-lt-(e.boton?140:0);obj3d([120,y+20,960,abajo]);parrafo(e.texto,540,abajo+60,I,900,37,'Ar','center');boton(e,back(p(2)),col,K)},
 /* comprobante: la escena es un ticket de papel que se imprime */
 ticket(e,i,p,t,obj3d){fill(e.fondo==='rojo'?'#4a120e':i%2?'#24124d':'#1d260a');const x0=70,x1=1010,y0=TOP-55,y1=BOT-(e.boton?125:-10),q=out(p(0)),ac=e.fondo==='rojo'?'#C4241A':V;
  g.save();g.translate(0,(1-q)*-160);g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=40;g.shadowOffsetY=18;g.fillStyle='#F6F4EA';g.beginPath();g.moveTo(x0,y0);for(let x=x0;x<x1;x+=40){g.lineTo(x+20,y0-18);g.lineTo(x+40,y0)}g.lineTo(x1,y1);for(let x=x1;x>x0;x-=40){g.lineTo(x-20,y1+18);g.lineTo(x-40,y1)}g.closePath();g.fill();g.shadowColor='transparent';
  const raya=y=>{g.strokeStyle='rgba(11,12,10,.45)';g.lineWidth=4;g.setLineDash([14,12]);g.beginPath();g.moveTo(x0+45,y);g.lineTo(x1-45,y);g.stroke();g.setLineDash([])};
  txt((e.chip||'BORPEX').toUpperCase(),540,y0+65,32,K,'Mo','center',850);raya(y0+100);let y=y0+110;tit(e).forEach((s,k)=>{const z=medir(s,'An',150,860);y+=z*1.14;g.globalAlpha=out(p(k));txt(s,540,y,z,k?ac:K,'An','center',860);g.globalAlpha=1});raya(y+45);
  y=parrafo(e.texto,540,y+115,K,840,37,'Ar','center');obj3d([140,y-20,940,y1-90]);raya(y1-80);txt(`PASO ${i+1} DE ${G.escenas.length}`,540,y1-30,28,'rgba(11,12,10,.6)','Mo','center');g.restore();boton(e,back(p(2)),L,K,BOT-45,62)},
 /* buscador: el título se tipea en la barra */
 buscador(e,i,p,t,obj3d){fill('#FBFBF7');const ac=e.fondo==='rojo'?R:V;[['Todo',60],['Mapas',200],['Imágenes',370]].forEach(([s,x],k)=>txt(s,x,TOP+200,32,k?'#8a8c83':ac,'Sg'));g.fillStyle=ac;g.fillRect(60,TOP+215,80,6);
  rr(g,40,TOP-60,1000,180,90,'#fff');g.strokeStyle=K;g.lineWidth=5;g.beginPath();g.roundRect(40,TOP-60,1000,180,90);g.stroke();const a=tit(e)[0]||'',v=a.slice(0,Math.ceil(a.length*p(0))),z=medir(a,'Sg',72,850);txt(v+(p(0)<1?'|':''),100,TOP+55,z,K,'Sg');
  let y=TOP+240;const b=tit(e)[1];if(b){const q=medir(b,'An',170,960);y+=q*1.1;g.globalAlpha=out(p(1));txt(b,60,y,q,ac,'An');g.globalAlpha=1}y=parrafo(e.texto,60,y+75,K);
  const y1=BOT-(e.boton?130:0);rr(g,40,y+20,1000,y1-y-10,40,e.fondo==='rojo'?'#2a0b09':'#15130F');obj3d([100,y+40,980,y1]);pill(e.chip,70,y+45,L,K);boton(e,back(p(2)),ac,'#fff')},
 /* agenda: hoja de cuaderno con espiral, margen y resaltador */
 agenda(e,i,p,t,obj3d){fill(e.fondo==='rojo'?'#4a120e':['#24124d','#1d260a'][i%2]);const y0=TOP-40,y1=BOT+(e.boton?-125:30);
  rr(g,50,y0,980,y1-y0,28,'#F4F1E6');g.strokeStyle='rgba(123,44,255,.16)';g.lineWidth=3;for(let y=y0+110;y<y1-20;y+=54){g.beginPath();g.moveTo(70,y);g.lineTo(1010,y);g.stroke()}g.fillStyle='rgba(255,90,79,.55)';g.fillRect(150,y0,4,y1-y0);
  for(let x=120;x<1000;x+=96){rr(g,x,y0-34,22,72,11,'#8b8d84');g.beginPath();g.arc(x+11,y0+46,13,0,7);g.fillStyle=K;g.fill()}
  txt((e.chip||'BORPEX').toLowerCase(),180,y0+125,60,V,'Ca','left',820);let y=y0+145;tit(e).forEach((s,k)=>{const z=medir(s,'Sg',100,800);y+=z*1.22;font('Sg',z);const w=g.measureText(s).width;g.fillStyle=e.fondo==='rojo'?R:L;g.fillRect(172,y-z*.52,(w+16)*out(p(k)),z*.7);g.globalAlpha=out(p(k));txt(s,180,y,z,K,'Sg','left',800);g.globalAlpha=1});
  y=parrafo(e.texto,180,y+90,K,800);obj3d([180,y-20,1000,y1-20]);txt(String(i+1),990,y0+125,70,'rgba(11,12,10,.3)','Ca','right');boton(e,back(p(2)),L,K,BOT-45,62)},
 /* pizarra: tablero oscuro con polvo de tiza, marco, títulos a mano y subrayado que se dibuja */
 pizarra(e,i,p,t,obj3d){const rj=e.fondo==='rojo',ac=rj?R:L,gr=g.createLinearGradient(0,0,0,CH);gr.addColorStop(0,rj?'#2a0f0c':'#1b231b');gr.addColorStop(1,rj?'#150605':'#0d120d');g.fillStyle=gr;g.fillRect(0,0,CW,CH);
  for(let k=0;k<320;k++){g.fillStyle=`rgba(241,242,234,${.02+.05*rnd(k+5)})`;g.beginPath();g.arc(rnd(k)*CW,rnd(k+400)*CH,1+3*rnd(k+9),0,7);g.fill()}
  g.strokeStyle='rgba(241,242,234,.5)';g.lineWidth=5;g.beginPath();g.roundRect(14,14,CW-28,CH-28,28);g.stroke();g.strokeStyle=ac;g.lineWidth=2;g.setLineDash([2,16]);g.lineCap='round';g.beginPath();g.roundRect(26,26,CW-52,CH-52,22);g.stroke();g.setLineDash([]);
  if(e.chip){font('Ca',54);const w=g.measureText(e.chip).width+60;g.save();g.translate(60,TOP-72);g.rotate(-.03);g.strokeStyle=ac;g.lineWidth=4;g.beginPath();g.roundRect(0,0,w,78,39);g.stroke();txt(e.chip,30,56,54,ac,'Ca');g.restore()}
  let y=TOP+30;tit(e).forEach((s,k)=>{const z=medir(s,'Ca',190,940),q=out(p(k));y+=z*.98;g.globalAlpha=q;txt(s,60,y+(1-q)*40,z,k?ac:I,'Ca','left',940);g.globalAlpha=1;
   if(k){font('Ca',z);const w=Math.min(940,g.measureText(s).width),n=out(p(k));g.strokeStyle=ac;g.lineWidth=8;g.beginPath();for(let x=0;x<=w*n;x+=8){const yy=y+18+Math.sin(x/38)*5;x?g.lineTo(60+x,yy):g.moveTo(60,yy)}g.stroke()}y+=26});
  y=parrafo(e.texto,60,y+95,I,940,38);obj3d([100,y-10,980,BOT-(e.boton?135:20)]);boton(e,back(p(2)),ac,K,BOT-50,24,'Sg')}};
const estilo=ESTILOS[G.estilo];if(!estilo)throw new Error('falta "estilo" válido: '+Object.keys(ESTILOS).join(', '));
const CLAROS={revista:1,chat:1,buscador:1};
function dibujar(E,e,i,t,fija){animar(E,e,t,fija);
 const p=k=>fija?1:cl((t-k*.25)/.5);
 const obj3d=([x0,y0,x1,y1])=>{const d=RE?19:15.5,upp=2*d*Math.tan(Math.PI/12)/CH,h=Math.max(200,y1-y0);E.W3.scale.setScalar(Math.min(1.15,h*upp/(E.av?6.8:4.9),(x1-x0)*upp/5));E.W3.position.set(((x0+x1)/2-540)*upp,(CH/2-(y0+y1)/2)*upp,0);
  let sh=0;if(!fija&&t<.3&&(e.impacto||e.estado))sh=1-t/.3;cam.position.set(Math.sin(t*83)*sh*.22,Math.cos(t*97)*sh*.18,d-sh*.9);gl.render(E.S,cam);g.drawImage(gl.domElement,0,0,CW,CH)};
 g.save();estilo(e,i,p,t,obj3d);g.restore();
 const claro=CLAROS[G.estilo]&&G.estilo!=='chat'||G.estilo==='split'||(G.estilo==='poster'&&(e.fondo==='rojo'||i%3===0));
 txt('BPX.',G.estilo==='chat'?1030:G.estilo==='revista'?1020:40,G.estilo==='chat'?TOP-103:G.estilo==='revista'?TOP-88:78,48,claro?K:I,'An',G.estilo==='chat'||G.estilo==='revista'?'right':'left');
 if(G.formato==='carrusel'){const n=G.escenas.length,osc=CLAROS[G.estilo]||G.estilo==='poster'&&(i%3===0||e.fondo==='rojo');for(let k=0;k<n;k++)rr(g,540-n*30+k*60,CH-60,k===i?48:20,14,7,osc?(k===i?K:'rgba(11,12,10,.3)'):(k===i?L:'rgba(241,242,234,.4)'))}
 else if(e.pie&&!e.boton)pill(e.pie,540,BOT+20,'rgba(11,12,10,.88)',I,'Mo','center',28)}
const dur=G.escenas.map(e=>e.dur||3);window.DUR=dur.reduce((a,b)=>a+b,0);
let cache={};const get=i=>cache[i]||(cache[i]=crear(G.escenas[i]));
window.imagen=i=>{dibujar(get(i),G.escenas[i],i,1,true);return c.toDataURL('image/jpeg',.93)};
const copia=document.createElement('canvas');copia.width=CW;copia.height=CH;const cg=copia.getContext('2d');
/* transición propia de cada dirección */
function transicion(q){cg.clearRect(0,0,CW,CH);cg.drawImage(c,0,0);const k=1-out(q),s=G.estilo;g.fillStyle=K;g.fillRect(0,0,CW,CH);
 if(s==='poster'||s==='split')g.drawImage(copia,k*CW,0);
 else if(s==='ticket')g.drawImage(copia,0,-k*CH);
 else if(s==='agenda'){g.save();g.translate(0,TOP-40);g.scale(1,Math.max(.02,out(q)));g.drawImage(copia,0,-(TOP-40));g.restore()}
 else if(s==='chat'||s==='buscador')g.drawImage(copia,0,k*CH);
 else if(s==='collage'){g.save();g.translate(540,CH/2);g.rotate(k*.5);g.scale(1+k,1+k);g.drawImage(copia,-540,-CH/2);g.restore()}
 else if(s==='pizarra'){const x=out(q)*CW;g.save();g.beginPath();g.rect(0,0,x,CH);g.clip();g.drawImage(copia,0,0);g.restore();g.fillStyle=L;g.fillRect(x-8,0,8,CH)}
 else if(s==='plano'){for(let y=0;y<CH;y+=120)g.drawImage(copia,0,y,CW,120,(y/120%2?1:-1)*k*CW,y,CW,120)}
 else if(s==='gigante'){const z=1+k*1.5;g.drawImage(copia,540-540*z,CH/2-CH/2*z,CW*z,CH*z)}
 else{g.fillStyle='#EDE9DC';g.fillRect(0,0,CW,CH);g.globalAlpha=out(q);g.drawImage(copia,0,0);g.globalAlpha=1}}
/* el primer cuadro del reel ya es la portada completa (miniatura) */
window.cuadro=T_=>{let a=0,i=0;while(i<dur.length-1&&T_>=a+dur[i]){a+=dur[i];i++}const t=T_-a;dibujar(get(i),G.escenas[i],i,t,i===0&&t<.9);
 if(i&&t<.3)transicion(t/.3);return c.toDataURL('image/jpeg',.92)};
