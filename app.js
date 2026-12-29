/* Kućica, tijek igre, prilagodba težine, nagrade i roditeljski dio */
var N=self.Nativno||null,RO=!!self.RODITELJ,KLJ='igraonica1';
var st={v:{},ned:{},g:{},d:{},en:{},krug:0,klup:0,dar:0,pr:[],do:['kapa'],ob:{maca:['kapa']},min:60,pin:'',ime:'',po:0,salji:0,djeca:{}};
try{Object.assign(st,JSON.parse(localStorage.getItem(KLJ)||'{}'))}catch(e){}
function spremi(){try{localStorage.setItem(KLJ,JSON.stringify(st))}catch(e){}}
function $(q){return document.getElementById(q)}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'})}
function dan(t){var d=t?new Date(t):new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function danas(){var k=dan();if(!st.d[k]){st.d[k]={ms:0,n:0,t:0,br:0,k:0,plus:0};var s=Object.keys(st.d).sort();while(s.length>40)delete st.d[s.shift()]}return st.d[k]}
/* ---- glas i zvuk ---- */
function reci(t,j){t=String(t).replace(/<[^>]+>/g,' ');if(j!='en')t=t.charAt(0)+t.slice(1).toLowerCase();else t=t.toLowerCase();
 if(N){N.reci(t,j||'hr');return}
 try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t),jz=j=='en'?'en':'hr',g=speechSynthesis.getVoices().filter(function(x){return x.lang.toLowerCase().indexOf(jz)==0})[0];if(!g)return;u.voice=g;u.lang=g.lang;u.rate=.9;speechSynthesis.speak(u)}catch(e){}}
var zv=(function(){var c;function k(){if(!c){var A=self.AudioContext||self.webkitAudioContext;if(A)c=new A()}if(c&&c.state=='suspended')c.resume();return c}
 function t(f,o,d,v,tip,f2){var x=k();if(!x)return;var s=x.currentTime+(o||0),a=x.createOscillator(),g=x.createGain();a.type=tip||'triangle';a.frequency.setValueAtTime(f,s);if(f2)a.frequency.exponentialRampToValueAtTime(f2,s+d);g.gain.setValueAtTime(.0001,s);g.gain.linearRampToValueAtTime(v||.25,s+.015);g.gain.exponentialRampToValueAtTime(.0001,s+d);a.connect(g);g.connect(x.destination);a.start(s);a.stop(s+d+.02)}
 return {pop:function(n){t(330*Math.pow(1.0595,n||0),0,.14,.2,'sine',500*Math.pow(1.0595,n||0))},tik:function(){t(420,0,.05,.08,'sine')},
 ton:function(p){t(392*Math.pow(1.0595,p),0,.7,.32);t(784*Math.pow(1.0595,p),0,.4,.08,'sine')},
 da:function(){[0,4,7,12].forEach(function(p,i){t(523*Math.pow(1.0595,p),i*.08,.3,.2)})},ne:function(){t(260,0,.25,.16,'sine',190)},
 slavlje:function(){[0,4,7,12,7,12,16].forEach(function(p,i){t(523*Math.pow(1.0595,p),i*.13,.4,.22)})},
 mijau:function(){t(520,0,.18,.16,'sawtooth',860);t(860,.17,.4,.16,'sawtooth',400)},predi:function(){for(var i=0;i<16;i++)t(58+(i%2)*8,i*.075,.07,.35,'triangle')},
 njam:function(){for(var i=0;i<4;i++)t(180,i*.16,.09,.25,'square',120)},spava:function(){[7,4,0,7,4,0,2,4,2,0].forEach(function(p,i){t(330*Math.pow(1.0595,p),i*.5,.8,.14,'sine')})}}})();
