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
function placa(txt,sub,col,fg,w=4.2,h=2){const g=new T.Group();add(g,rbox(w,h,.55,.26),mat(col,.3));label(g,w,h,tex(w*200,h*200,(c,a,b)=>{t2(c,txt,a/2,sub?b*.57:b*.66,sub?b*.4:b*.46,fg);if(sub)t2(c,sub,a/2,b*.82,b*.13,fg,'Mo')}),.285);return g}
function lupa(){const g=new T.Group();add(g,new T.TorusGeometry(1,.24,32,80),mat(L,.25));add(g,new T.CircleGeometry(.86,64),mat('#bfe7ff',.05,{transparent:true,opacity:.35}));const m=add(g,new T.CapsuleGeometry(.26,1.2,12,24),mat(V,.25),1.28,-1.28,0);m.rotation.z=Math.PI/4;return g}
function check(){const g=new T.Group();const d=add(g,new T.CylinderGeometry(1,1,.4,64),mat(L,.25));d.rotation.x=Math.PI/2;const n=mat(K,.2);const a=add(g,new T.CapsuleGeometry(.13,.5,8,16),n,-.35,-.12,.28);a.rotation.z=Math.PI/4;const b=add(g,new T.CapsuleGeometry(.13,1,8,16),n,.22,.08,.28);b.rotation.z=-Math.PI/4;return g}
function equis(){const g=new T.Group();[1,-1].forEach(s=>{const o=add(g,new T.CapsuleGeometry(.28,1.7,12,24),mat(R,.25));o.rotation.z=s*Math.PI/4});return g}
function luna(){const s=new T.Shape();s.absarc(0,0,1,Math.PI*.42,Math.PI*1.78,false);s.quadraticCurveTo(-.55,-.35,Math.cos(Math.PI*.42),Math.sin(Math.PI*.42));const g=new T.Group();add(g,new T.ExtrudeGeometry(s,{depth:.25,bevelThickness:.2,bevelSize:.13,bevelSegments:10,curveSegments:48}),mat('#FFD94D',.3));return g}
const orb=(c,r)=>{const g=new T.Group();add(g,new T.SphereGeometry(r,48,48),mat(c,.15));return g};

