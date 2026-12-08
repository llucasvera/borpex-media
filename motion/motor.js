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
 tienda:()=>{const g=new T.Group();bx(g,3,2,.6,I,0,-.6);bx(g,.8,1.3,.2,V,-.7,-.9,.35);bx(g,1,.8,.2,L,.65,-.45,.35);for(let k=0;k<5;k++){bx(g,.68,.75,1,k%2?I:L,-1.36+k*.68,.75,.15,.3)}return g},
 burbuja:p=>{const g=placa(p.texto||'…','',p.color==='lima'?L:p.color==='violeta'?V:I,p.color==='violeta'?'#fff':K,3.6,1.5);return g},
 celu:p=>pantalla(p.pantalla),lupa:()=>lupa(),check:()=>check(),equis:()=>equis(),luna:()=>luna(),
 cartel:p=>placa(p.texto||'',p.sub||'',I,K,4.2,2),ficha:p=>placa(p.texto||'',p.sub||'',p.color==='lima'?L:I,K,2.2,1.9),
 lista:p=>{const g=new T.Group();(p.items||[]).slice(0,3).forEach((s,i)=>{const q=new T.Group();bx(q,4.4,.95,.45,i===2?L:I,0,0,0,.22);label(q,4.4,.95,tex(880,190,(c,w,h)=>fit(c,s,215,118,54,K,620,'Ar','left')),.232);const k=check();k.scale.setScalar(.34);k.position.set(-1.8,0,.4);q.add(k);q.position.set((i-1)*.14,1.15-i*1.15,0);q.rotation.set(0,(i-1)*-.1,(i-1)*.025);g.add(q)});return g}};
/* alto aproximado de cada objeto, para encuadrar sin solapes */
const ALTO={muela:4.2,casa:3.4,taza:3.2,balanza:3.6,pesa:2.4,calculadora:3.3,herramienta:3.8,tienda:2.8,burbuja:1.5,celu:5.9,lupa:3.4,check:2,equis:2.4,luna:2,cartel:2,ficha:1.9,lista:3.3};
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
/* ---- composición 2D ---- */
const c=document.createElement('canvas');c.width=CW;c.height=CH;const g=c.getContext('2d');
function bloqueTexto(e,t,fija,P){const alto=CH>1400;let y=alto?330:150;
 if(e.chip){g.font='500 36px Mo';const w=g.measureText(e.chip).width+56;y=alto?230:150;rr(g,RE?540-w/2:70,y,w,68,34,P?K:e.fondo==='rojo'?R:L);t2(g,e.chip,RE?540:98,y+46,36,P?L:K,'Mo',RE?'center':'left');y+=180}else y=alto?360:260;
 (e.titulo||[]).slice(0,2).forEach((s,i)=>{const p=fija?1:back((t-i*.22)/.45);if(p<=0)return;g.save();g.translate(RE?540:70,y+i*135);g.scale(p,p);g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=P?0:24;fit(g,s,0,0,i?132:104,P?K:i?(e.fondo==='rojo'?R:L):I,940,'An',RE?'center':'left');g.restore()});y+=135;
 if(e.texto){g.font='500 37px Ar';let yy=y+90;wrap(g,e.texto,930).slice(0,5).forEach(l=>{t2(g,l,70,yy,37,P?K:I,'Ar','left');yy+=52});y=yy}
 return y+50}