/* ---- pozornica ---- */
var W=1280,H=720;
function mjera(){if(RO)return;var k=Math.min(innerWidth/1280,innerHeight/720)||1;W=innerWidth/k;H=innerHeight/k;var p=$('poz');p.style.width=W+'px';p.style.height=H+'px';p.style.transform='scale('+k+')'}
addEventListener('resize',mjera);
var sat=[],gdje='dom';
function kasnije(f,ms){var i=setTimeout(f,ms);sat.push(i);return i}
function ekran(id,h){sat.forEach(clearTimeout);sat=[];gdje=id;$('poz').innerHTML='<div class="pog" id="'+id+'">'+h+'</div>';return $(id)}
function odj(k){return st.ob[k]||(k=='maca'?['kapa']:(C.po[k][2].d||[]))}
function lik(k,z){return k=='maca'?C.maca(Object.assign({d:odj('maca')},z||{})):C.plis(Object.assign({},C.po[k][2],{d:odj(k)},z||{}))}
var DOM={kuhinja:'grgo',citaonica:'skok',radionica:'suri',glazba:'kreki',dvoriste:'bobi',potkrovlje:'cici'};
var KAMO={kuhinja:'U KUHINJU',citaonica:'U ČITAONICU',radionica:'U RADIONICU',glazba:'NA GLAZBU',dvoriste:'U DVORIŠTE',potkrovlje:'NA POTKROVLJE'};
var KLJUC={glazba:3,potkrovlje:6};
function otv(s){return !KLJUC[s]||st.krug>=KLJUC[s]}
function igreU(s){return G.filter(function(g){return g.so==s})}
function zad(g){return (st.g[g.id]||{}).z||0}
function zelja(){var m=null,b=1/0;Object.keys(DOM).filter(otv).forEach(function(s){var z=Math.max.apply(0,igreU(s).map(zad));if(z<b){b=z;m=s}});return m}
var domaciPr=Object.keys(DOM).map(function(s){return DOM[s]});
/* red poklona: dva plišanca pa jedan komad odjeće */
var DARI=(function(){var p=C.pr.map(function(x){return x[0]}).filter(function(x){return domaciPr.indexOf(x)<0}),d=Object.keys(C.dod).filter(function(x){return x!='kapa'}),r=[];while(p.length||d.length){for(var i=0;i<2&&p.length;i++)r.push(['p',p.shift()]);if(d.length)r.push(['d',d.shift()])}return r})();
/* ---- vrijeme ---- */
var zadnjiDodir=Date.now(),otkuc=Date.now();
addEventListener('pointerdown',function(){zadnjiDodir=Date.now()},true);
setInterval(function(){var s=Date.now(),r=s-otkuc;otkuc=s;if(RO||document.hidden||r>9000||s-zadnjiDodir>90000||!$('rod').hidden)return;if(gdje!='noc'){danas().ms+=r;spremi();if(gotovoDanas()&&/^(dom|soba|plisanci)$/.test(gdje))noc()}},5000);
function gotovoDanas(){return st.min>0&&danas().ms>=(st.min+danas().plus)*60000}
/* ---- kućica ---- */
function dom(){if(gotovoDanas())return noc();var z=zelja(),e=ekran('dom','<div class="trava"></div><div class="scena"><svg width="1280" height="720" viewBox="0 0 1280 720">'+C.kuca(function(k){var u='';if(DOM[k])u+='<svg x="'+(k=='kuhinja'?74:k=='dvoriste'?72:k=='glazba'?66:84)+'" y="78" width="66" height="88" viewBox="0 -30 200 262">'+lik(DOM[k])+'</svg>';
  if(k=='spavaca')st.pr.slice(-3).forEach(function(p,i){u+='<svg x="'+(118+i*28)+'" y="66" width="42" height="56" viewBox="0 -30 200 262">'+lik(p)+'</svg>'});
  if(!otv(k))u+='<rect width="220" height="190" fill="#1c2440" opacity=".72"/><image href="'+slu('locked')+'" x="82" y="32" width="56" height="56"/>'+pon2(KLJUC[k]-st.krug);return u})+'</svg>'
  +'<button class="obl" id="ob"><span>IDEMO '+KAMO[z]+'!</span></button><div class="dmaca dise" id="dm">'+C.svg(lik('maca'))+'</div>'
  +'<div class="dar">POKLON<img alt="" src="'+slu('wrapped-gift')+'"><div class="klu">'+[0,1,2].map(function(i){return i<st.klup?'<i class="on">'+sl('yarn')+'</i>':'<i></i>'}).join('')+'</div></div>'
  +(novost?'<button class="nov" id="nv">STIGLE SU NOVOSTI!</button>':'')+'<button class="rodb" id="rb">Roditelji</button></div>');
 var zs=e.querySelector('[data-s="'+z+'"]');zs.classList.add('zelja');
 [].forEach.call(e.querySelectorAll('.soba'),function(s){s.onclick=function(){udi(s.dataset.s)}});
 $('ob').onclick=function(){udi(z)};$('dm').onclick=function(){mazi($('dm'))};$('rb').onclick=function(){rod()};if($('nv'))$('nv').onclick=function(){N.ponovo()};
 if(N)N.dobro()}
function pon2(n){var s='';for(var i=0;i<n;i++)s+='<image href="'+slu('yarn')+'" x="'+(110-n*15+i*30)+'" y="98" width="28" height="28"/>';return s}
var pjes=0;function mazi(d){d.classList.remove('sko');void d.offsetWidth;d.classList.add('sko');zv.mijau();var r=['Mijau! Ja sam Dedina maca.','Volim kad me maziš.','Dedo mi je poklonio ovu kapu.','Pogodi što volim? Klupko vune!','Bok'+(st.ime?', '+st.ime:'')+'! Idemo se igrati.'];kasnije(function(){pjes%2?reci(r[pjes%r.length]):(zv.predi(),reci(r[pjes%r.length]));pjes++},500)}
function udi(s){if(s=='spavaca')return plisanci();if(s=='vrata'){var m=G.filter(function(g){return !g.slob&&otv(g.so)});m.sort(function(a,b){return zad(a)-zad(b)});return igraj(od(m.slice(0,5)))}
 if(!otv(s)){zv.ne();var n=KLJUC[s]-st.krug;reci('Ova soba je još zaključana. Odigraj još '+n+(n==1?' igru.':n<5?' igre.':' igara.'));return}soba(s)}
