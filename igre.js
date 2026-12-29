/* Igre. Svaka ima razine opisane u "op"; broj razina = broj opisa. */
var R={};RIJ.forEach(function(x){R[x[0]]=x});
function sl(n,k){return '<img alt="" class="'+(k||'')+'" src="'+slu(n)+'">'}
var slm={};function slu(n){if(!slm[n])slm[n]='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">'+SL[n]+'</svg>');return slm[n]}
function sr(w,k){return sl(R[w][1],k)}
function sb(n){return Math.floor(Math.random()*n)}function od(a){return a[sb(a.length)]}function izm(a,b){return a+sb(b-a+1)}
function mij(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=sb(i+1),t=a[i];a[i]=a[j];a[j]=t}return a}
function uzmi(a,n,bez){return mij(a.filter(function(x){return !bez||bez.indexOf(x)<0})).slice(0,n)}
function slova(w){return w.match(/DŽ|LJ|NJ|./g)}
function pon(n,h){var s='';for(var i=0;i<n;i++)s+=h;return s}
var SVE=RIJ.map(function(x){return x[0]}),DUZ=function(a,b){return SVE.filter(function(w){var n=slova(w).length;return n>=a&&n<=b})};
var ZIV='MACA PAS RIBA KRAVA SVINJA MIŠ LAV MEDO ZEKO KONJ PATKA SOVA ŽABA SLON OVCA KOZA MAJMUN TIGAR LISICA VUK'.split(' ');
var KEKS=['cookie','red-apple','strawberry','honey-pot','birthday-cake','carrot'];
function brojevi(t,n,min,max){var a=[t],k=0;while(a.length<n&&k++<200){var x=t+izm(-3,3);if(x>=min&&x<=max&&a.indexOf(x)<0)a.push(x)}while(a.length<n){var y=izm(min,max);if(a.indexOf(y)<0)a.push(y)}return mij(a).map(function(x){return {h:x,ok:x==t}})}
/* cilj = točan odgovor, ponuda = ostali */
var G=[
/* ---------- KUHINJA ---------- */
{id:'broji',so:'kuhinja',ime:'BROJIM',ik:function(){return sl('cookie')+'<span>5</span>'},poc:2,n:5,
 op:['broji do 10','stavlja traženi broj na tanjur, do 10','broji do 15','stavlja na tanjur do 15','broji do 20','uspoređuje brojeve do 20','broj prije i poslije, do 20'],
 z:function(a){var L=a.L,q,c;
  if(L==2||L==4){q=a.nov(function(){return L==2?izm(3,10):izm(8,15)});c=od(KEKS);a.kazi('NA TANJUR STAVI '+q,'Na tanjur stavi '+q+'.');var k=0;
   a.el.innerHTML='<div class="tanj"></div><div class="red"><button class="iz" id="p">'+sl(c)+'</button><div class="rac"><b id="b">0</b></div><button class="iz" id="m">−</button><button class="iz da" id="g">'+KV+'</button></div>';
   var cr=function(){a.$('.tanj').innerHTML=pon(k,sl(c));a.$('#b').textContent=k};
   a.na('#p',function(){if(k<20){k++;cr();zv.pop(k);a.broj(k)}});a.na('#m',function(){if(k){k--;cr();zv.pop(1)}});
   a.na('#g',function(){if(k==q)a.tocno();else{a.krivo(null,k<q?'Treba još. Dodaj!':'Malo previše. Makni nešto!')}});return}
  if(L==6){q=a.nov(function(){return od(['v','m'])+izm(3,20)+'-'+izm(3,20)});var p=q.slice(1).split('-').map(Number);if(p[0]==p[1])p[1]=p[0]>10?p[0]-2:p[0]+2;var tr=q[0]=='v'?Math.max(p[0],p[1]):Math.min(p[0],p[1]);
   a.kazi(q[0]=='v'?'KOJI JE BROJ VEĆI?':'KOJI JE BROJ MANJI?');a.izbor(p.map(function(x){return {h:x,ok:x==tr}}));return}
  if(L==7){q=a.nov(function(){return od(['+','-'])+izm(2,19)});var n=+q.slice(1),po=q[0]=='+';a.kazi(po?'KOJI BROJ IDE POSLIJE?':'KOJI BROJ IDE PRIJE?',po?'Koji broj dolazi poslije broja '+n+'?':'Koji broj dolazi prije broja '+n+'?');a.el.innerHTML='<div class="rac">'+(po?'<b>'+(n-1)+'</b><b>'+n+'</b><span class="up">?</span>':'<span class="up">?</span><b>'+n+'</b><b>'+(n+1)+'</b>')+'</div>';a.izbor(brojevi(po?n+1:n-1,4,0,21));return}
  q=a.nov(function(){return L==1?izm(3,10):L==3?izm(8,15):izm(12,20)});c=od(KEKS);a.kazi('KOLIKO IH IMA?');a.el.innerHTML='<div class="kup v">'+pon(q,sl(c))+'</div>';a.izbor(brojevi(q,L<3?3:4,1,20))}},
{id:'zbroji',so:'kuhinja',ime:'ZBRAJAM',ik:function(){return '<span>2+1</span>'},poc:2,n:5,
 op:['zbraja do 5 uz sličice','zbraja do 10 uz sličice','zbraja do 10 bez sličica','pronalazi broj koji nedostaje, do 10','zbraja do 15 uz sličice','zbraja tri broja do 10','zbraja do 20 bez sličica','pronalazi broj koji nedostaje, do 20'],
 z:function(a){var L=a.L,gr=[5,10,10,10,15,10,20,20][L-1],c=od(KEKS),p,z;
  if(L==6){p=a.nov(function(){var x=izm(1,4),y=izm(1,4);return x+'+'+y+'+'+izm(1,Math.max(1,10-x-y))}).split('+').map(Number);if(p[0]+p[1]+p[2]>10)p[2]=10-p[0]-p[1];z=p[0]+p[1]+p[2];a.kazi('KOLIKO JE TO?','Koliko je '+p.join(' plus ')+'?');a.el.innerHTML='<div class="rac"><b>'+p.join('</b>+<b>')+'</b>=<span class="up">?</span></div>';a.izbor(brojevi(z,4,1,12));return}
  p=a.nov(function(){z=L<2?izm(2,5):L==5?izm(10,15):L>6?izm(11,20):izm(4,10);var x=izm(1,z-1);if(z>10&&(x>10||z-x>10))x=10;return x+'+'+(z-x)}).split('+').map(Number);z=p[0]+p[1];
  if(L==4||L==8){a.kazi('KOJI BROJ NEDOSTAJE?',p[0]+' plus koliko je '+z+'?');a.el.innerHTML='<div class="rac"><b>'+p[0]+'</b>+<span class="up">?</span>=<b>'+z+'</b></div>';a.izbor(brojevi(p[1],4,0,L==4?10:15));return}
  a.kazi('KOLIKO JE UKUPNO?','Koliko je '+p[0]+' plus '+p[1]+'?');var sk=L<3||L==5;
  a.el.innerHTML=(sk?'<div class="red"><div class="kup">'+pon(p[0],sl(c))+'</div><span class="zn">+</span><div class="kup">'+pon(p[1],sl(c))+'</div></div>':'')+'<div class="rac" '+(sk?'style="font-size:76px"':'')+'><b>'+p[0]+'</b>+<b>'+p[1]+'</b>=<span class="up">?</span></div>';a.izbor(brojevi(z,L<3?3:4,1,gr+2))}},
{id:'oduzmi',so:'kuhinja',ime:'ODUZIMAM',ik:function(){return '<span>3−1</span>'},poc:2,n:5,
 op:['oduzima do 5 uz sličice','oduzima do 10 uz sličice','oduzima do 10 bez sličica','pronalazi broj koji nedostaje, do 10','oduzima do 15 uz sličice','oduzima do 20 bez sličica'],
 z:function(a){var L=a.L,c=od(KEKS),p=a.nov(function(){var x=L<2?izm(2,5):L<5?izm(5,10):L==5?izm(11,15):izm(11,20);return x+'-'+izm(1,Math.min(x-1,L>4?9:x-1))}).split('-').map(Number),z=p[0]-p[1];
  if(L==4){a.kazi('KOJI BROJ NEDOSTAJE?',p[0]+' minus koliko je '+z+'?');a.el.innerHTML='<div class="rac"><b>'+p[0]+'</b>−<span class="up">?</span>=<b>'+z+'</b></div>';a.izbor(brojevi(p[1],4,0,10));return}
  var sk=L<3||L==5;a.kazi(sk?'MEDO JE POJEO '+p[1]+'. KOLIKO OSTAJE?':'KOLIKO OSTAJE?',sk?'Bilo je '+p[0]+'. Medo je pojeo '+p[1]+'. Koliko ostaje?':'Koliko je '+p[0]+' minus '+p[1]+'?');
  a.el.innerHTML=(sk?'<div class="kup v">'+pon(z,sl(c))+pon(p[1],sl(c,'oj'))+'</div>':'')+'<div class="rac" '+(sk?'style="font-size:76px"':'')+'><b>'+p[0]+'</b>−<b>'+p[1]+'</b>=<span class="up">?</span></div>';a.izbor(brojevi(z,L<3?3:4,0,L<5?10:20))}},
/* ---------- ČITAONICA ---------- */
{id:'rijec',so:'citaonica',ime:'ČITAM',ik:function(){return sl('cat-face')},poc:2,n:5,
 op:['čita riječi od 3 slova','čita riječi od 4 slova','čita riječi od 4 do 5 slova','čita riječi od 5 do 6 slova','čita duge riječi','bira pravu riječ za sličicu','razlikuje slične riječi'],
 z:function(a){var L=a.L,p=L==1?DUZ(3,3):L==2?DUZ(3,4):L==3?DUZ(4,5):L==4?DUZ(5,6):L==5?DUZ(6,9):SVE,w=a.nov(function(){return od(p)});
  if(L==7){var sli=[],sv=slova(w),k=0,zam={A:'EO',E:'AI',I:'EU',O:'UA',U:'OI',B:'PD',P:'BR',D:'BT',T:'DK',S:'ŠZ',Š:'SŽ',Č:'CŽ',Ž:'ZŠ',Z:'ŽS',M:'NV',N:'MR',K:'GT',G:'KD',R:'LN',L:'RJ',V:'FM',J:'LI',C:'ČS'};while(sli.length<2&&k++<90){var i=sb(sv.length-1),q=sv.slice();if(!zam[q[i]])continue;q[i]=od(zam[q[i]].split(''));q=q.join('');if(q!=w&&!R[q]&&sli.indexOf(q)<0)sli.push(q)}
   a.kazi('KOJA JE RIJEČ TOČNA?');a.el.innerHTML=sr(w,'pred');a.izbor(mij([{h:w,ok:1}].concat(sli.map(function(x){return {h:x}}))),'rij');a.posl=w;return}
  if(L==6){var c=slova(w)[0],is=SVE.filter(function(x){return x!=w&&(slova(x)[0]==c||Math.abs(x.length-w.length)<1)});a.kazi('ŠTO JE NA SLICI?');a.el.innerHTML=sr(w,'pred');a.izbor(mij([{h:w,ok:1}].concat(uzmi(is.length>3?is:SVE,3,[w]).map(function(x){return {h:x}}))),'rij');a.posl=w;return}
  a.kazi('PROČITAJ I PRONAĐI SLIČICU');a.el.innerHTML='<div class="rije">'+w+'</div>';var is2=p.filter(function(x){return x!=w&&x[0]==w[0]}),o=uzmi(L>2?is2:[],1).concat(uzmi(p,4,[w]));o=o.filter(function(x,i){return o.indexOf(x)==i}).slice(0,L<3?2:3);
  a.izbor(mij([w].concat(o)).map(function(x){return {h:sr(x),ok:x==w}}));a.posl=w}},
{id:'slazi',so:'citaonica',ime:'SLAŽEM',ik:function(){return '<span style="background:#f2b632;border-radius:18px;padding:14px 18px 2px">A</span>'},poc:2,n:4,
 op:['slaže 3 slova uz pomoć','slaže riječ od 3 do 4 slova','slaže riječ od 4 do 5 slova','slaže 5 slova uz jedno slovo viška','slaže 6 slova uz dva slova viška','slaže duge riječi'],
 z:function(a){var L=a.L,p=[DUZ(3,3),DUZ(3,4),DUZ(4,5),DUZ(5,5),DUZ(6,6),DUZ(7,9)][L-1],w=a.nov(function(){return od(p)}),s=slova(w),i=0,vi=[0,0,0,1,2,1][L-1];
  var t=mij(s.concat(uzmi('A E I O U M S T K R N L'.split(' '),vi,s)));if(t.slice(0,s.length).join('')==w)t.reverse();a.kazi('SLOŽI RIJEČ','Složi riječ '+w.toLowerCase()+'.');
  a.el.innerHTML='<div class="red">'+sr(w,'pred')+'</div><div class="mj">'+s.map(function(x){return '<span>'+(L==1?x:'')+'</span>'}).join('')+'</div><div class="red">'+t.map(function(x){return '<button class="sl1" data-x="'+x+'">'+x+'</button>'}).join('')+'</div>';
  a.pomoc=function(){var b=[].filter.call(a.el.querySelectorAll('.sl1:not(.ne)'),function(b){return b.dataset.x==s[i]})[0];if(b)b.classList.add('po')};
  a.sve('.sl1',function(b){if(b.dataset.x==s[i]){b.classList.remove('po');b.classList.add('ne');var m=a.el.querySelectorAll('.mj span')[i];m.textContent=s[i];m.classList.add('on');zv.pop(++i+4);if(i==s.length){a.posl=w;a.tocno()}}else a.krivo(b)})}},
{id:'recenica',so:'citaonica',ime:'REČENICE',ik:function(){return sl('dog-face')+sl('soccer-ball')},poc:1,n:5,
 op:['čita rečenicu od 3 riječi','razlikuje slične rečenice','čita gdje se tko nalazi (na, ispod, pored)','čita dvije rečenice'],
 z:function(a){var L=a.L,JE={RIBA:'RIBU',JABUKA:'JABUKU',KRUŠKA:'KRUŠKU',BANANA:'BANANU',JAGODA:'JAGODU',MRKVA:'MRKVU',TORTA:'TORTU',SIR:'SIR',KRUH:'KRUH',KEKS:'KEKS'},IM=Object.assign({LOPTA:'LOPTU',KNJIGA:'KNJIGU',BALON:'BALON',KRUNA:'KRUNU',KAPA:'KAPU',GITARA:'GITARU',BUBANJ:'BUBANJ',POKLON:'POKLON',KLJUČ:'KLJUČ',CVIJET:'CVIJET',ROBOT:'ROBOTA',KIŠOBRAN:'KIŠOBRAN'},JE);
  var zi=ZIV.filter(function(x){return x!='RIBA'}),sli=function(x){return x.map(function(y){return sr(y)}).join('')},o,q,rec;
  if(L==3){var MJ={KREVET:['KREVETU','KREVETA'],STOLICA:['STOLICI','STOLICE'],DRVO:['DRVU','DRVA'],KUĆA:['KUĆI','KUĆE']},g=['NA','ISPOD','PORED'];q=a.nov(function(){return od(zi)+'-'+od(g)+'-'+od(Object.keys(MJ))}).split('-');rec=q[0]+' JE '+q[1]+' '+MJ[q[2]][q[1]=='NA'?0:1]+'.';a.kazi('PROČITAJ I PRONAĐI SLIKU');a.el.innerHTML='<div class="rec">'+rec+'</div>';
   var cr=function(x){var A=sr(q[0]).replace('<img','<img style="width:78px;height:78px"'),B=sr(q[2]);return '<span style="display:flex;align-items:center;justify-content:center;flex-direction:'+(x=='PORED'?'row':'column')+'">'+(x=='ISPOD'?B+A:A+B)+'</span>'};a.izbor(mij(g).map(function(x){return {h:cr(x),ok:x==q[1]}}),'par" style="height:230px');a.posl=rec;return}
  var je=L<4&&sb(2),M=je?JE:IM,ob=Object.keys(M);q=a.nov(function(){return od(zi)+'-'+od(ob)+(L==4?'-'+od(zi)+'-'+od(ob):'')}).split('-');
  if(L==4){if(q[2]==q[0])q[2]=uzmi(zi,1,[q[0]])[0];if(q[3]==q[1])q[3]=uzmi(ob,1,[q[1]])[0];rec=q[0]+' IMA '+M[q[1]]+'.<br>'+q[2]+' IMA '+M[q[3]]+'.';o=[[q[0],q[1],q[2],q[3]],[q[0],q[3],q[2],q[1]],[q[2],q[1],q[0],uzmi(ob,1,[q[1],q[3]])[0]]];
   a.kazi('PROČITAJ I PRONAĐI SLIKU');a.el.innerHTML='<div class="rec">'+rec+'</div>';a.izbor(mij(o.map(function(x,i){return {h:'<span><span class="red">'+sr(x[0])+sr(x[1])+'</span><span class="red">'+sr(x[2])+sr(x[3])+'</span></span>',ok:!i}})),'par" style="height:250px');a.posl=rec.replace('<br>',' ');return}
  rec=q[0]+(je?' JEDE ':' IMA ')+M[q[1]]+'.';var z2=uzmi(zi,1,[q[0]])[0],o2=uzmi(ob,1,[q[1]])[0];o=L==1?[q,[z2,o2],uzmi(zi,1,[q[0],z2]).concat(uzmi(ob,1,[q[1],o2]))]:[q,[q[0],o2],[z2,q[1]]];
  a.kazi('PROČITAJ I PRONAĐI SLIKU');a.el.innerHTML='<div class="rec">'+rec+'</div>';a.izbor(mij(o.map(function(x,i){return {h:sli(x),ok:!i}})),'par');a.posl=rec}},
/* ---------- RADIONICA ---------- */
{id:'niz',so:'radionica',ime:'NIZOVI',ik:function(){return '<span style="color:#d9404a">●</span><span style="color:#2f6fb5">■</span>'},poc:1,n:5,
 op:['nastavlja niz od dva člana','nastavlja niz s ponavljanjem','nastavlja niz od tri člana','nastavlja složenije nizove','nastavlja niz brojeva','broji po dva','pronalazi što nedostaje u sredini niza'],
 z:function(a){var L=a.L,s,m,o,q;a.kazi('ŠTO DOLAZI NA PRAZNO MJESTO?');
  if(L==5||L==6){q=a.nov(function(){return (L==5?od([1,-1]):od([2,2,-2]))+'/'+izm(0,9)}).split('/').map(Number);var pc=q[0]<0?q[1]+11:q[1]+1;s=[0,1,2,3,4].map(function(i){return pc+i*q[0]});m=L==5?izm(2,4):4;o=brojevi(s[m],4,0,24)}
  else{var u=[['AB'],['AAB','ABB'],['ABC'],['AABB','ABBA','ABAC'],0,0,['ABC','AAB','ABCB','AABB']][L-1],f=a.nov(function(){return od(u)+':'+uzmi(SVE,4).join(',')}).split(':'),b=f[1].split(','),ob=f[0],n=ob.length<3?5:7;s=[];for(var i=0;i<n;i++)s.push(b['ABC'.indexOf(ob[i%ob.length])]);m=L==7?izm(3,5):n-1;o=mij(b.slice(0,L<3?3:4)).map(function(x){return {h:sr(x),ok:x==s[m]}});s=s.map(function(x){return sr(x)})}
  a.el.innerHTML='<div class="red niz">'+s.map(function(x,i){return i==m?'<span class="up">?</span>':'<span>'+x+'</span>'}).join('')+'</div>';a.izbor(o)}},
{id:'uljez',so:'radionica',ime:'ULJEZ',ik:function(){return sl('red-apple')+sl('pear')+sl('dog-face')},poc:2,n:5,
 op:['pronalazi uljeza među 3 sličice','pronalazi uljeza među 4 sličice','pronalazi uljeza među 6 sličica','pronalazi finije razlike'],
 z:function(a){var L=a.L,K={'životinje':'PAS KRAVA SLON LAV KONJ OVCA TIGAR ŽABA','voće':'JABUKA KRUŠKA BANANA LIMUN JAGODA TREŠNJA','vozila':'AUTO AVION BROD BICIKL VLAK TRAKTOR','odjeća':'KAPA ČARAPE HALJINA RUKAVICE HLAČE','glazbala':'GITARA BUBANJ TRUBA ZVONO','na nebu':'SUNCE MJESEC ZVIJEZDA OBLAK DUGA'},
  F=[['životinje koje lete','PČELA LEPTIR SOVA PATKA','SLON KRAVA LAV KONJ'],['životinje iz mora','RIBA DUPIN KIT RAK','OVCA LAV KOZA MIŠ'],['divlje životinje','LAV TIGAR VUK LISICA','KRAVA OVCA KOZA'],['domaće životinje','KRAVA OVCA KOZA KONJ','LAV TIGAR SLON'],['crvene stvari','JABUKA JAGODA SRCE TREŠNJA','BANANA LIMUN MRKVA'],['ono što vozi po cesti','AUTO BICIKL TRAKTOR','BROD AVION RAKETA'],['slatko','TORTA KEKS SLADOLED MED','SIR KRUH JAJE']],n=[2,3,5,3][L-1],q,i,k,t;
  if(L==4){q=a.nov(function(){return sb(F.length)+'-'+sb(9)});i=F[+q.split('-')[0]];k=i[0];t=od(i[2].split(' '));i=uzmi(i[1].split(' '),3)}
  else{var im=Object.keys(K);q=a.nov(function(){k=od(im);return k+'-'+od(uzmi(im,1,[k])).toString()});k=q.split('-')[0];t=od(K[q.split('-')[1]].split(' '));i=uzmi(K[k].split(' '),n)}
  a.kazi('ŠTO NE PRIPADA?','Pronađi uljeza. Što ne pripada ostalima?');a.izbor(mij([{h:sr(t),ok:1}].concat(i.map(function(x){return {h:sr(x)}}))));a.posl='Uljez je '+t+'. Ostalo '+(k=='na nebu'?'je na nebu':k=='slatko'?'je slatko':'su '+k)+'.';if(/voće|odjeća|ono što/.test(k))a.posl=a.posl.replace('Ostalo su','Ostalo je')}},
{id:'sjena',so:'radionica',ime:'SJENE',ik:function(){return sl('duck')+sl('duck','sj')},poc:1,n:5,
 op:['pronalazi sjenu među 3','pronalazi sjenu među 4','pronalazi sličicu prema sjeni','razlikuje okrenute sjene'],
 z:function(a){var L=a.L;if(L==4){var A='KOZA PIJETAO PATKA GITARA OLOVKA KORNJAČA DUPIN PUŽ TRAKTOR SLON'.split(' '),w=a.nov(function(){return od(A)});a.kazi('KOJA JE SJENA JEDNAKO OKRENUTA?');a.el.innerHTML=sr(w,'pred');a.izbor(mij(['none','scaleX(-1)','rotate(180deg)','rotate(90deg)']).map(function(t){return {h:'<span style="transform:'+t+'">'+sr(w,'sj')+'</span>',ok:t=='none'}}));return}
  var q=a.nov(function(){return od(SVE)}),o=mij([q].concat(uzmi(SVE,L==1?2:3,[q])));a.kazi(L==3?'ČIJA JE OVO SJENA?':'PRONAĐI SJENU');a.el.innerHTML=sr(q,'pred'+(L==3?' sj':''));a.izbor(o.map(function(x){return {h:sr(x,L==3?'':'sj'),ok:x==q}}))}},
{id:'slika',so:'radionica',ime:'SLAGALICA',ik:function(){return sl('puzzle-piece')},poc:1,n:2,
 op:['slaže sliku od 4 dijela','slaže sliku od 6 dijelova','slaže sliku od 9 dijelova','slaže sliku od 12 dijelova','slaže sliku od 16 dijelova'],
 z:function(a){var d=[[2,2],[3,2],[3,3],[4,3],[4,4]][a.L-1],X=d[0],Y=d[1],N=X*Y,k=a.nov(function(){return od(['maca'].concat(C.pr.map(function(p){return p[0]})))+'-'+od(['kuhinja','citaonica','glazba','spavaca','radionica','potkrovlje','dvoriste'])}).split('-');
  var u=C.sobe[k[1]]()+'<svg x="55" y="42" width="110" height="144" viewBox="0 -30 200 262">'+(k[0]=='maca'?C.maca():C.plis(C.po[k[0]][2]))+'</svg>',W=560,H=440,p=[];for(var i=0;i<N;i++)p.push(i);do{p=mij(p)}while(p.every(function(x,i){return x==i}));var iz=-1;
  a.kazi('SLOŽI SLIKU','Složi sliku. Dodirni dva dijela da zamijene mjesta.');a.el.innerHTML='<div class="plo" style="grid-template-columns:repeat('+X+','+W/X+'px)"></div>';var P=a.$('.plo');
  p.forEach(function(){var b=document.createElement('button');b.style.height=H/Y+'px';P.appendChild(b)});var B=P.children;
  function cr(i){var q=p[i];B[i].innerHTML='<svg width="100%" height="100%" style="overflow:hidden" preserveAspectRatio="none" viewBox="'+(220/X*(q%X))+' '+(190/Y*Math.floor(q/X))+' '+220/X+' '+190/Y+'">'+u+'</svg>'}
  p.forEach(function(_,i){cr(i)});a.sve('.plo button',function(b){var i=[].indexOf.call(B,b);if(iz<0){iz=i;b.classList.add('on');zv.pop(2);return}B[iz].classList.remove('on');if(iz!=i){var t=p[iz];p[iz]=p[i];p[i]=t;cr(iz);cr(i);zv.pop(5)}iz=-1;if(p.every(function(x,i){return x==i})){P.classList.add('gt');a.tocno()}})}},
/* ---------- GLAZBA ---------- */
{id:'ponovi',so:'glazba',ime:'PONOVI',ik:function(){return sl('bell')},poc:1,n:3,
 op:['pamti 2 tona','pamti 3 tona','pamti 4 tona','pamti 5 tonova','pamti 6 tonova','pamti 7 tonova'],
 z:function(a){var L=a.L,n=L<3?3:4,q=a.nov(function(){var s='';for(var i=0;i<=L;i++)s+=sb(n);return s}),b=['#d9404a','#f2b632','#2f8f83','#2f6fb5'],i=0,moze=0,T=[0,2,4,7];
  a.kazi('SLUŠAJ PA PONOVI','Slušaj, pa ponovi.');a.el.innerHTML='<div class="red">'+b.slice(0,n).map(function(c,j){return '<button class="zv" style="background:'+c+'">'+C.svg(C.plis([C.po.kreki,C.po.mrvica,C.po.skok,C.po.lija][j][2]))+'</button>'}).join('')+'</div><button class="iz" id="p" style="height:110px">'+sl('speaker-high-volume')+'</button>';
  var Z=a.el.querySelectorAll('.zv');function sv(j){zv.ton(T[j]);Z[j].classList.add('on');a.za(function(){Z[j].classList.remove('on')},330)}
  function pus(){moze=0;i=0;q.split('').forEach(function(x,j){a.za(function(){sv(+x)},600*j+300)});a.za(function(){moze=1},600*q.length+200)}
  a.za(pus,1500);a.na('#p',function(){if(moze)pus()});a.pomoc=pus;a.sve('.zv',function(z){if(!moze)return;var j=[].indexOf.call(Z,z);sv(j);if(j==+q[i]){if(++i==q.length){moze=0;a.za(function(){a.tocno()},450)}}else{moze=0;a.krivo(null,'Poslušaj još jednom.');a.za(pus,1500)}})}},
{id:'glasanje',so:'glazba',ime:'TKO TO KAŽE?',ik:function(){return '<span style="font-size:54px">MIJAU</span>'},poc:1,n:5,
 op:['čita glasanje životinja, 3 ponuđene','čita glasanje životinja, 4 ponuđene','bira glasanje za životinju'],
 z:function(a){var O={MACA:'MIJAU',PAS:'VAU VAU',KRAVA:'MUUU',OVCA:'BEEE',KONJ:'IHAHA',PIJETAO:'KUKURIKU',PATKA:'KVA KVA',ŽABA:'KRE KRE',PČELA:'ZUM ZUM',ZMIJA:'SSSS',MIŠ:'CI CI',LAV:'GRRR',VUK:'AUUU',SOVA:'HU HU',SVINJA:'ROK ROK'},im=Object.keys(O),w=a.nov(function(){return od(im)}),o=mij([w].concat(uzmi(im,a.L==1?2:3,[w])));a.posl=w+' kaže '+O[w];
  if(a.L==3){a.kazi('KAKO SE GLASA?');a.el.innerHTML=sr(w,'pred');a.izbor(o.map(function(x){return {h:O[x],ok:x==w}}),'rij')}else{a.kazi('TKO TO KAŽE?');a.el.innerHTML='<div class="rije">'+O[w]+'</div>';a.izbor(o.map(function(x){return {h:sr(x),ok:x==w}}))}}},
{id:'sviraj',so:'glazba',ime:'SVIRAM',ik:function(){return sl('guitar')+sl('drum')},poc:1,n:1,slob:1,op:['slobodno svira'],
 z:function(a){a.kazi('SVIRAJ ŠTO ŽELIŠ!');var b=['#d9404a','#e4712f','#f2a81c','#6fb04a','#2f8f83','#4aa3c7','#2f6fb5','#7b3f8c'];a.el.innerHTML='<div class="red" style="flex-wrap:nowrap">'+['DO','RE','MI','FA','SO','LA','TI','DO'].map(function(x,i){return '<button class="ks" style="background:'+b[i]+';height:'+(400-i*22)+'px">'+x+'</button>'}).join('')+'</div>';
  var K=a.el.querySelectorAll('.ks');[].forEach.call(K,function(k,i){k.addEventListener('pointerdown',function(e){e.preventDefault();zv.ton([0,2,4,5,7,9,11,12][i]);k.classList.add('on');a.lik('sreca');a.za(function(){k.classList.remove('on')},200)})})}},
/* ---------- DVORIŠTE ---------- */
{id:'labirint',so:'dvoriste',ime:'LABIRINT',ik:function(){return sl('yarn')},poc:1,n:3,
 op:['mali labirint','srednji labirint','veći labirint','veliki labirint','vrlo velik labirint'],
 z:function(a){var d=[[5,3],[6,4],[8,5],[10,6],[12,7]][a.L-1],X=d[0],Y=d[1],v=100,o=[],i,x=0,y=0,put=[[0,0]],vi={};for(i=0;i<X*Y;i++)o.push({});vi['0,0']=1;
  var S=[[1,0,'d','l'],[-1,0,'l','d'],[0,1,'b','t'],[0,-1,'t','b']];while(put.length){var c=put[put.length-1],m=mij(S).filter(function(s){var a=c[0]+s[0],b=c[1]+s[1];return a>=0&&b>=0&&a<X&&b<Y&&!vi[a+','+b]})[0];if(!m){put.pop();continue}var n=[c[0]+m[0],c[1]+m[1]];o[c[1]*X+c[0]][m[2]]=1;o[n[1]*X+n[0]][m[3]]=1;vi[n]=1;put.push(n)}
  var z='';for(i=0;i<X*Y;i++){var cx=i%X*v,cy=Math.floor(i/X)*v;if(!o[i].d&&i%X<X-1)z+='M'+(cx+v)+' '+cy+'v'+v;if(!o[i].b&&cy<(Y-1)*v)z+='M'+cx+' '+(cy+v)+'h'+v}
  a.kazi('DOVEDI MACU DO KLUPKA','Prstom vuci macu do klupka.');a.el.innerHTML='<div class="polje"><svg viewBox="-14 -14 '+(X*v+28)+' '+(Y*v+28)+'"><rect x="-6" y="-6" width="'+(X*v+12)+'" height="'+(Y*v+12)+'" rx="18" fill="#cdeab0" stroke="#4f9440" stroke-width="14"/><path id="t" fill="none" stroke="#f2b632" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 26"/><path d="'+z+'" stroke="#4f9440" stroke-width="16" stroke-linecap="round"/><image href="'+slu('yarn')+'" x="'+((X-1)*v+14)+'" y="'+((Y-1)*v+14)+'" width="72" height="72"/><g id="m"><svg width="92" height="92" x="4" y="2" viewBox="26 -2 148 142">'+C.maca({}).replace(/^.*(<g class="glava">)/,'$1')+'</svg></g></svg></div>';
  var P=a.$('.polje'),V=P.firstChild,M=a.$('#m'),tr=[[0,0]];function nac(){M.setAttribute('transform','translate('+x*v+' '+y*v+')');a.$('#t').setAttribute('d','M'+tr.map(function(p){return (p[0]*v+50)+' '+(p[1]*v+50)}).join('L'))}nac();var dr=0;
  function ide(e){if(!dr||x==X-1&&y==Y-1)return;var q=V.createSVGPoint();q.x=e.clientX;q.y=e.clientY;q=q.matrixTransform(V.getScreenCTM().inverse());for(var k=0;k<30;k++){var gx=Math.floor(q.x/v),gy=Math.floor(q.y/v),dx=gx-x,dy=gy-y,c=o[y*X+x],s=null;if(!dx&&!dy)break;var h=dx>0&&c.d?[1,0]:dx<0&&c.l?[-1,0]:null,u=dy>0&&c.b?[0,1]:dy<0&&c.t?[0,-1]:null;s=Math.abs(dx)>=Math.abs(dy)?h||u:u||h;if(!s)break;x+=s[0];y+=s[1];var pr=tr[tr.length-2];if(pr&&pr[0]==x&&pr[1]==y)tr.pop();else tr.push([x,y]);zv.tik();nac();if(x==X-1&&y==Y-1){dr=0;a.tocno();break}}}
  P.addEventListener('pointerdown',function(e){dr=1;ide(e)});P.addEventListener('pointermove',ide);P.addEventListener('pointerup',function(){dr=0});P.addEventListener('pointercancel',function(){dr=0})}},
{id:'tocke',so:'dvoriste',ime:'SPOJI BROJEVE',ik:function(){return '<span style="font-size:58px">1·2·3</span>'},poc:1,n:2,
 op:['spaja brojeve do 10','spaja brojeve do 15','spaja brojeve do 20','spaja brojeve unatrag','spaja brojeve po dva'],
 z:function(a){var O={zvijezda:'50 4,61 37,96 37,68 58,79 92,50 71,21 92,32 58,4 37,39 37',kuća:'20 94,20 48,8 48,50 8,92 48,80 48,80 94,60 94,60 66,42 66,42 94',jelka:'50 4,68 30,59 30,78 54,67 54,88 80,57 80,57 96,43 96,43 80,12 80,33 54,22 54,41 30,32 30',riba:'6 50,20 32,40 22,60 28,74 42,94 24,90 50,94 76,74 58,60 72,40 78,20 68',maca:'18 92,14 60,16 8,36 26,64 26,84 8,86 60,82 92,50 97',brod:'6 66,46 66,46 8,84 58,54 58,54 66,94 66,80 90,20 90',kruna:'12 88,4 26,28 52,50 12,72 52,96 26,88 88',srce:'50 94,28 74,10 52,6 32,16 14,34 10,50 24,66 10,84 14,94 32,90 52,72 74',cvijet:'50 34,62 14,82 22,72 42,92 54,78 72,60 64,54 80,56 96,46 96,46 80,40 64,22 72,8 54,28 42,18 22,38 14',leptir:'50 26,64 8,90 8,94 34,76 48,88 66,78 90,60 84,50 64,40 84,22 90,12 66,24 48,6 34,10 8,36 8'};
  var gr=[[7,11],[11,15],[15,20],[7,12],[9,15]][a.L-1],im=Object.keys(O).filter(function(k){var n=O[k].split(',').length;return n>=gr[0]&&n<=gr[1]}),q=a.nov(function(){return od(im)}),p=O[q].split(',').map(function(x){return x.split(' ').map(Number)}),n=p.length,i=0,br=function(j){return a.L==4?n-j:a.L==5?2*j+2:j+1};
  a.kazi(a.L==4?'SPAJAJ UNATRAG':'SPAJAJ REDOM',(a.L==4?'Spajaj brojeve unatrag. Kreni od broja ':a.L==5?'Broji po dva. Kreni od broja ':'Spajaj brojeve redom. Kreni od broja ')+br(0)+'.');
  a.el.innerHTML='<div class="polje"><svg viewBox="-60 -2 220 104"><path id="l" fill="none" stroke="#e4712f" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>'+p.map(function(c,j){return '<g class="tck" data-j="'+j+'"><circle cx="'+c[0]+'" cy="'+c[1]+'" r="8" fill="transparent"/><circle class="k" cx="'+c[0]+'" cy="'+c[1]+'" r="4.6" fill="#fff" stroke="#2f6fb5" stroke-width="1.2"/><text x="'+c[0]+'" y="'+(c[1]+1.9)+'" text-anchor="middle" style="font:700 5.4px Slova,sans-serif;fill:#2b2433;pointer-events:none">'+br(j)+'</text></g>'}).join('')+'</svg></div>';
  var T=a.el.querySelectorAll('.tck');a.pomoc=function(){if(i<n)T[i].querySelector('.k').setAttribute('fill','#f2b632')};
  var V=a.$('svg');V.addEventListener('pointerdown',function(e){if(i>=n)return;var m=V.createSVGPoint();m.x=e.clientX;m.y=e.clientY;m=m.matrixTransform(V.getScreenCTM().inverse());var ud=function(c){return Math.sqrt((c[0]-m.x)*(c[0]-m.x)+(c[1]-m.y)*(c[1]-m.y))};if(ud(p[i])>9){if(p.some(function(c,k){return k>i&&ud(c)<7})){a.krivo(null,'Traži broj '+br(i)+'.');}return}T[i].querySelector('.k').setAttribute('fill','#bfe6a5');i++;zv.pop(i);a.broj(br(i-1));var L=a.$('#l');L.setAttribute('d','M'+p.slice(0,i).map(function(c){return c.join(' ')}).join('L')+(i==n?'Z':''));if(i==n){L.setAttribute('fill',od(['#f2b632','#ef8a7d','#8cc46a','#7cc0de']));[].forEach.call(T,function(x){x.style.display='none'});a.posl=q;a.tocno()}})}},
{id:'nadi',so:'dvoriste',ime:'TRAŽIM',ik:function(){return sl('magnifying-glass-tilted-left')},poc:1,n:3,
 op:['traži 3 ista među 12','traži 4 ista među 18','čita riječ i traži među 18','čita riječ i traži među 24','traži dvije različite stvari'],
 z:function(a){var L=a.L,N=[12,18,18,24,24][L-1],k=[3,4,4,5,3][L-1],q=a.nov(function(){return uzmi(SVE,L==5?2:1).join('-')}).split('-'),u=k*q.length,st=N/3,i=0,l=[];q.forEach(function(w){for(var j=0;j<k;j++)l.push(w)});l=mij(l.concat(uzmi(SVE,N-u,q)));
  a.kazi('PRONAĐI SVE',L<3?'Pronađi sve što izgleda ovako.':'Pročitaj i pronađi sve.');a.el.innerHTML='<div class="gore">'+q.map(function(w){return L<3?sr(w):w}).join(' + ')+' &nbsp;× '+k+'</div><div class="polje">'+l.map(function(w,j){return '<button class="nadi" data-w="'+w+'" style="left:'+((j%st)*(100/st)+1+sb(3))+'%;top:'+(Math.floor(j/st)*33+sb(9))+'%"><span style="display:block;transform:rotate('+izm(-18,18)+'deg)">'+sr(w)+'</span></button>'}).join('')+'</div>';
  a.pomoc=function(){var b=[].filter.call(a.el.querySelectorAll('.nadi:not(.gt)'),function(b){return q.indexOf(b.dataset.w)>=0})[0];if(b){b.classList.remove('sko');void b.offsetWidth;b.classList.add('sko')}};
  a.sve('.nadi',function(b){if(b.classList.contains('gt'))return;if(q.indexOf(b.dataset.w)>=0){b.classList.add('gt');zv.pop(++i+2);if(i==u){a.posl=q.join(' i ');a.tocno()}}else a.krivo(b.firstChild)})}},
/* ---------- POTKROVLJE ---------- */
{id:'parovi',so:'potkrovlje',ime:'PAROVI',ik:function(){return sl('fox')+sl('fox')},poc:2,n:2,
 op:['3 para sličica','4 para sličica','6 parova sličica','4 para: riječ i sličica','6 parova: riječ i sličica','8 parova: riječ i sličica','10 parova: riječ i sličica'],
 z:function(a){var L=a.L,n=[3,4,6,4,6,8,10][L-1],p=uzmi(L<4?SVE:DUZ(3,5),n),k=mij(p.map(function(w){return [w,sr(w)]}).concat(p.map(function(w){return [w,L<4?sr(w):w]}))),ot=[],gt=0,po=0,cek=0,m=n>6?' m':'';
  a.kazi(L<4?'PRONAĐI PAROVE':'SPOJI RIJEČ I SLIČICU');var red=Math.ceil(k.length/(n==3?2:n==10?4:n<5?2:3));a.el.innerHTML='<div class="plo" style="grid-template-columns:repeat('+red+',auto)">'+k.map(function(){return '<div class="kar'+m+'" role="button">'+SAPA+'</div>'}).join('')+'</div>';var K=a.el.querySelectorAll('.kar');
  a.sve('.kar',function(b){var i=[].indexOf.call(K,b);if(cek||b.classList.contains('on')||b.classList.contains('gt'))return;b.classList.add('on');b.innerHTML=k[i][1];zv.pop(3);ot.push(i);if(ot.length<2)return;po++;cek=1;var x=ot[0],y=ot[1];ot=[];
   if(k[x][0]==k[y][0])a.za(function(){K[x].classList.add('gt');K[y].classList.add('gt');zv.pop(9);cek=0;reci(k[x][0]);if(++gt==n)a.za(function(){a.tocno(po>n*2.4)},500)},300);
   else a.za(function(){[x,y].forEach(function(q){K[q].classList.remove('on');K[q].innerHTML=SAPA});cek=0},L>3?1300:950)})}},
{id:'engleski',so:'potkrovlje',ime:'ENGLESKI',ik:function(){return '<span style="font-size:60px">CAT</span>'},poc:1,n:5,
 op:['prvih 8 engleskih riječi','16 engleskih riječi','24 engleske riječi','32 engleske riječi','40 engleskih riječi','50 engleskih riječi','60 engleskih riječi'],
 z:function(a){var E=RIJ.filter(function(x){return x[3]}).map(function(x){return x[0]}).slice(0,[8,16,24,32,40,50,60][a.L-1]),en=st.en,nove=E.filter(function(w){return !en[w]}),w;
  if(nove.length&&a.i%2==0){w=nove[0];en[w]=1;spremi();a.kazi('NOVA RIJEČ','Nova engleska riječ!');a.el.innerHTML='<button class="iz par" id="p" style="height:240px;min-width:280px">'+sr(w).replace('<img','<img style="width:200px;height:200px"')+'</button><div class="rije">'+R[w][3]+'</div><button class="vg" id="d">'+sl('speaker-high-volume')+'DALJE</button>';a.za(function(){reci(R[w][3],'en')},1700);a.na('#p',function(){reci(R[w][3],'en')});a.na('#d',function(){a.tocno(0,1)});return}
  var zn=E.filter(function(x){return en[x]});if(zn.length<3)zn=E.slice(0,3);w=a.nov(function(){return od(zn)});a.kazi('PRONAĐI SLIČICU','Slušaj i pronađi.');a.el.innerHTML='<div class="rije">'+R[w][3]+'</div>';a.izbor(mij([w].concat(uzmi(E,3,[w]))).map(function(x){return {h:sr(x),ok:x==w}}));a.ponovi=function(){reci(R[w][3],'en')};a.za(a.ponovi,1500);a.posl=w}}
];
var GO={};G.forEach(function(g){GO[g.id]=g});
var KV='<svg width="70" height="70" viewBox="0 0 24 24"><path d="M4 13l5 5L20 6" fill="none" stroke="#2b5c1c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
var SAPA='<svg viewBox="0 0 24 24"><g fill="#fff8ea"><ellipse cx="12" cy="16" rx="6" ry="5"/><ellipse cx="5" cy="10" rx="2.3" ry="3"/><ellipse cx="9.4" cy="5.6" rx="2.3" ry="3"/><ellipse cx="14.6" cy="5.6" rx="2.3" ry="3"/><ellipse cx="19" cy="10" rx="2.3" ry="3"/></g></svg>';
