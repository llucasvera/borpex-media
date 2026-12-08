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
const pantBusca=ok=>(c,w,h)=>{c.fillStyle=I;c.fillRect(0,0,w,h);rr(c,30,100,w-60,92,46,'#fff');t2(c,'dentista cerca',64,160,40,K,'Ar','left');
 [['Otro consultorio','Turnos online'],['Otro consultorio','Horarios y mapa'],['Tu consultorio','Sin información']].forEach(([a,b],i)=>{const y=230+i*215,mio=i===2;rr(c,30,y,w-60,190,32,mio?'#FFE3E0':'#fff');rr(c,52,y+30,128,128,26,mio?'#FFB8B0':L);t2(c,mio?'?':'✓',116,y+122,80,K);t2(c,a,205,y+82,36,K,'Ar','left');t2(c,b,205,y+135,28,mio?R:V,'Mo','left')})};
const pantWeb=(c,w,h)=>{c.fillStyle='#15170F';c.fillRect(0,0,w,h);t2(c,'TU CONSULTORIO',w/2,170,62,I);t2(c,'Tratamientos · Horarios · Mapa',w/2,225,24,'#B9BBB0','Mo');rr(c,40,280,w-80,330,36,V);t2(c,'¿Te duele?',w/2,420,80,I);t2(c,'Reservá ahora',w/2,500,44,I,'Ar');rr(c,40,660,w-80,130,65,L);t2(c,'PEDIR TURNO',w/2,748,58,K);['Mañana 9:00','Mañana 11:30'].forEach((s,i)=>{rr(c,40,830+i*115,w-80,95,28,'#262a1c');t2(c,s,w/2,892+i*115,36,I,'Mo')})};
/* concepto: "Tu consultorio cierra. Tu web no." */
const put=(S,o,x,y,z,s=1,ry=0,rz=0,rx=0)=>{o.position.set(x,y,z);o.scale.setScalar(s);o.rotation.set(rx,ry,rz);S.add(o)};
const SL=[
 {bg:['#2b3310',K],hora:'19:00',a:'TU CONSULTORIO CIERRA.',b:'EL DOLOR, NO.',pie:'',obj:S=>{put(S,placa('CERRADO','VOLVEMOS MAÑANA 9:00',I,K),-.55,-.1,-.6,.95,.18,-.07);put(S,muela(false),1.1,-2.05,1.2,.66,-.28,.08);put(S,orb(R,.28),-2.1,-2.6,1);put(S,orb(L,.18),2.2,.7,0)}},
 {bg:['#2d1760','#0B0718'],hora:'23:47',a:'ALGUIEN CON DOLOR',b:'TE BUSCA.',pie:'',obj:S=>{put(S,celu(pantBusca()),-.25,-1.2,0,.74,.3,.07,-.04);put(S,lupa(),1.6,-.2,1.4,.72,-.3);put(S,luna(),-2.15,.55,-.5,.65,.3,-.2)}},
 {bg:['#541b17','#120605'],hora:'23:48',a:'NO ENCUENTRA NADA.',b:'ELIGE A OTRO.',pie:'ASÍ SE PIERDE UN PACIENTE',obj:S=>{put(S,celu(pantBusca()),.35,-1.15,0,.72,-.3,-.07);put(S,equis(),-1.35,-1.8,1.5,.75,.3,.1);put(S,muela(false),-1.75,-.15,.4,.48,.3,-.2)}},
 {bg:['#3d5210',K],hora:'CON WEB',a:'VE TUS HORARIOS',b:'Y PIDE TURNO.',pie:'VOS SEGUÍS DURMIENDO',obj:S=>{put(S,celu(pantWeb),-.4,-1.2,0,.74,.28,.05);put(S,check(),1.45,-.55,1.4,.8,-.3,.1);put(S,muela(true),1.55,-1.9,1,.45,-.3,.12)}},
 {bg:['#2b3310',K],hora:'',a:'TU CONSULTORIO CIERRA.',b:'TU WEB, NO.',pie:'',cta:true,obj:S=>{put(S,muela(true),0,-.95,0,.88,-.18,.04);put(S,check(),1.95,.4,.8,.52,-.3,.15);put(S,orb(V,.34),-2.15,-1.9,.5);put(S,orb(L,.2),2,-2,1)}}];