function gore(h){return '<div class="vrh"><button class="okr" id="kuc" aria-label="Kućica">'+sl('house')+'</button>'+h+'</div>'}
function pozadina(s){return '<div class="poz"><svg viewBox="0 0 220 190" preserveAspectRatio="xMidYMax slice">'+C.sobe[s]()+'</svg></div>'}
function soba(s){var g=igreU(s),z=g.slice().filter(function(x){return !x.slob}).sort(function(a,b){return zad(a)-zad(b)})[0];
 var e=ekran('soba',pozadina(s)+gore('<h1>'+C.im[s]+'</h1><span style="width:76px"></span>')+'<div class="lik dise" id="dm" style="width:290px">'+C.svg(lik(DOM[s]))+'</div><div class="igre '+(g.length>3?'cet':'tri')+'">'+g.map(function(x){return '<button class="kig'+(x==z?' nova':'')+'" data-g="'+x.id+'"><span class="sl">'+x.ik()+'</span>'+x.ime+'</button>'}).join('')+'</div>');
 $('kuc').onclick=dom;$('dm').onclick=function(){var d=$('dm');d.classList.remove('sko');void d.offsetWidth;d.classList.add('sko');zv.pop(4);reci('Bok! Ja sam '+C.po[DOM[s]][1]+'.')};
 [].forEach.call(e.querySelectorAll('.kig'),function(b){b.onclick=function(){igraj(GO[b.dataset.g])}});zv.pop(3);reci('Odaberi igru.')}
/* ---- težina ---- */
function razina(g){var v=st.v[g.id]||g.poc;return Math.max(1,Math.min(g.op.length,Math.floor(v+1e-6)+(st.po||0)))}
function ocijeni(g,prva,ms){var s=st.g[g.id]||(st.g[g.id]={n:0,t:0,ms:0,k:0,z:0,niz:0});s.n++;s.ms+=Math.min(ms,90000);var d=danas();d.n++;d.br+=Math.min(ms,90000);var v=st.v[g.id]||g.poc;
 if(prva){s.t++;d.t++;s.niz=Math.max(0,s.niz)+1;v+=(s.niz>=3?.3:.2)}else{s.niz=Math.min(0,s.niz)-1;v-=(s.niz<=-2?.6:.3)}
 st.v[g.id]=Math.max(1,Math.min(g.op.length+.9,v));spremi()}
/* ---- jedan krug ---- */
var HV=['Bravo!','Odlično!','Točno!','Super!','Svaka čast!','Sjajno!'];
function igraj(g){var i=0,LS=lik('maca',{o:'sreca',m:'o'}),LN=lik('maca'),spec=[];
 ekran('igra',pozadina(g.so)+gore('<div class="tr" id="tr"></div><button class="okr" id="zvk" aria-label="Ponovi">'+sl('speaker-high-volume')+'</button>')+'<div class="lik dise" id="dm">'+C.svg(LN)+'</div><div class="ploca"><div class="pit" id="pit"></div><div class="tij" id="tij"></div></div>');
 $('kuc').onclick=function(){soba(g.so)};$('dm').onclick=function(){zv.mijau()};
 function traka(){$('tr').innerHTML=pon(i,SAPA.replace('#fff8ea','#d9404a'))+pon(g.n-i,SAPA.replace('#fff8ea','#e2d3b8'))}
 function novi(){if(i>=g.n)return kraj(g);traka();var el=$('tij'),gr=0,got=0,t0=Date.now(),rec='',tim;el.innerHTML='';el.className='tij';
  var L=razina(g);if(!i&&L>g.poc&&!g.slob&&sb(2))L--; /* katkad lakši početak */
  function zl(o,ms){var d=$('dm');if(!d)return;d.innerHTML=C.svg(o);d.classList.remove('sko');void d.offsetWidth;if(o==LS)d.classList.add('sko');kasnije(function(){d.innerHTML=C.svg(LN)},ms||1200)}
  function budi(){clearTimeout(tim);tim=kasnije(function(){if(got)return;a.ponovi();var t=el.querySelector('[data-ok="1"]');if(t)t.classList.add('po');else if(a.pomoc&&g.id!='ponovi')a.pomoc();budi()},g.slob?1e8:22000)}
  var a={L:L,i:i,el:el,posl:'',$:function(q){return el.querySelector(q)},za:kasnije,lik:function(){zl(LS,400)},
   kazi:function(t,k){$('pit').textContent=t;rec=k||t;reci(rec)},ponovi:function(){reci(rec)},broj:function(n){reci(n)},
   nov:function(f){var z=st.ned[g.id]||(st.ned[g.id]=[]),k,j=0;do k=f();while(z.indexOf(String(k))>=0&&j++<40);z.push(String(k));if(z.length>14)z.shift();return k},
   na:function(q,f){a.$(q).addEventListener('click',function(){budi();if(!got)f()})},
   sve:function(q,f){[].forEach.call(el.querySelectorAll(q),function(b){b.addEventListener('click',function(){budi();if(!got)f(b)})})},
   izbor:function(o,k){var d=document.createElement('div');d.className='red';d.innerHTML=o.map(function(x){return '<button class="iz '+(k||'')+'" data-ok="'+(x.ok?1:0)+'">'+x.h+'</button>'}).join('');el.appendChild(d);a.sve('.iz[data-ok]',function(b){if(b.dataset.ok=='1'){b.classList.remove('po');b.classList.add('da');a.tocno()}else{a.krivo(b);b.classList.add('ne')}})},
   krivo:function(b,t){if(got)return;gr++;zv.ne();if(b){b.classList.remove('tre');void b.offsetWidth;b.classList.add('tre')}reci(t||od(['Pokušaj još jednom.','Skoro! Probaj opet.']));if(gr>=2){var x=el.querySelector('[data-ok="1"]');if(x)x.classList.add('po');else if(a.pomoc&&g.id!='ponovi')a.pomoc()}},
   tocno:function(lose,uci){if(got)return;got=1;clearTimeout(tim);if(!uci&&!g.slob)ocijeni(g,!gr&&!lose,Date.now()-t0);zv.da();zl(LS);i++;traka();if(uci){kasnije(novi,500);return}var h=od(HV);reci((a.posl?a.posl+(/[.!?]$/.test(a.posl)?' ':'. '):'')+h);kasnije(novi,a.posl?Math.min(4200,1700+a.posl.length*55):1500)}};
  self.zadatak=a;$('zvk').onclick=function(){a.ponovi();budi()};g.z(a);budi()}
 novi()}