function dibujar(E,e,i,t,fija){animar(E,e,t,fija);
 /* encuadre: los objetos ocupan el espacio libre bajo el texto */
 const m=document.createElement('canvas').getContext('2d');m.font='500 37px Ar';const lineas=e.texto?Math.min(5,wrap(m,e.texto,930).length):0;
 const arriba=(CH>1400?(e.chip?545:500):(e.chip?465:395))+(lineas?lineas*52+60:0),abajo=CH-(RE?(e.boton?520:330):G.formato==='historia'?(e.boton?430:260):(e.boton?290:e.pie?210:130));
 const d=RE?19:15.5,upp=2*d*Math.tan(Math.PI/12)/CH,alto=(abajo-arriba)*upp,esc=Math.min(RE?1.15:1,alto/(E.av?6.6:5.2));
 E.W3.scale.setScalar(esc);E.W3.position.y=(CH/2-(arriba+abajo)/2)*upp;
 let sh=0;if(!fija&&t<.3&&(e.impacto||e.estado))sh=1-t/.3;cam.position.set(Math.sin(t*83)*sh*.22,Math.cos(t*97)*sh*.18,d-sh*.9);gl.render(E.S,cam);
 const bg=FONDOS[e.fondo]||FONDOS.oscuro,gr=g.createRadialGradient(540,CH*.62,60,540,CH*.62,CH*.68);gr.addColorStop(0,bg[0]);gr.addColorStop(1,bg[1]);g.fillStyle=gr;g.fillRect(0,0,CW,CH);const P=i===0;if(P){g.fillStyle=L;g.fillRect(0,0,CW,CH);const y0=lineas?arriba-10:arriba+45,h0=abajo-y0+10,gp=g.createRadialGradient(540,y0+h0/2,40,540,y0+h0/2,h0*.8);gp.addColorStop(0,'#2b3310');gp.addColorStop(1,K);rr(g,40,y0,1000,h0,56,gp)}g.drawImage(gl.domElement,0,0,CW,CH);
 if(!fija&&t<.5){g.strokeStyle=e.fondo==='rojo'?R:L;g.globalAlpha=1-t/.5;g.lineWidth=22*(1-t/.5);g.beginPath();g.arc(540,CH*.58,150+t*1500,0,7);g.stroke();g.globalAlpha=1}
 bloqueTexto(e,t,fija,P);t2(g,'BPX.',60,RE?140:105,60,P?K:I,'An','left');
 if(G.formato==='carrusel'){const n=G.escenas.length,dx=860/(n-1);t2(g,`${i+1}/${n}`,1010,100,30,P?K:I,'Mo','right');g.fillStyle=P?'rgba(11,12,10,.25)':'rgba(241,242,234,.25)';g.fillRect(110,CH-95,860,6);g.fillStyle=P?K:L;g.fillRect(110,CH-95,dx*i,6);(G.pasos||[]).forEach((s,k)=>{g.beginPath();g.arc(110+dx*k,CH-92,k===i?17:9,0,7);g.fillStyle=P?(k===i?K:'#6f8a18'):k<=i?L:'#6b6e60';g.fill();fit(g,s,110+dx*k,CH-40,22,P?K:k===i?L:'#9a9d90',dx-12,'Mo')})}
 const base=CH-(RE?430:G.formato==='historia'?340:200);
 if(e.pie&&!e.boton){g.font='500 30px Mo';const w=Math.min(960,g.measureText(e.pie).width+48),y=RE?CH-400:G.formato==='historia'?CH-330:CH-195;rr(g,540-w/2,y,w,56,28,'rgba(11,12,10,.85)');fit(g,e.pie,540,y+39,30,I,w-40,'Mo')}
 if(e.boton){const p=fija?1:back((t-.7)/.4);if(p>0){g.save();g.translate(540,base);g.scale(p,p);rr(g,-360,-64,720,128,64,P?K:L);fit(g,e.boton,0,21,58,P?L:K,650);g.restore()}}}
const dur=G.escenas.map(e=>e.dur||3);window.DUR=dur.reduce((a,b)=>a+b,0);
let cache={};const get=i=>cache[i]||(cache[i]=crear(G.escenas[i]));
window.imagen=i=>{dibujar(get(i),G.escenas[i],i,1,true);return c.toDataURL('image/jpeg',.93)};
window.cuadro=T_=>{let a=0,i=0;while(i<dur.length-1&&T_>=a+dur[i]){a+=dur[i];i++}const t=T_-a;dibujar(get(i),G.escenas[i],i,t,false);
 if(i&&t<.14){for(let k=0;k<14;k++){const y=(Math.abs(Math.sin(k*77+T_*40))*CH)|0;g.drawImage(c,0,y,CW,30,Math.sin(k*13+T_*90)*70,y,CW,30)}g.fillStyle=`rgba(241,242,234,${.6*(1-t/.14)})`;g.fillRect(0,0,CW,CH)}
 g.fillStyle=i?L:K;g.fillRect(0,0,CW*T_/window.DUR,12);return c.toDataURL('image/jpeg',.92)};