const pantPreg=(c,w,h)=>{c.fillStyle=I;c.fillRect(0,0,w,h);rr(c,50,140,w-100,300,50,V);['¿Qué dentista','cerca atiende','hoy y acepta','mi obra social?'].forEach((s,i)=>t2(c,s,w/2,220+i*58,44,'#fff','Ar'));rr(c,50,500,w-100,420,40,'#fff');t2(c,'¿TU WEB',w/2,670,80,K);t2(c,'LO RESPONDE?',w/2,760,70,V)};
const NOTI=[
 {bg:['#3d5210',K],hora:'NOTICIA · DIC 2026',a:'GOOGLE AVISÓ:',b:'VIENEN CAMBIOS.',pie:'ANUNCIADO EL 24/11/2026',obj:S=>{put(S,lupa(),-.3,-.65,.3,1.25,-.28,.05);put(S,placa('DIC','2026',I,K,2.2,1.9),1.35,-1.75,1.2,.65,-.3,.1);put(S,orb(V,.3),-1.9,-2.1,1);put(S,orb(L,.2),2,.3,0)}},
 {bg:['#2d1760','#0B0718'],hora:'QUÉ CAMBIA',a:'APUNTA A PREGUNTAS',b:'MÁS COMPLEJAS.',pie:'TODAVÍA SIN FECHA DE INICIO',obj:S=>{put(S,celu(pantPreg),-.25,-1.2,0,.74,.26,.05);put(S,placa('?','',L,K,1.7,1.7),1.55,-.5,1.3,.8,-.3,.14);put(S,orb(V,.3),-1.9,-2,1)}},
 {bg:['#3d5210',K],hora:'QUÉ HACER HOY',a:'TRES COSAS',b:'PARA TU WEB.',pie:'',obj:S=>{['Respondé dudas reales','Datos al día','Probala en el celular'].forEach((s,i)=>{const p=new T.Group();add(p,rbox(4.4,.95,.45,.22),mat(i===2?L:I,.3));label(p,4.4,.95,tex(880,190,(c,w,h)=>t2(c,s,215,118,54,K,'Ar','left')),.232);const k=check();k.scale.setScalar(.34);k.position.set(-1.8,0,.4);p.add(k);put(S,p,(i-1)*.14,.05-i*1.12,0,.92,(i-1)*-.12,(i-1)*.025)})}},
 {bg:['#2b3310',K],hora:'BORPEX',a:'¿TU WEB ESTÁ',b:'LISTA?',pie:'',cta:true,obj:S=>{put(S,lupa(),-.1,-.75,0,1.1,-.2,.04);put(S,check(),1.5,.2,1,.6,-.3,.15);put(S,orb(V,.34),-1.9,-1.9,.5)}}];
window.slide=(i,noti)=>{const set=noti?NOTI:SL,d=set[i],S=new T.Scene();S.environment=env;const cam=new T.PerspectiveCamera(30,W/H,.1,100);cam.position.set(0,0,15.5);
 const sun=new T.DirectionalLight('#fff',2);sun.position.set(-4,6,8);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=8;S.add(sun);const rim=new T.DirectionalLight(i===2?R:L,2.4);rim.position.set(6,1,-2);S.add(rim);const r2=new T.DirectionalLight(V,2);r2.position.set(-7,-3,1);S.add(r2);
 d.obj(S);if(noti){const G=new T.Group();S.children.filter(o=>o.isMesh||o.isGroup).forEach(o=>G.add(o));G.scale.setScalar(.66);G.position.y=-1.15;S.add(G)}gl.render(S,cam);
 const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');const gr=g.createRadialGradient(540,850,50,540,850,950);gr.addColorStop(0,d.bg[0]);gr.addColorStop(1,d.bg[1]);g.fillStyle=gr;g.fillRect(0,0,W,H);
 g.drawImage(gl.domElement,0,0);
 t2(g,'BPX.',70,105,60,I,'An','left');t2(g,`${i+1}/${set.length}`,1010,100,30,I,'Mo','right');
 if(d.hora){g.font='500 38px Mo';const w=g.measureText(d.hora).width+56;rr(g,70,150,w,68,34,i===2?R:L);t2(g,d.hora,98,197,38,K,'Mo','left')}
 const y=d.hora?330:260;[[d.a,I],[d.b,i===2?R:L]].forEach(([s,col],k)=>{let z=k?132:100;g.font=`400 ${z}px An`;const m=g.measureText(s).width;if(m>940)z*=940/m;t2(g,s,70,y+k*135,z,col,'An','left')});
 /* línea de tiempo: hilo de la historia */
 const n=noti?['LA NOTICIA','QUÉ CAMBIA','QUÉ HACER','TU WEB']:['CIERRA','BUSCA','SE VA','CON WEB','TU WEB'],dx=860/(n.length-1);g.fillStyle='rgba(241,242,234,.25)';g.fillRect(110,1255,860,6);g.fillStyle=L;g.fillRect(110,1255,dx*i,6);n.forEach((s,k)=>{g.beginPath();g.arc(110+dx*k,1258,k===i?17:9,0,7);g.fillStyle=k<=i?L:'#6b6e60';g.fill();t2(g,s,110+dx*k,1310,22,k===i?L:'#9a9d90','Mo')});
 if(noti){const TX=['El 24 de noviembre Google anunció una actualización principal de su buscador para diciembre. Es la que puede mover qué páginas aparecen primero. Aún no empezó a aplicarse.','Según Google, busca entender y ordenar mejor el contenido relevante, incluso ante preguntas largas y complejas. Alcanza a todos los países e idiomas.','No hagas cambios a las apuradas. Google recomienda contenido útil, pensado para personas. Empezá por esto:','Cuando termine, esperá al menos una semana antes de sacar conclusiones. Guardá este post para revisarlo.'][i];
  g.font='500 37px Ar';g.fillStyle=I;g.textAlign='left';let l='',yy=545;for(const w of TX.split(' ')){if(l&&g.measureText(l+' '+w).width>930){g.fillText(l,70,yy);yy+=52;l=w}else l=l?l+' '+w:w}g.fillText(l,70,yy)}
 if(d.pie){g.font='500 30px Mo';const w=g.measureText(d.pie).width+48;rr(g,540-w/2,1160,w,56,28,'rgba(11,12,10,.85)');t2(g,d.pie,540,1198,30,I,'Mo')}
 if(d.cta){rr(g,190,1080,700,120,60,L);t2(g,'ESCRIBINOS “WEB”',540,1160,58,K)}
 const px=g.getImageData(0,0,W,H);let s=7;for(let p=0;p<px.data.length;p+=4){s=(s*16807)%2147483647;const q=(s%17)-8;px.data[p]+=q;px.data[p+1]+=q;px.data[p+2]+=q}g.putImageData(px,0,0);
 return c.toDataURL('image/jpeg',.93)};