function kraj(g){var s=st.g[g.id]||(st.g[g.id]={n:0,t:0,ms:0,k:0,z:0,niz:0});s.k++;s.z=Date.now();var pr=st.krug;st.krug++;danas().k++;st.klup++;var nova=Object.keys(KLJUC).filter(function(k){return KLJUC[k]==st.krug})[0],dar=st.klup>=3;spremi();
 var e=ekran('kraj','<div class="pog zavj"><div class="vel sko">'+C.svg(lik('maca',{o:'sreca',m:'o'}))+'</div><h2>BRAVO!</h2><div class="klu">'+[0,1,2].map(function(i){return i<st.klup?'<i class="on">'+sl('yarn')+'</i>':'<i></i>'}).join('')+'</div>'+(nova?'<div style="margin-top:14px;font-size:40px">OTKLJUČANO: '+C.im[nova]+'</div>':'')+'<div class="gum">'+(dar?'<button class="vg" id="pk">'+sl('wrapped-gift')+'POKLON</button>':'<button class="vg" id="jo">JOŠ</button><button class="vg" id="ku">'+sl('house')+'KUĆICA</button>')+'</div></div>');
 konfeti(e);zv.slavlje();reci('Bravo'+(st.ime?', '+st.ime:'')+'! Dobila si klupko.'+(nova?' Otključana je nova soba!':'')+(dar?' I čeka te poklon!':''));
 if(dar)$('pk').onclick=poklon;else{$('jo').onclick=function(){gotovoDanas()?noc():igraj(g)};$('ku').onclick=dom}}
function konfeti(e){var b=['#f2b632','#d9404a','#8cc46a','#fff','#7cc0de'],h='';for(var i=0;i<34;i++)h+='<i class="kon" style="left:'+sb(100)+'%;background:'+b[i%5]+';animation-delay:'+sb(14)/10+'s"></i>';e.firstChild.insertAdjacentHTML('beforeend',h)}
function poklon(){var x=DARI[st.dar];if(!x)x=['k'];
 var e=ekran('poklon','<div class="pog zavj"><h2>DODIRNI POKLON</h2><button class="pokl" id="ot">'+sl('wrapped-gift')+'</button></div>');reci('Dodirni poklon!');
 $('ot').onclick=function(){st.klup=0;var ime,sl2;if(x[0]=='p'){if(st.pr.indexOf(x[1])<0)st.pr.push(x[1]);ime=C.po[x[1]][1];sl2=C.svg(C.plis(C.po[x[1]][2]))}else if(x[0]=='d'){if(st.do.indexOf(x[1])<0)st.do.push(x[1]);ime=C.dod[x[1]][0];sl2=C.svg(C.maca({d:[x[1]]}))}else{ime='PUSA OD MACE';sl2=C.svg(lik('maca',{o:'sreca'}))}
  if(x[0]!='k')st.dar++;spremi();e=ekran('poklon','<div class="pog zavj"><div class="vel sko">'+sl2+'</div><h2>'+ime+'</h2><div class="gum"><button class="vg" id="ig">IGRAJ SE</button><button class="vg" id="ku">'+sl('house')+'KUĆICA</button></div></div>');konfeti(e);zv.slavlje();
  reci(x[0]=='p'?'Novi prijatelj! Zove se '+ime+'.':x[0]=='d'?'Nova odjeća za plišance: '+ime+'.':'Dedina maca ti šalje pusu!');$('ig').onclick=function(){plisanci(x[0]=='p'?x[1]:'maca')};$('ku').onclick=dom}}
