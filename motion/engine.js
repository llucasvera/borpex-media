/* Motor Borpex. window.D = {tema, formato:'reel'|'post'|'historia', slides:[{tipo,etiqueta,titulo[],texto,items[],fuente}]}
   tipos: portada | lista | barras | bloques | cifra | cierre */
const D=window.D,W=1080,H=D.formato==='post'?1350:1920,c=document.getElementById('c');c.width=W;c.height=H;const g=c.getContext('2d');
const L='#C6F82A',K='#0B0C0A',I='#F1F2EA',V='#7B2CFF',O='#FF5A1F';
const TEMAS={ /* fondo, texto, acento, tinta sobre acento, patrón */
 liquido:{bg:K,fg:I,ac:L,on:K,pat:'liquido'}, lima:{bg:L,fg:K,ac:K,on:L,pat:'puntos'},
 violeta:{bg:'#17082F',fg:I,ac:L,on:K,pat:'orbitas'}, editorial:{bg:I,fg:K,ac:V,on:I,pat:'lineas'},
 senal:{bg:K,fg:I,ac:O,on:K,pat:'rejilla'}};
const T0=TEMAS[D.tema]||TEMAS.liquido;
const cl=x=>Math.max(0,Math.min(1,x)),out=x=>1-Math.pow(1-cl(x),4),back=x=>{x=cl(x);return 1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2)};
const bc=document.createElement('canvas');bc.width=216;bc.height=H/5;const bx=bc.getContext('2d'),im=bx.createImageData(216,H/5);
function fondo(t){g.fillStyle=T0.bg;g.fillRect(0,0,W,H);const p=T0.pat;
 if(p==='liquido'){const P=[[11,12,10],[11,12,10],[24,54,16],[70,130,30],[150,210,40]];for(let y=0;y<bc.height;y++)for(let x=0;x<216;x++){let u=x/70,v=y/70;u+=.9*Math.sin(v*1.3+t*.7)+.35*Math.sin(v*3.1-t);v+=.9*Math.cos(u*1.1-t*.5)+.35*Math.cos(u*2.7+t*.8);
  let n=(Math.sin(u*1.4+t*.3)+Math.sin(v*1.2-t*.4)+Math.sin((u+v)*.8))/6+.5;n=Math.floor(cl(n)*11)/11;const k=n*4,i=Math.min(3,k|0),f=k-i,q=(y*216+x)*4;for(let j=0;j<3;j++)im.data[q+j]=P[i][j]+(P[i+1][j]-P[i][j])*f;im.data[q+3]=255}
  bx.putImageData(im,0,0);g.drawImage(bc,0,0,W,H);g.fillStyle='rgba(11,12,10,.55)';g.fillRect(0,0,W,H)}
 g.save();g.lineWidth=2;
 if(p==='puntos'){g.fillStyle='rgba(11,12,10,.17)';for(let y=0;y<H;y+=54)for(let x=0;x<W;x+=54){g.beginPath();g.arc(x+27,y+27,3+4*cl(Math.sin(x/190+y/260-t*2)),0,7);g.fill()}}
 if(p==='orbitas'){const r=g.createRadialGradient(900,H*.8,0,900,H*.8,900);r.addColorStop(0,'#7B2CFF');r.addColorStop(1,'rgba(23,8,47,0)');g.fillStyle=r;g.fillRect(0,0,W,H);g.strokeStyle='rgba(255,255,255,.14)';for(let i=1;i<8;i++){g.beginPath();g.ellipse(900,H*.8,i*170,i*95,-.5,0,7);g.stroke();g.fillStyle=L;const a=t*(.9-i*.08)+i;g.beginPath();g.arc(900+Math.cos(a)*i*170*Math.cos(-.5)-Math.sin(a)*i*95*Math.sin(-.5),H*.8+Math.cos(a)*i*170*Math.sin(-.5)+Math.sin(a)*i*95*Math.cos(-.5),7,0,7);g.fill()}}
 if(p==='lineas'){g.strokeStyle='rgba(11,12,10,.12)';for(let x=70;x<W;x+=235){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke()}g.fillStyle=V;g.beginPath();g.arc(1130,H-90,175+10*Math.sin(t*2),0,7);g.fill()}
 if(p==='rejilla'){g.strokeStyle='rgba(255,255,255,.07)';for(let x=0;x<W;x+=90){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke()}for(let y=(t*40)%90;y<H;y+=90){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}const y=(t*420)%(H+300)-150,r=g.createLinearGradient(0,y-150,0,y);r.addColorStop(0,'rgba(255,90,31,0)');r.addColorStop(1,'rgba(255,90,31,.28)');g.fillStyle=r;g.fillRect(0,y-150,W,150)}
 g.restore()}