const RW=1080,RH=1920;gl.setSize(720,1280);gl.shadowMap.enabled=false;
const cl=x=>Math.max(0,Math.min(1,x)),out=x=>1-Math.pow(1-cl(x),4),back=x=>{x=cl(x);return 1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2)};
const S=new T.Scene();S.environment=env;const cam=new T.PerspectiveCamera(30,RW/RH,.1,100);cam.position.set(0,0,19);
const sun=new T.DirectionalLight('#fff',2);sun.position.set(-4,6,8);S.add(sun);const rim=new T.DirectionalLight(L,2.4);rim.position.set(6,1,-2);S.add(rim);const r2=new T.DirectionalLight(V,2.4);r2.position.set(-7,-3,1);S.add(r2);
const lock=celu((c,w,h)=>{const gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#2d1760');gr.addColorStop(1,'#07060d');c.fillStyle=gr;c.fillRect(0,0,w,h);t2(c,'23:47',w/2,270,170,'#fff');t2(c,'lunes 7 de diciembre',w/2,335,30,'#c9c3e0','Mo')});S.add(lock);
function aviso(msg,col,fg,quien){const g=new T.Group();add(g,rbox(4.3,1.15,.3,.14),mat(col,.28));label(g,4.3,1.15,tex(860,230,(c,w,h)=>{rr(c,34,55,120,120,34,fg);t2(c,'…',94,128,70,col);t2(c,quien,190,92,34,fg,'Mo','left');t2(c,msg,190,165,52,fg,'Ar','left')}),.156);S.add(g);return g}
const MS=['¿Atienden mañana?','Se me partió una muela','¿Dónde quedan?','¿Toman mi obra social?','No aguanto el dolor','¿Hay turno hoy?'];
const T0=[2,2.9,3.6,4.2,4.7,5.1],POS=[[-.2,1.35,.8,.04],[.25,.15,1.3,-.05],[-.3,-1.05,1.8,.06],[.3,-2.2,2.2,-.04],[-.15,-3.25,2.5,.05],[.1,-.45,3.2,-.07]];
const vivos=MS.map(m=>aviso(m,I,K,'PACIENTE NUEVO')),grises=MS.map(m=>aviso(m,'#55564f','#c4c5bc','NO ENTREGADO'));
const ok=aviso('Mañana 9:00',L,K,'TURNO CONFIRMADO'),chk=check();S.add(chk);const mu=muela(true);S.add(mu);
const N=900,pg=new T.InstancedMesh(new T.BoxGeometry(.13,.13,.13),mat('#77796f',.5),N);S.add(pg);const o=new T.Object3D();const rnd=i=>{const x=Math.sin(i*91.7)*43758.5;return x-Math.floor(x)};
const c=document.createElement('canvas');c.width=RW;c.height=RH;const g=c.getContext('2d');
function titulo(a,b,t,col=L){[a,b].forEach((s,i)=>{const p=back((t-i*.25)/.45);if(p<=0||!s)return;g.save();g.translate(540,330+i*140);g.scale(p,p);let z=132;g.font=`400 ${z}px An`;const m=g.measureText(s).width;if(m>940)z*=940/m;g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=30;t2(g,s,0,0,z,i?col:I);g.restore()})}
window.DUR=18;window.draw=T_=>{const t=T_;
 [lock,...vivos,...grises,ok,chk,mu,pg].forEach(x=>x.visible=false);
 let bg=['#241650','#050409'];
 if(t<11){lock.visible=true;const zumbido=(t>.8&&t<1.5)||(t>2&&t<6)?Math.sin(t*90)*.04:0;lock.position.set(zumbido,-1.25-(t>8?out((t-8)/2)*1.2:0),-1);lock.scale.setScalar(.98+.015*t);lock.rotation.set(-.05,.22*Math.sin(t*.4),zumbido)}
 if(t>=2&&t<8.3){const quieto=t>=6;if(quieto)bg=['#2a2b27','#060606'];MS.forEach((_,i)=>{if(t<T0[i])return;const a=(quieto?grises:vivos)[i],p=back((t-T0[i])/.45),[x,y,z,rz]=POS[i];a.visible=true;a.position.set(x*p,-1.5+(y+1.5)*p,-.5+(z+.5)*p);a.scale.setScalar(.35+.6*p);a.rotation.set(0,x*-.2,rz)})}
 if(t>=8.3&&t<11){bg=['#4a1512','#090303'];pg.visible=true;const d=t-8.3;for(let i=0;i<N;i++){const k=i%6,[x,y,z]=POS[k],dx=(rnd(i)-.5)*4,dy=(rnd(i+7)-.5)*1;o.position.set(x+dx+(rnd(i+3)-.5)*d*1.6,y+dy+d*(.8*rnd(i+5))-d*d*(.6+rnd(i+9)),z+(rnd(i+11)-.3)*d);o.rotation.set(d*rnd(i)*5,d*rnd(i+1)*5,0);o.scale.setScalar(Math.max(0,1-d/3));o.updateMatrix();pg.setMatrixAt(i,o.matrix)}pg.instanceMatrix.needsUpdate=true}
 if(t>=11&&t<15){bg=['#3d5210','#070a03'];lock.visible=true;lock.position.set(0,-1.25,-1);lock.scale.setScalar(1.02);lock.rotation.set(-.05,-.2+.1*(t-11),0);if(t>12){const p=back((t-12)/.5);ok.visible=true;ok.position.set(0,-.7,1.8);ok.scale.setScalar(p*1.05);ok.rotation.set(0,-.1,.03)}if(t>12.6){const p=back((t-12.6)/.5);chk.visible=true;chk.position.set(1.45,-2.35,2);chk.scale.setScalar(p*.8);chk.rotation.set(0,-.3,.12)}}
 if(t>=15){bg=['#33430c',K];mu.visible=true;const p=back((t-15)/.6);mu.position.set(0,-.7,0);mu.scale.setScalar(.95*p);mu.rotation.set(0,Math.sin((t-15)*2)*.3,.03)}
 let sh=0;[2,2.9,3.6,4.2,4.7,5.1,6,8.3,12,15].forEach((e,k)=>{const d=t-e;if(d>=0&&d<.25)sh=Math.max(sh,(1-d/.25)*(k===6||k===7?1:.4))});
 cam.position.set(Math.sin(t*83)*sh*.22,Math.cos(t*97)*sh*.18,19-sh*.9);
 gl.render(S,cam);
 const gr=g.createRadialGradient(540,1100,60,540,1100,1250);gr.addColorStop(0,bg[0]);gr.addColorStop(1,bg[1]);g.fillStyle=gr;g.fillRect(0,0,RW,RH);g.drawImage(gl.domElement,0,0,RW,RH);
 if(t<2)titulo('23:47.','ESTÁS DURMIENDO.',t+.45);else if(t<6)titulo('ALGUIEN','TE NECESITA.',t-2);else if(t<8.3)titulo('ESTOS MENSAJES','NUNCA TE LLEGARON.',t-6,R);else if(t<11)titulo('NO TENÍAN DÓNDE.','ELIGIERON A OTRO.',t-8.3,R);else if(t<15)titulo('AHORA,','CON TU WEB.',t-11);else{titulo('¿CUÁNTAS TE','PERDISTE ANOCHE?',t-15);const p=back((t-15.8)/.4);if(p>0){g.save();g.translate(540,1500);g.scale(p,p);rr(g,-360,-70,720,140,70,L);t2(g,'ESCRIBINOS “WEB”',0,22,62,K);g.restore()}}
 [2,6,8.3,12,15].forEach(e=>{const d=t-e;if(d>=0&&d<.5){g.strokeStyle=e===6||e===8.3?R:L;g.globalAlpha=1-d/.5;g.lineWidth=22*(1-d/.5);g.beginPath();g.arc(540,1100,150+d*1500,0,7);g.stroke();g.globalAlpha=1}});
 if(t>5.95&&t<6.35||t>10.8&&t<11.15){for(let k=0;k<14;k++){const y=(Math.abs(Math.sin(k*77+t*40))*RH)|0;g.drawImage(c,0,y,RW,30,Math.sin(k*13+t*90)*70,y,RW,30)}}
 t2(g,'BPX.',60,140,62,I,'An','left');g.fillStyle=L;g.fillRect(0,0,RW*t/18,12);
 const f=Math.min(Math.abs(t-6),Math.abs(t-11));if(f<.12){g.fillStyle=`rgba(241,242,234,${.8*(1-f/.12)})`;g.fillRect(0,0,RW,RH)}
 return c.toDataURL('image/jpeg',.92)};