/* ---- soba s plišancima ---- */
var HR=['strawberry','carrot','tropical-fish','cookie','honey-pot','red-apple','banana','cheese-wedge','ear-of-corn','glass-of-milk'];
function plisanci(k,nac){k=k||'maca';nac=nac||'svi';var imam=['maca'].concat(domaciPr,st.pr),svi=imam.concat(C.pr.map(function(p){return p[0]}).filter(function(p){return imam.indexOf(p)<0})),spi=nac=='spavaj';
 var red=nac=='hrani'?HR.map(function(h){return '<button data-h="'+h+'">'+sl(h)+'</button>'}):nac=='obuci'?st.do.map(function(d){return '<button data-d="'+d+'" class="'+(odj(k).indexOf(d)>=0?'on':'')+'" aria-label="'+C.dod[d][0]+'">'+C.svg(C.dod[d][1](),d=='sal'?'40 110 120 90':d=='lepeza'?'60 100 80 70':d=='naocale'?'35 50 130 60':'30 -30 140 100')+'</button>'}):svi.map(function(p){var im=imam.indexOf(p)>=0;return '<button data-p="'+p+'" class="'+(p==k?'on ':'')+(im?'':'nep')+'">'+C.svg(im?lik(p):C.plis(C.po[p][2]))+'</button>'});
 var e=ekran('plisanci',pozadina('spavaca')+(spi?'<div class="noc"></div>':'')+gore('<h1>PLIŠANCI</h1><span style="width:76px"></span>')+'<div class="imek">'+(k=='maca'?'DEDINA MACA':C.po[k][1])+'</div><div class="poz2 dise" id="dm">'+C.svg(lik(k,spi?{o:'spava'}:{}))+'</div><div class="ak">'+[['svi','SVI','cat-face'],['hrani','HRANI','strawberry'],['obuci','OBUCI','t-shirt'],['spavaj','SPAVAJ','crescent-moon']].map(function(x){return '<button data-a="'+x[0]+'" class="'+(x[0]==nac?'on':'')+'">'+sl(x[2])+x[1]+'</button>'}).join('')+'</div><div class="pol" id="pol">'+red.join('')+'</div>');
 $('kuc').onclick=dom;var d=$('dm');if(plisanci.x&&plisanci.n==nac)$('pol').scrollLeft=plisanci.x;plisanci.n=nac;$('pol').onscroll=function(){plisanci.x=this.scrollLeft};
 function sk(){d.classList.remove('sko');void d.offsetWidth;d.classList.add('sko')}
 d.onclick=function(){if(spi)return plisanci(k);sk();k=='maca'?(zv.mijau(),kasnije(zv.predi,500)):zv.pop(7)};
 [].forEach.call(e.querySelectorAll('.ak button'),function(b){b.onclick=function(){zv.pop(3);plisanci.x=0;plisanci(k,b.dataset.a);reci({svi:'Odaberi plišanca.',hrani:'Što ćemo jesti?',obuci:'Idemo se obući!',spavaj:'Laku noć!'}[b.dataset.a]);if(b.dataset.a=='spavaj')zv.spava()}});
 [].forEach.call(e.querySelectorAll('[data-p]'),function(b){b.onclick=function(){plisanci(b.dataset.p);zv.pop(5);reci(b.dataset.p=='maca'?'Dedina maca':C.po[b.dataset.p][1])}});
 [].forEach.call(e.querySelectorAll('[data-d]'),function(b){b.onclick=function(){var o=odj(k).slice(),i=o.indexOf(b.dataset.d);if(i>=0)o.splice(i,1);else{var gl=['kapa','kruna','sesir','vuna'],vr=['sal','lepeza'];o=o.filter(function(x){return !(gl.indexOf(x)>=0&&gl.indexOf(b.dataset.d)>=0||vr.indexOf(x)>=0&&vr.indexOf(b.dataset.d)>=0)});o.push(b.dataset.d)}st.ob[k]=o;spremi();plisanci(k,'obuci');zv.pop(6);reci(C.dod[b.dataset.d][0])}});
 [].forEach.call(e.querySelectorAll('[data-h]'),function(b){b.onclick=function(){var r=b.getBoundingClientRect(),p=$('poz').getBoundingClientRect(),q=p.width/W,f=document.createElement('div');f.className='leti';f.innerHTML=sl(b.dataset.h);f.style.left=(r.left-p.left)/q+20+'px';f.style.top=(r.top-p.top)/q+10+'px';e.appendChild(f);d.innerHTML=C.svg(lik(k,{m:'o'}));void f.offsetWidth;f.style.left=W/2-42+'px';f.style.top=H*.47+'px';f.style.transform='scale(.35)';kasnije(function(){f.remove();zv.njam();d.innerHTML=C.svg(lik(k,{o:'sreca'}));sk();reci(od(['Njam njam!','Fino!','Hvala!']));kasnije(function(){d.innerHTML=C.svg(lik(k))},1300)},620)}})}