function txt(s,x,y,sz,col,f='An',a='left',max=940){g.font=`${f==='An'?400:500} ${sz}px ${f}`;const m=g.measureText(s).width;if(m>max)g.font=`${f==='An'?400:500} ${sz*max/m}px ${f}`;g.fillStyle=col;g.textAlign=a;g.fillText(s,x,y);g.textAlign='left'}
function parrafo(s,x,y,sz,col,max=940){g.font=`500 ${sz}px Ar`;g.fillStyle=col;let l='';for(const w of s.split(' ')){if(l&&g.measureText(l+' '+w).width>max){g.fillText(l,x,y);y+=sz*1.35;l=w}else l=l?l+' '+w:w}g.fillText(l,x,y);return y}
function box(x,y,w,h,r,f){g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=f;g.fill()}
function slide(s,i,t){const post=H===1350,y0=post?250:360,sz=s.tipo==='portada'?(post?210:240):(post?150:175);
 if(s.etiqueta){g.font='500 30px Mo';const w=g.measureText(s.etiqueta.toUpperCase()).width+56,p=back(t/.4);g.save();g.translate(70,y0-45);g.scale(p,p);box(0,-40,w,62,31,T0.ac);txt(s.etiqueta.toUpperCase(),28,2,30,T0.on,'Mo');g.restore()}
 let y=y0+sz*1.15;s.titulo.forEach((l,k)=>{g.save();g.beginPath();g.rect(0,y-sz*1.12,W,sz*1.32);g.clip();txt(l,70,y+(1-out((t-.1-k*.14)/.5))*sz*1.4,sz,k===s.titulo.length-1&&s.titulo.length>1?T0.ac:T0.fg);g.restore();y+=sz*1.12});
 g.save();g.globalAlpha=out((t-.5)/.5);let yy=y-sz*.45;if(s.texto)yy=parrafo(s.texto,70,yy+30,post?40:46,T0.fg)+50;g.restore();
 const top=Math.max(yy,y-sz*.5)+30,bot=post?1200:1560,al=bot-top,it=s.items||[];
 if(s.tipo==='lista'){const h=Math.min(150,al/it.length-24);it.forEach((v,k)=>{const p=back((t-.7-k*.25)/.5);if(p<=0)return;const q=top+k*(h+24);g.save();g.translate((1-p)*900,0);box(70,q,940,h,26,k===it.length-1?T0.ac:T0.fg);const col=k===it.length-1?T0.on:T0.bg;txt(String(k+1).padStart(2,'0'),110,q+h/2+18,52,col);txt(v,215,q+h/2+14,40,col,'Ar','left',760);g.restore()})}
 if(s.tipo==='barras'){const w=940/it.length-30;it.forEach((v,k)=>{const h=Math.min(al-90,520)*[.55,.78,1,.66][k%4]*back((t-.6-k*.14)/.8),x=70+k*(w+30);box(x,bot-70-h,w,Math.max(0,h),24,k===2%it.length?T0.ac:T0.fg);txt(v,x+w/2,bot-15,32,T0.fg,'Mo','center',w)})}
 if(s.tipo==='bloques'){const h=Math.min(190,al/it.length-22);it.forEach((v,k)=>{const p=back((t-.6-k*.3)/.6);if(p<=0)return;g.save();g.translate(540,top+k*(h+22)+h/2+(1-p)*800);g.rotate((1-p)*(k%2?-.4:.4));box(-470,-h/2,940,h,28,[T0.fg,T0.ac,'#7B2CFF'][k%3]);txt(v,0,26,70,[T0.bg,T0.on,I][k%3],'An','center',860);g.restore()})}
 if(s.tipo==='cifra'){txt(it[0],540,top+Math.min(al*.7,420),420*back((t-.5)/.7)+1,T0.ac,'An','center');if(it[1])txt(it[1],540,top+Math.min(al*.7,420)+80,38,T0.fg,'Mo','center')}
 if(s.tipo==='portada'||s.tipo==='cierre'){const p=back((t-.8)/.5);if(p>0){const v=s.tipo==='cierre'?(it[0]||'LINK EN LA BIO  →'):(D.formato==='post'?'DESLIZÁ  →':'MIRÁ HASTA EL FINAL  ↓');g.save();g.translate(370,Math.min(Math.max(top+90,bot-90),bot));g.scale(p,p);box(-300,-66,600,132,66,T0.ac);txt(v,0,17,48,T0.on,'An','center',520);g.restore()}}
 txt('BPX.',70,post?110:200,70,T0.fg);txt(post&&D.slides.length>1?`${i+1}/${D.slides.length}`:'@BORPEX',1010,post?102:192,30,T0.fg,'Mo','right');
 if(s.fuente)txt(s.fuente,70,post?1250:1610,26,T0.fg,'Mo');
 g.save();g.translate(540,post?1310:1700);g.rotate(-.025);g.fillStyle=T0.ac;g.fillRect(-700,-34,1400,68);const m='DISEÑO ✦ DESARROLLO WEB ✦ E-COMMERCE ✦ BRANDING ✦ ';g.font='400 40px An';const mw=g.measureText(m).width;for(let k=0;k<3;k++){g.fillStyle=T0.on;g.fillText(m,-700-(t*110+i*190)%mw+k*mw,13)}g.restore()}
const SEG=3.3;window.DUR=D.slides.length*SEG;window.still=i=>{fondo(i*1.7+2);slide(D.slides[i],i,3)};
window.draw=T=>{const i=Math.min(D.slides.length-1,T/SEG|0),t=T-i*SEG;fondo(T);slide(D.slides[i],i,t);
 for(let k=1;k<D.slides.length;k++){const d=T-k*SEG;if(Math.abs(d)<.26){const p=(d+.26)/.52;[V,I,T0.ac===K?L:T0.ac].forEach((col,j)=>{const x=-1700+3400*cl(p*1.12-j*.06);g.fillStyle=col;g.beginPath();g.moveTo(x-200,0);g.lineTo(x+1300,0);g.lineTo(x+1100,H);g.lineTo(x-400,H);g.fill()})}}
 g.fillStyle=T0.ac;g.fillRect(0,0,W*T/DUR,12)};