/* ---- laku noć ---- */
function noc(){if(gdje=='noc')return;ekran('noc',pozadina('spavaca')+'<div class="noc"></div><div class="pog" style="display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;font-size:56px;text-align:center"><div style="width:330px" class="dise">'+C.svg(lik('maca',{o:'spava'}))+'</div>LAKU NOĆ!<div style="font-size:34px;margin-top:10px">MACA SPAVA. VIDIMO SE SUTRA.</div></div><button class="rodb" id="rb">Roditelji</button>');$('rb').onclick=function(){rod()};zv.spava();reci('Maca je umorna i ide spavati. Vidimo se sutra!')}
/* ================= RODITELJI ================= */
var ulaz=0,novost=0,azt='',gled='';
var MJ=['ned','pon','uto','sri','čet','pet','sub'];
function rodZag(n,z){return '<div class="gl"><div class="s"><h1>'+n+'</h1>'+(z?'<button class="g" id="rZ">'+z+'</button>':'')+'</div></div>'}
function zatvori(){ulaz=0;$('rod').hidden=true;$('rod').innerHTML='';dom()}
function rod(){var r=$('rod');r.hidden=false;r.scrollTop=0;if(N)N.stani();if(RO)return prati();if(!st.pin)return prvi();if(!ulaz)return pin();
 r.innerHTML=rodZag(st.ime?esc(st.ime):'Mala igraonica','Natrag u igru')+'<div class="s t">'+pregled(izvj())
 +'<h2>Pošalji izvještaj</h2><p>Pošaljite ga na svoj mobitel i otvorite u aplikaciji Igraonica Roditelj.</p><button class="b" id="rS">Pošalji izvještaj</button>'
 +'<h2>Vrijeme igranja u danu</h2><div id="rM">'+[30,45,60,90,0].map(function(m){return '<button class="g'+(st.min==m?' on':'')+'" data-m="'+m+'">'+(m?m+' min':'Bez granice')+'</button>'}).join('')+'</div><button class="g" id="rP">Danas dopusti još 15 min</button><p id="rPt">'+(danas().plus?'Danas je dodano '+danas().plus+' min.':'')+'</p>'
 +'<h2>Težina</h2><p>Igre se same prilagođavaju. Ovdje sve možete pomaknuti za jedan stupanj.</p><div id="rT">'+[[-1,'Lakše'],[0,'Prilagođeno'],[1,'Teže']].map(function(m){return '<button class="g'+(st.po==m[0]?' on':'')+'" data-t="'+m[0]+'">'+m[1]+'</button>'}).join('')+'</div>'
 +'<h2>Postavke</h2><label>Ime djeteta<input id="rI" maxlength="20" autocomplete="off" value="'+esc(st.ime)+'"></label><label>Novi PIN (4 znamenke)<input id="rN" type="tel" maxlength="4" autocomplete="off"></label><button class="b" id="rO">Spremi</button><p class="por" id="rK" role="status"></p>'
 +(N?'<h2>Glas</h2><p>Aplikacija govori hrvatskim i engleskim glasom s tableta. Ako se ne čuje, preuzmite glasove dok ste na internetu.</p><button class="g" id="rG">Isprobaj glas</button><button class="g" id="rD">Preuzmi glasove</button><h2>Ažuriranje</h2><p>Nove igre stižu same kad je tablet na internetu. Verzija sadržaja: '+N.verzija()+'.</p><button class="g" id="rA">Provjeri sada</button><p class="por" id="rAt" role="status">'+azt+'</p>':'')
 +'</div>';
 $('rZ').onclick=zatvori;$('rS').onclick=salji;
 klik('#rM button',function(b){st.min=+b.dataset.m;spremi();osv()});klik('#rT button',function(b){st.po=+b.dataset.t;spremi();osv()});
 $('rP').onclick=function(){var d=danas();if(st.min)d.plus=Math.max(d.plus,Math.ceil(d.ms/60000)-st.min)+15;spremi();osv()};
 $('rO').onclick=function(){var p=$('rN').value.trim();if(p&&!/^\d{4}$/.test(p)){$('rK').textContent='PIN mora imati točno 4 znamenke.';return}st.ime=$('rI').value.trim();if(p)st.pin=p;spremi();$('rK').textContent='Spremljeno.'};
 if(N){$('rG').onclick=function(){reci('Bok! Ja sam Dedina maca.')};$('rD').onclick=function(){N.preuzmiGlas()};$('rA').onclick=function(){$('rAt').textContent='Provjeravam…';N.provjeri()}}}
function osv(){var r=$('rod'),y=r.scrollTop;rod();r.scrollTop=y}
function klik(q,f){[].forEach.call($('rod').querySelectorAll(q),function(b){b.onclick=function(){f(b)}})}
function prvi(){$('rod').innerHTML=rodZag('Dobro došli u Malu igraonicu')+'<div class="s t"><p>Ovo je mali korak za roditelja prije prve igre.</p><label>Ime djeteta<input id="rI" maxlength="20" autocomplete="off"></label><label>Vaš PIN (4 znamenke)<input id="rN" type="tel" maxlength="4" autocomplete="off"></label><p>PIN čuva roditeljski dio. Dnevno vrijeme igranja postavljeno je na '+st.min+' min i možete ga promijeniti.</p><button class="b" id="rO">Počni</button><p class="por" id="rK" role="alert"></p></div>';
 $('rO').onclick=function(){if(!/^\d{4}$/.test($('rN').value.trim())){$('rK').textContent='Upišite PIN od točno 4 znamenke.';return}st.pin=$('rN').value.trim();st.ime=$('rI').value.trim();spremi();document.activeElement.blur();zatvori();mazi($('dm'))}}
function pin(){var a=izm(13,19),b=izm(6,9),zb=0;$('rod').innerHTML=rodZag('Roditelji','Natrag u igru')+'<div class="s t"><label>PIN<input id="rN" type="password" inputmode="numeric" maxlength="4" autocomplete="off"></label><button class="b" id="rO">Otvori</button><button class="g" id="rF">Zaboravljen PIN</button><p class="por" id="rK" role="alert"></p></div>';$('rZ').onclick=zatvori;
 $('rO').onclick=function(){var v=$('rN').value.trim();if(zb?+v==a*b:v==st.pin){ulaz=1;if(zb){st.pin='';spremi();var i=st.ime;prvi();$('rI').value=i;return}rod()}else{$('rK').textContent=zb?'Rezultat nije točan.':'PIN nije točan.';$('rN').value=''}};
 $('rN').onkeydown=function(e){if(e.key=='Enter')$('rO').click()};
 $('rF').onclick=function(){zb=1;var n=$('rN');n.type='tel';n.maxLength=5;n.value='';n.parentNode.firstChild.textContent='Koliko je '+a+' × '+b+'?';this.hidden=true;$('rK').textContent='Točan rezultat omogućuje novi PIN.'}}
/* izvještaj */
function izvj(){var d={},k=Object.keys(st.d).sort().slice(-14);k.forEach(function(x){var q=st.d[x];d[x]=[Math.round(q.ms/1000),q.n,q.t,Math.round(q.br/1000),q.k]});var g={};G.forEach(function(x){var s=st.g[x.id];if(s&&s.n)g[x.id]=[s.n,s.t,Math.round(s.ms/1000),s.k,razina(x)]});return {i:st.ime||'Dijete',t:Date.now(),m:st.min,k:st.krug,p:st.pr.length,d:d,g:g}}
function u64(s){return btoa(unescape(encodeURIComponent(s)))}function i64(s){return decodeURIComponent(escape(atob(s)))}
function vrij(s){var m=Math.round(s/60);return m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+m%60+' min':'')}
function postTxt(t,n){return n?Math.round(100*t/n)+' %':'–'}
function salji(){var D=izvj(),q=D.d[dan()]||[0,0,0,0,0],t='Mala igraonica – '+D.i+'\nDanas: '+vrij(q[0])+', zadataka: '+q[1]+', točno otprve: '+postTxt(q[2],q[1])+'\n\nZa detalje kopiraj cijelu poruku i otvori Igraonica Roditelj.\n[MI1:'+u64(JSON.stringify(D))+']';
 if(N)N.podijeli(t);else if($('rS')){var a=document.createElement('textarea');a.value=t;a.readOnly=true;$('rS').after(a);a.select()}}
function primi(t){if(!RO)return false;var m=/\[MI1:([A-Za-z0-9+\/=\s]+)\]/.exec(t||''),D;try{D=JSON.parse(i64(m[1].replace(/\s/g,'')))}catch(e){}
 if(!D||typeof D.i!='string'||!D.d||!D.g){poru='U poruci nema izvještaja. Kopirajte cijelu poruku, do zadnje uglate zagrade.';rucno=1;rod();return false}
 var s=st.djeca[D.i],z=s?s.d:{};Object.keys(z).forEach(function(k){if(!D.d[k])D.d[k]=z[k]});var K=Object.keys(D.d).filter(function(k){return /^\d{4}-\d\d-\d\d$/.test(k)}).sort().slice(-60),n={};K.forEach(function(k){n[k]=D.d[k].map(Number)});D.d=n;st.djeca[D.i]=D;gled=D.i;spremi();poru='Izvještaj je učitan.';rucno=0;rod();return true}
/* pregled: isti na tabletu i na roditeljskom mobitelu */
function pregled(D){var T=new Date(D.t),dn=[],i,mx=60*(D.m||60);for(i=6;i>=0;i--){var x=new Date(T.getFullYear(),T.getMonth(),T.getDate()-i,12),q=D.d[dan(+x)]||[0,0,0,0,0];dn.push([i?MJ[x.getDay()]:'dan',q]);mx=Math.max(mx,q[0])}
 var d=dn[6][1],u=dn.reduce(function(a,x){return a.map(function(v,j){return v+x[1][j]})},[0,0,0,0,0]);
 var gr=G.filter(function(g){return D.g[g.id]}),im={};
 var h='<h2 style="margin-top:22px">Taj dan, '+T.getDate()+'. '+(T.getMonth()+1)+'.</h2><div class="br"><div><b>'+vrij(d[0])+'</b>igranja</div><div><b>'+(+d[1])+'</b>zadataka</div><div><b>'+postTxt(d[2],d[1])+'</b>točno otprve</div><div><b>'+(d[1]?Math.round(d[3]/d[1])+' s':'–')+'</b>prosječno po zadatku</div></div>'
 +'<h2>Zadnjih 7 dana</h2><p>'+(u[1]?'Ukupno '+vrij(u[0])+', '+u[1]+' zadataka, '+postTxt(u[2],u[1])+' točno otprve.':'Još nema riješenih zadataka.')+'</p><div class="st">'+dn.map(function(x){return '<div>'+(x[1][0]?Math.round(x[1][0]/60)+' min':'')+'<i style="height:'+Math.round(120*x[1][0]/mx)+'px"></i></div>'}).join('')+'</div><div class="dn">'+dn.map(function(x){return '<span>'+(x[0]=='dan'?MJ[T.getDay()]:x[0])+'</span>'}).join('')+'</div>';
 h+='<h2>Što joj kako ide</h2>'+(gr.length?'':'<p>Ovdje će pisati koje igre idu lako, a koje teže.</p>');
 Object.keys(DOM).forEach(function(s){gr.filter(function(g){return g.so==s}).forEach(function(g){var q=D.g[g.id].map(Number),r=Math.max(1,Math.min(g.op.length,q[4]||1)),im2=g.ime.charAt(0)+g.ime.slice(1).toLowerCase();h+='<div class="vj"><span><b>'+im2+'</b><small>Sada '+g.op[r-1]+(r==g.op.length?' (najteži stupanj)':' ('+r+'. od '+g.op.length+' stupnjeva)')+'</small></span><span>'+postTxt(q[1],q[0])+'<small>'+q[0]+' zad.</small></span></div>'})});
 var tz=gr.filter(function(g){var q=D.g[g.id];return q[0]>=8&&q[1]/q[0]<.6}).map(function(g){return g.ime.toLowerCase()});
 if(tz.length)h+='<p><b>Ide teže:</b> '+tz.join(', ')+'. Odigrajte jednu takvu igru zajedno.</p>';
 return h+'<p>Odigranih krugova ukupno: '+(+D.k)+'. Osvojenih plišanaca: '+(+D.p)+'.</p>'}
var poru='',rucno=0;
function prati(){var K=Object.keys(st.djeca);if(!st.djeca[gled])gled=K[0]||'';var D=st.djeca[gled],t=D&&new Date(D.t);
 $('rod').innerHTML=rodZag(D?esc(D.i):'Igraonica Roditelj')+'<div class="s t">'+(D?'<p>Izvještaj poslan '+t.getDate()+'. '+(t.getMonth()+1)+'. u '+t.getHours()+':'+('0'+t.getMinutes()).slice(-2)+'</p>':'<h2>Prvi izvještaj u tri koraka</h2><ol><li>Na djetetovu tabletu otvorite <b>Roditelji</b>, upišite PIN i dodirnite <b>Pošalji izvještaj</b>.</li><li>Pošaljite ga sebi, na primjer mailom ili WhatsAppom, i kopirajte cijelu poruku.</li><li>Vratite se ovamo i dodirnite gumb ispod.</li></ol>')
 +(K.length>1?K.map(function(k,i){return '<button class="g'+(k==gled?' on':'')+'" data-k="'+i+'">'+esc(k)+'</button>'}).join(''):'')+'<div><button class="b" id="qZ">Zalijepi izvještaj</button></div><p class="por" role="status">'+poru+'</p>'+(rucno||!N?'<label>Zalijepite cijelu poruku<textarea id="qT"></textarea></label><button class="g" id="qU">Učitaj</button>':'')
 +(D?pregled(D)+'<h2>Uklanjanje</h2><p>Briše izvještaj samo s ovog mobitela. Napredak na tabletu ostaje.</p><button class="g" id="qB">Ukloni izvještaj</button>':'')+'</div>';poru='';
 $('qZ').onclick=function(){if(N)N.zalijepi();else $('qT').focus()};if($('qU'))$('qU').onclick=function(){primi($('qT').value)};klik('[data-k]',function(b){gled=K[+b.dataset.k];rod()});
 var s=0;if($('qB'))$('qB').onclick=function(){if(!s++){this.textContent='Sigurno ukloni?';return}delete st.djeca[gled];spremi();rod()};if(N)N.dobro()}
/* pozivi iz Android dijela */
self.novo=function(){novost=1;if(RO)N.ponovo();else if(gdje=='dom'&&$('rod').hidden)dom()};
self.azur=function(t){azt=t;if($('rAt'))$('rAt').textContent=t};
self.natrag=function(){if(RO)return false;if(!$('rod').hidden){if(!st.pin)return false;zatvori();return true}if(gdje=='igra'){$('kuc').click();return true}if(gdje=='dom'||gdje=='noc')return false;dom();return true};
document.addEventListener('contextmenu',function(e){if($('rod').hidden)e.preventDefault()});
if(RO){document.body.style.background='#fff';rod()}else{mjera();dom();if(!st.pin&&!self.PREGLED)rod()}
