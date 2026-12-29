/* Svi crteži: plišanci, dodaci, kućica i sobe. Bez vanjskih slika. */
var C={};
C.defs='<defs><radialGradient id="sj" cx=".38" cy=".28" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1b1a3a" stop-opacity=".22"/></radialGradient></defs>';
/* mekani komad: oblik + dlačice po rubu + sjena + šav */
function kom(tag,at,b,sav){var o='<'+tag+' '+at;
 return o+' fill="'+b+'"/>'+o+' fill="none" stroke="'+b+'" stroke-width="7" stroke-dasharray="1.6 2.6"/>'+o+' fill="url(#sj)"/>'+(sav?o+' fill="none" stroke="'+sav+'" stroke-width="1.6" stroke-dasharray="5 4" stroke-linecap="round" opacity=".5" transform="translate(0,1)"/>':'')}
function el(x,y,rx,ry,b,rot,sav){return kom('ellipse','cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'"'+(rot?' transform="rotate('+rot+' '+x+' '+y+')"':''),b,sav)}
function pt(d,b,sav){return kom('path','d="'+d+'"',b,sav)}
function sav(d,b,w){return '<path d="'+d+'" fill="none" stroke="'+(b||'#3b2f3f')+'" stroke-width="'+(w||3)+'" stroke-linecap="round" stroke-linejoin="round"/>'}
C.dod={
 masna:['MAŠNA',function(){return '<g transform="translate(140 40) rotate(22)">'+pt('M0 0Q-26-20-28 0T0 0','#d9404a')+pt('M0 0Q26-20 28 0T0 0','#d9404a')+'<circle r="7" fill="#a82535"/></g>'}],
 kapa:['KAPA',function(){return pt('M50 44Q48 12 98 8Q152 8 152 44Q100 30 50 44Z','#5a6b86','#dfe6f2')+pt('M46 44Q100 24 156 44Q130 60 88 58Q56 56 46 44Z','#43526b')+sav('M76 14L70 34M100 9V30M126 13L132 33','#8b9ab5',2)+sav('M52 24Q100 12 150 25','#8b9ab5',2)+'<circle cx="99" cy="8" r="5" fill="#33405a"/>'}],
 sal:['ŠAL',function(){return pt('M56 126Q100 148 144 126L146 140Q100 162 54 140Z','#f2b632','#fff')+pt('M118 142L142 138L148 184L124 188Z','#f2b632')+sav('M124 156L144 153M127 172L147 169','#d9404a',5)}],
 naocale:['NAOČALE',function(){return '<g fill="#fff" fill-opacity=".35" stroke="#a82535" stroke-width="5"><circle cx="73" cy="80" r="18"/><circle cx="127" cy="80" r="18"/><path d="M91 78Q100 72 109 78M55 76L42 70M145 76L158 70" fill="none"/></g>'}],
 kruna:['KRUNA',function(){return '<path d="M64 36L58 4L80 20L100-4L120 20L142 4L136 36Q100 26 64 36Z" fill="#f7c531" stroke="#c98a14" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="20" r="5" fill="#d9404a"/><circle cx="78" cy="25" r="4" fill="#2f8f83"/><circle cx="122" cy="25" r="4" fill="#2f8f83"/>'}],
 sesir:['ŠEŠIR',function(){return pt('M66 36Q70-6 100-6T134 36Z','#e9c46a','#a87a28')+'<path d="M66 34Q100 24 134 34L134 26Q100 16 68 25Z" fill="#d9404a"/>'+pt('M34 40Q100 18 166 40Q100 56 34 40Z','#e9c46a')}],
 cvijet:['CVIJET',function(){var s='<g transform="translate(62 38)">';for(var i=0;i<6;i++)s+='<ellipse cx="0" cy="-11" rx="7" ry="10" fill="#fff" stroke="#d8dbe8" transform="rotate('+i*60+')"/>';return s+'<circle r="7" fill="#f7c531"/></g>'}],
 vuna:['ZIMSKA KAPA',function(){return pt('M50 46Q50 2 100 0T150 46Z','#2f8f83','#fff')+pt('M46 40Q100 24 154 40L154 54Q100 38 46 54Z','#e8f3ee')+el(100,-4,13,13,'#e8f3ee')}],
 lepeza:['LEPTIR MAŠNA',function(){return '<g transform="translate(100 134)">'+pt('M0 0L-28-14V14Z','#2f6fb5','#fff')+pt('M0 0L28-14V14Z','#2f6fb5','#fff')+'<rect x="-7" y="-8" width="14" height="16" rx="5" fill="#1f4f86"/></g>'}]
};
/* o: v vrsta, b boja, t tamna, s svijetla, d dodaci, o oči, m usta */
C.plis=function(o){
 var v=o.v,b=o.b,t=o.t,s=o.s,d=o.d||[],u='#f0a7ab',x='',i;
 /* rep */
 var rep={maca:'M140 186Q192 190 184 140Q180 112 164 116',tigar:'M140 186Q192 190 184 140Q180 112 164 116',lisica:'M140 190Q196 196 188 140',vuk:'M140 190Q194 194 184 146',pas:'M142 182Q172 172 172 146',mis:'M140 192Q190 200 186 150',lav:'M140 190Q184 192 180 150',krava:'M142 180Q176 184 174 206',dino:'M136 176Q178 216 192 196'}[v];
 if(rep){var w={lisica:30,vuk:24,mis:6,dino:30,krava:7}[v]||17;x+='<g class="rep"><path d="'+rep+'" fill="none" stroke="'+(v=='mis'?u:b)+'" stroke-width="'+w+'" stroke-linecap="round"/>';
  if(w>9)x+='<path d="'+rep+'" fill="none" stroke="'+b+'" stroke-width="'+(w+6)+'" stroke-dasharray="1.6 2.6"/>';
  if(v=='maca'&&o.p||v=='tigar')x+='<path d="'+rep+'" fill="none" stroke="'+t+'" stroke-width="'+w+'" stroke-dasharray="8 13" stroke-dashoffset="-34"/>';
  if(v=='lisica')x+='<path d="M191 152L188 136" stroke="#fff" stroke-width="28" stroke-linecap="round"/>';
  if(v=='lav')x+=el(180,146,13,15,t);x+='</g>'}
 else if(/zeko|medo|panda|ovca/.test(v))x+=el(150,186,13,13,s);
 /* tijelo */
 x+=el(66,206,27,19,b,-8)+el(134,206,27,19,b,8)+el(100,162,50,54,b)+el(100,170,33,38,s,0,t);
 if(v=='maca'&&o.p||v=='tigar')x+=sav('M53 150Q62 152 66 158M51 166Q60 167 64 172M147 150Q138 152 134 158M149 166Q140 167 136 172',t,6);
 if(v=='krava'||v=='tocko')x+='<ellipse cx="66" cy="150" rx="13" ry="17" fill="'+t+'"/><ellipse cx="139" cy="180" rx="9" ry="13" fill="'+t+'"/>';
 x+='<g fill="'+u+'"><ellipse cx="62" cy="209" rx="10" ry="7"/><circle cx="50" cy="200" r="4"/><circle cx="61" cy="196" r="4"/><circle cx="72" cy="198" r="4"/><ellipse cx="138" cy="209" rx="10" ry="7"/><circle cx="128" cy="198" r="4"/><circle cx="139" cy="196" r="4"/><circle cx="150" cy="200" r="4"/></g>';
 x+='<g class="ruka">'+el(52,150,15,29,v=='panda'?t:b,28)+(o.p||v=='tocko'?el(42,170,13,12,s):'')+'</g>'+el(148,150,15,29,v=='panda'?t:b,-28)+(o.p||v=='tocko'?el(158,170,13,12,s):'');
 /* uši */
 var g='',tri=function(q,un){return pt('M48 62Q36 22 44 10Q70 18 88 38Z',q)+pt('M152 62Q164 22 156 10Q130 18 112 38Z',q)+'<path d="M54 52Q46 30 50 22Q64 28 74 38ZM146 52Q154 30 150 22Q136 28 126 38Z" fill="'+un+'"/>'};
 var okr=function(r,q,un,y,dx){y=y||42;dx=dx||50;return el(100-dx,y,r,r,q)+el(100+dx,y,r,r,q)+'<circle cx="'+(100-dx)+'" cy="'+(y+2)+'" r="'+r*.55+'" fill="'+un+'"/><circle cx="'+(100+dx)+'" cy="'+(y+2)+'" r="'+r*.55+'" fill="'+un+'"/>'};
 if(/maca|lisica|vuk/.test(v))g+=tri(v=='lisica'?t:b,u);
 else if(v=='tigar'||v=='medo')g+=okr(19,b,v=='tigar'?'#fff':s);
 else if(v=='panda')g+=okr(19,t,t);
 else if(v=='mis')g+=okr(33,b,u,40,56);
 else if(v=='koala')g+=okr(28,b,s,56,62);
 else if(v=='lav'){for(i=0;i<16;i++)g+=el(100+66*Math.cos(i*.3927),82+58*Math.sin(i*.3927),19,17,t);g+=okr(15,b,s,38,46)}
 else if(v=='zeko')g+='<g class="uho">'+el(74,16,14,40,b,-8)+el(74,18,6,28,u,-8)+'</g>'+el(126,16,14,40,b,8)+el(126,18,6,28,u,8);
 else if(v=='svinja')g+=pt('M50 58Q34 30 44 22Q70 24 82 40Z',b)+pt('M150 58Q166 30 156 22Q130 24 118 40Z',b);
 else if(v=='krava'||v=='ovca')g+=el(36,72,22,11,v=='ovca'?t:b,20)+el(164,72,22,11,v=='ovca'?t:b,-20)+(v=='krava'?sav('M72 36Q58 26 62 12M128 36Q142 26 138 12','#e8d3a4',10):'');
 else if(v=='slon')g+=el(34,84,33,42,b,10)+el(166,84,33,42,b,-10)+el(36,86,20,29,u,10)+el(164,86,20,29,u,-10);
 else if(v=='zaba')g+=el(70,38,22,22,b)+el(130,38,22,22,b);
 else if(v=='dino')g+=pt('M80 34L86 6L102 28L116 4L122 34Z',t);
 else if(v=='rog')g+=tri(b,u);
 /* glava */
 g+=v=='ovca'?(function(){var r='';for(var i=0;i<14;i++)r+=el(100+52*Math.cos(i*.449),76+44*Math.sin(i*.449),17,16,b);return r+el(100,86,46,42,t)})():el(100,84,62,53,b);
 if(!/ovca|zaba|dino/.test(v))g+=sav('M100 33V56',t,1.6).replace('/>',' stroke-dasharray="5 4" opacity=".7"/>');
 if(v=='maca'&&o.p)g+=pt('M100 66Q112 92 140 104Q130 134 100 136Q70 134 60 104Q88 92 100 66Z',s)+sav('M84 38Q86 48 90 56M100 34V56M116 38Q114 48 110 56',t,7)+sav('M41 82Q50 82 57 86M42 96Q50 95 56 97M159 82Q150 82 143 86M158 96Q150 95 144 97',t,6);
 if(v=='tigar')g+=sav('M84 38Q86 48 90 56M100 34V56M116 38Q114 48 110 56M42 78Q52 80 58 84M42 94Q50 94 56 96M158 78Q148 80 142 84M158 94Q150 94 144 96',t,8);
 if(/lisica|vuk/.test(v))g+=pt('M42 92Q70 88 100 108Q130 88 158 92Q150 132 100 136Q50 132 42 92Z','#fff');
 if(v=='panda')g+='<ellipse cx="72" cy="82" rx="18" ry="21" fill="'+t+'" transform="rotate(20 72 82)"/><ellipse cx="128" cy="82" rx="18" ry="21" fill="'+t+'" transform="rotate(-20 128 82)"/>';
 if(v=='krava'||v=='tocko')g+='<ellipse cx="128" cy="70" rx="23" ry="26" fill="'+t+'"/>';
 if(v=='pas'||v=='tocko')g+='<g class="uho">'+el(42,84,17,38,t,12)+'</g>'+el(158,84,17,38,t,-12);
 if(v=='rog')g+='<path d="M90 40L100-14L110 40Z" fill="#f7c531" stroke="#c98a14" stroke-width="2"/>'+sav('M93 26L107 20M95 12L105 7','#c98a14',3)+pt('M108 34Q150 30 160 74Q140 62 130 46Z','#e76f8a')+pt('M92 34Q56 30 44 66Q62 60 72 46Z','#4aa3c7');
 /* njuška */
 var ny=100;
 if(/medo|pas|tocko|panda|koala|lav|mis|tigar|rog/.test(v))g+=el(100,106,29,20,s);
 if(v=='maca'&&!o.p)g+=el(88,106,17,13,s)+el(112,106,17,13,s);
 if(v=='krava'||v=='svinja')g+=el(100,106,v=='svinja'?23:34,v=='svinja'?16:20,u)+'<ellipse cx="91" cy="105" rx="4" ry="6" fill="#9c4a5a"/><ellipse cx="109" cy="105" rx="4" ry="6" fill="#9c4a5a"/>';
 /* oči */
 var oy=v=='zaba'?38:82,ox=v=='zaba'?30:27;
 [100-ox,100+ox].forEach(function(q){g+=
  o.o=='sreca'?sav('M'+(q-11)+' '+(oy+4)+'Q'+q+' '+(oy-12)+' '+(q+11)+' '+(oy+4),/panda/.test(v)?'#fff':'#2b2433',5):
  o.o=='spava'?sav('M'+(q-11)+' '+(oy-1)+'Q'+q+' '+(oy+11)+' '+(q+11)+' '+(oy-1),/panda/.test(v)?'#fff':'#2b2433',5):
  '<g class="oko">'+(o.i?'<circle cx="'+q+'" cy="'+oy+'" r="15" fill="#2b2433"/><circle cx="'+q+'" cy="'+oy+'" r="12.5" fill="'+o.i+'"/><ellipse cx="'+q+'" cy="'+oy+'" rx="7" ry="9.5" fill="#191522"/>':'<circle cx="'+q+'" cy="'+oy+'" r="'+(v=='zaba'?13:11)+'" fill="#201a28"/>')+'<circle cx="'+(q-4)+'" cy="'+(oy-4)+'" r="4" fill="#fff"/><circle cx="'+(q+4)+'" cy="'+(oy+4)+'" r="1.8" fill="#fff" opacity=".8"/></g>'});
 /* nos i usta */
 if(v=='slon')g+='<path d="M100 92Q100 128 122 130" fill="none" stroke="'+b+'" stroke-width="22" stroke-linecap="round"/><path d="M100 92Q100 128 122 130" fill="none" stroke="'+b+'" stroke-width="27" stroke-dasharray="1.6 2.6"/>'+sav('M92 104Q100 107 108 103M94 116Q102 118 109 111',t,2.5);
 else if(v=='zaba'||v=='dino')g+=sav('M72 98Q100 120 128 98','#2b2433',4)+'<circle cx="62" cy="96" r="8" fill="#f08a8a" opacity=".6"/><circle cx="138" cy="96" r="8" fill="#f08a8a" opacity=".6"/>';
 else{if(v!='krava'&&v!='svinja')g+=v=='koala'?el(100,96,11,16,'#3a3444'):'<path d="M90 95Q100 90 110 95Q108 105 100 107Q92 105 90 95Z" fill="'+(/maca|mis|zeko/.test(v)?'#e5808c':'#2b2433')+'"/>';
  g+=o.m=='o'?'<ellipse cx="100" cy="119" rx="8" ry="9" fill="#8f2f40"/><ellipse cx="100" cy="123" rx="5" ry="4" fill="#f0909a"/>':sav(/krava|svinja/.test(v)?'M88 126Q100 134 112 126':'M100 107V112Q92 122 84 114M100 112Q108 122 116 114','#2b2433',3)}
 if(/maca|mis|tigar|lisica/.test(v))g+=sav('M62 104L34 98M62 110L36 112M138 104L166 98M138 110L164 112',v=='maca'&&o.p?'#fff':'#fff',2);
 d.forEach(function(k){if(C.dod[k]&&k!='sal'&&k!='lepeza')g+=C.dod[k][1]()});
 x+='<g class="glava">'+g+'</g>';
 d.forEach(function(k){if(k=='sal'||k=='lepeza')x+=C.dod[k][1]()});
 return x};
C.svg=function(u,vb,k){return '<svg class="'+(k||'')+'" viewBox="'+(vb||'0 -30 200 262')+'" aria-hidden="true">'+u+'</svg>'};
/* glavna junakinja */
C.maca=function(z){return C.plis(Object.assign({v:'maca',p:1,b:'#a3a9b5',t:'#5b6272',s:'#fbfaf6',i:'#a9c23f',d:['kapa']},z||{}))};
/* prijatelji: [id, ime, izgled] ; prvih šest su domaćini soba */
C.pr=[
['grgo','MEDO GRGO',{v:'medo',b:'#b0753f',t:'#7a4a22',s:'#ecd2a4',d:['lepeza']}],
['skok','ZEKO SKOK',{v:'zeko',b:'#efe6dc',t:'#b59f8d',s:'#ffffff',d:['naocale']}],
['suri','SLON SURI',{v:'slon',b:'#7fa3c4',t:'#4e7394',s:'#dbe8f2'}],
['kreki','ŽABA KREKI',{v:'zaba',b:'#6fb04a',t:'#3f7a28',s:'#e6efb4',d:['lepeza']}],
['bobi','PAS BOBI',{v:'pas',b:'#dba75c',t:'#8b5527',s:'#fff3da'}],
['cici','MIŠ CICI',{v:'mis',b:'#b9b1c4',t:'#80768f',s:'#f4eff7',d:['masna']}],
['mrvica','MACA MRVICA',{v:'maca',p:1,b:'#ee9a45',t:'#c26a1b',s:'#fff6e6',i:'#5aa36b'}],
['lija','LISICA LIJA',{v:'lisica',b:'#e4712f',t:'#a8461a',s:'#fff4e6'}],
['bubu','PANDA BUBU',{v:'panda',b:'#fbfaf5',t:'#2f2c38',s:'#ffffff'}],
['zvjezdana','JEDNOROG IVA',{v:'rog',b:'#fdf6fa',t:'#d9b7cd',s:'#ffffff'}],
['ugljen','MACA MRAK',{v:'maca',b:'#3d3a4c',t:'#23212e',s:'#8d889f',i:'#f2c230'}],
['leo','LAV LEO',{v:'lav',b:'#f0bd58',t:'#b9632a',s:'#fff0cf'}],
['rozi','SVINJA ROZI',{v:'svinja',b:'#f4a9b3',t:'#cf6f80',s:'#fbd3d8'}],
['kiki','KOALA KIKI',{v:'koala',b:'#9aa3ae',t:'#69727e',s:'#eef1f4'}],
['kokos','MACA KOKOS',{v:'maca',b:'#fdfaf4',t:'#cdbfae',s:'#ffffff',i:'#4a9fd0',d:['cvijet']}],
['riko','DINO RIKO',{v:'dino',b:'#3fa58f',t:'#f2a43a',s:'#d5f0df'}],
['vuna','OVCA RUNA',{v:'ovca',b:'#fffdf6',t:'#6b5a56',s:'#f3ead9'}],
['tigi','TIGAR TIGI',{v:'tigar',b:'#f39a36',t:'#3a2a26',s:'#fff6e8'}],
['sara','KRAVA ŠARA',{v:'krava',b:'#fffaf2',t:'#4a3a38',s:'#fbe5e2'}],
['kava','MACA KAVA',{v:'maca',p:1,b:'#8a5f45',t:'#55372a',s:'#f3dfc8',i:'#e0a33a'}],
['tocko','PAS TOČKO',{v:'tocko',b:'#fffdf8',t:'#3b3340',s:'#ffffff',d:['sal']}],
['sivko','VUK SIVKO',{v:'vuk',b:'#75808f',t:'#4a5361',s:'#ecf0f4'}],
['led','MEDO LED',{v:'medo',b:'#f1f6fa',t:'#a9bfce',s:'#ffffff',d:['vuna']}],
['breskva','MACA BRESKVA',{v:'maca',p:1,b:'#f3c3a2',t:'#dc8c62',s:'#fffaf3',i:'#4fae9c',d:['masna']}]
];
C.po={};C.pr.forEach(function(p){C.po[p[0]]=p});
/* ---- sobe, svaka 220 x 190 ---- */
function re(x,y,w,h,b,r,j){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+b+'"'+(r?' rx="'+r+'"':'')+(j||'')+'/>'}
function ci(x,y,r,b,j){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+b+'"'+(j||'')+'/>'}
function pu(d,b,j){return '<path d="'+d+'" fill="'+b+'"'+(j||'')+'/>'}
function pod(b,t){var s=re(0,152,220,38,b);for(var i=0;i<6;i++)s+=re(i*40-8,152,2,38,t);return s+re(0,146,220,7,t)}
function prozor(x,y,w,h){return re(x-5,y-5,w+10,h+10,'#fff8ea',4)+re(x,y,w,h,'#9edcf2',2)+ci(x+w*.7,y+h*.35,h*.16,'#ffd84d')+pu('M'+x+' '+(y+h)+'Q'+(x+w*.3)+' '+(y+h*.5)+' '+(x+w*.6)+' '+(y+h*.8)+'T'+(x+w)+' '+(y+h*.7)+'V'+(y+h)+'Z','#6fb04a')+re(x+w/2-2,y,4,h,'#fff8ea')+re(x,y+h/2-2,w,4,'#fff8ea')}
function knj(x,y,n,k){var b=['#d9404a','#f2b632','#2f8f83','#e8edf2','#e4712f','#4aa3c7'],s='';for(var i=0;i<n;i++){var h=22+((i*7+k)%4)*3;s+=re(x+i*9,y-h,8,h,b[(i*5+k)%6],1.5)+re(x+i*9+2,y-h+5,4,2.5,'#fff',0,' opacity=".6"')}return s}
C.sobe={
kuhinja:function(){var s=re(0,0,220,190,'#f6c445');for(var y=0;y<4;y++)for(var x=0;x<9;x++)if((x+y)%2)s+=re(x*26-6,78+y*18,26,18,'#fbd977');
 s+=pod('#b9583a','#97402a')+prozor(82,20,54,42)+re(8,46,60,6,'#8a5527',2)+re(150,46,62,6,'#8a5527',2)+re(14,26,15,20,'#d9404a',3)+re(33,30,13,16,'#fff8ea',3)+re(50,24,13,22,'#2f8f83',3)+ci(164,36,10,'#4aa3c7')+ci(184,36,10,'#fff8ea')+ci(203,37,9,'#e4712f');
 s+=re(8,96,62,60,'#e8edf2',4)+re(14,116,50,30,'#3d4657',4)+pu('M24 142Q28 124 38 130Q46 118 52 142Z','#f58a2c')+ci(18,106,3,'#d9404a')+ci(28,106,3,'#d9404a')+re(20,80,34,16,'#d9404a',4)+re(16,78,42,5,'#a82535',2)+ci(37,75,4,'#a82535')+re(4,90,70,7,'#5b6272',2);
 return s+re(128,112,84,8,'#8a5527',2)+re(136,118,7,40,'#8a5527')+re(198,118,7,40,'#8a5527')+pu('M126 110H214V126L203 134L192 126L181 134L170 126L159 134L148 126L137 134L126 126Z','#fff')+re(126,114,88,5,'#d9404a')+pu('M150 110Q152 92 170 92T190 110Z','#c98544')+sav('M160 98L164 106M170 95V104M180 98L176 106','#8a5527',2.5)},
citaonica:function(){var s=re(0,0,220,190,'#1f6f63');for(var i=0;i<11;i++)s+=re(i*22,0,9,148,'#25796c');
 s+=pod('#c08a52','#96622f')+re(8,16,94,136,'#8a5527',4)+re(14,22,82,38,'#5f3716')+re(14,66,82,38,'#5f3716')+re(14,110,82,38,'#5f3716')+knj(18,60,8,1)+knj(18,104,6,3)+ci(84,92,11,'#f2b632')+knj(36,148,6,5)+ci(24,138,9,'#4aa3c7');
 s+=re(118,26,40,34,'#f2b632',3)+re(122,30,32,26,'#fff8ea')+pu('M126 54L134 40L141 48L145 43L151 54Z','#4aa3c7');
 s+=re(196,66,5,86,'#f2b632')+pu('M182 68L190 44H207L215 68Z','#fff0b8')+re(186,150,25,5,'#f2b632',2);
 return s+re(116,92,70,56,'#d9404a',16)+re(108,112,18,42,'#b92f3d',8)+re(176,112,18,42,'#b92f3d',8)+re(122,124,58,20,'#ef6a6a',8)+ci(150,104,4,'#a82535')},
glazba:function(){var s=re(0,0,220,190,'#e56a4d');for(var i=0;i<8;i++)for(var j=0;j<5;j++)s+=ci(16+i*28+(j%2)*14,16+j*28,3,'#f39a7a');
 s+=pod('#e8c58a','#bd8f4e')+'<path d="M0 8Q55 34 110 10T220 8" fill="none" stroke="#fff8ea" stroke-width="2"/>'+[[20,'#f2b632'],[52,'#2f8f83'],[84,'#fff'],[128,'#4aa3c7'],[160,'#f2b632'],[192,'#2f8f83']].map(function(a,i){return pu('M'+(a[0]-8)+' '+(17+(i%5?3:-3))+'h16l-8 17z',a[1])}).join('');
 s+=re(112,70,98,84,'#5f3716',5)+re(118,78,86,26,'#7a4a22',3)+re(106,108,110,18,'#7a4a22',3)+re(110,110,102,12,'#fff');for(i=1;i<14;i++)s+=re(110+i*7.3,110,1,12,'#999')+(i%7==3||i%7==0?'':re(107.5+i*7.3,110,4,7,'#222'));
 s+=re(150,80,26,20,'#fff8ea')+sav('M156 94V84L168 82V92','#222',2);
 return s+el(42,130,30,12,'#2f6fb5')+re(12,112,60,26,'#2f6fb5')+pu('M12 116L22 136L32 116L42 136L52 116L62 136L72 116','none',' stroke="#f2b632" stroke-width="3"')+'<ellipse cx="42" cy="111" rx="30" ry="10" fill="#fff8ea"/>'+sav('M30 96L46 110M66 92L50 108','#8a5527',4)},
spavaca:function(){var s=re(0,0,220,190,'#3d6fa8');for(var i=0;i<16;i++)s+=pu('M0-5L1.5-1.5L5 0L1.5 1.5L0 5L-1.5 1.5L-5 0L-1.5-1.5Z','#7fa9d6',' transform="translate('+(14+i*53%210)+' '+(14+i*37%120)+')"');
 s+=pod('#d9a566','#a87436')+prozor(20,22,44,46)+re(86,44,122,7,'#fff8ea',2)+re(94,24,16,20,'#d9404a',3)+ci(128,34,10,'#f2b632')+re(146,22,18,22,'#2f8f83',3)+ci(186,33,11,'#e4712f');
 s+=re(76,84,9,72,'#8a5527',3)+re(204,102,9,54,'#8a5527',3)+re(82,116,126,32,'#fff8ea',5)+re(86,100,36,20,'#fff',8);
 var b=['#d9404a','#f2b632','#2f8f83','#fff8ea','#e4712f'];for(var x=0;x<5;x++)for(var y=0;y<2;y++)s+=re(122+x*17,112+y*18,17,18,b[(x+y*2)%5]);
 return s+'<path d="M122 130H207M139 112V148M156 112V148M173 112V148M190 112V148" stroke="#fff" stroke-width="1.5" stroke-dasharray="3 3"/><ellipse cx="50" cy="172" rx="42" ry="10" fill="#d9404a"/><ellipse cx="50" cy="172" rx="27" ry="6" fill="#f2b632"/>'},
radionica:function(){var s=re(0,0,220,190,'#c98f52');for(var i=0;i<8;i++)s+=re(0,i*19,220,2,'#ab7239');
 s+=pod('#8f9aa8','#68737f')+re(14,18,112,56,'#2f8f83',4)+sav('M30 28V62','#8a5527',6)+re(20,24,20,11,'#4a5361',2)+sav('M54 26L70 60','#e8edf2',6)+ci(53,26,6,'#e8edf2')+pu('M84 28H112L108 44H84Z','#e8edf2')+re(82,26,9,20,'#d9404a',3);
 s+=ci(168,44,24,'#f2b632')+ci(168,44,9,'#c98f52');for(i=0;i<8;i++)s+=re(164,14,8,12,'#f2b632',2,' transform="rotate('+i*45+' 168 44)"');s+=ci(200,74,13,'#d9404a')+ci(200,74,5,'#c98f52');for(i=0;i<6;i++)s+=re(197,57,6,8,'#d9404a',1,' transform="rotate('+i*60+' 200 74)"');
 return s+re(10,104,150,11,'#7a4a22',2)+re(20,114,10,44,'#7a4a22')+re(140,114,10,44,'#7a4a22')+re(26,84,24,20,'#4aa3c7',2)+re(38,68,24,17,'#d9404a',2)+re(54,84,24,20,'#f2b632',2)+pu('M96 104V88L112 76L128 88V104Z','#fff8ea')+re(108,92,8,12,'#d9404a')+re(172,118,38,36,'#d9404a',4)+re(172,130,38,4,'#fff8ea')+sav('M182 118V108H200V118','#4a5361',4)},
potkrovlje:function(){var s=re(0,0,220,190,'#8a5a38');for(var i=0;i<11;i++)s+=re(i*20+18,0,2,150,'#6f4527');
 s+=pod('#b57f4b','#7a4a22')+ci(110,46,28,'#fff0d2')+ci(110,46,23,'#9edcf2')+ci(118,40,7,'#ffd84d')+re(108,23,4,46,'#fff0d2')+re(87,44,46,4,'#fff0d2');
 s+=re(24,110,66,44,'#c2703a',5)+pu('M24 116Q24 96 57 96T90 116Z','#d98548')+re(24,114,66,5,'#f2b632')+re(51,110,12,15,'#f2b632',2)+re(32,110,4,44,'#f2b632')+re(78,110,4,44,'#f2b632');
 s+=ci(170,108,20,'#4aa3c7')+pu('M160 96Q170 90 172 102T180 116Q168 122 160 110Z','#6fb04a')+'<path d="M170 82A27 27 0 1 1 150 126" fill="none" stroke="#f2b632" stroke-width="4"/>'+re(166,132,8,14,'#f2b632')+re(154,146,32,7,'#f2b632',2);
 return s+re(106,136,34,18,'#e8edf2',2)+re(110,122,26,15,'#d9404a',2)},
vrata:function(){var s=re(0,0,220,190,'#2f8f83');for(var i=0;i<7;i++)for(var j=0;j<4;j++)s+=ci(18+i*32+(j%2)*16,18+j*36,4,'#48a598');
 s+=pod('#d9a566','#a87436')+re(66,18,88,136,'#8a5527',6)+pu('M74 154V56Q74 26 110 26T146 56V154Z','#f2b632')+pu('M82 92V58Q82 34 106 34V92Z','#f7c95e')+pu('M114 34Q138 34 138 58V92H114Z','#f7c95e')+re(82,102,24,42,'#f7c95e',2)+re(114,102,24,42,'#f7c95e',2)+ci(136,98,5,'#d9404a');
 s+='<text x="110" y="84" text-anchor="middle" style="font-size:52px;fill:#d9404a">?</text><ellipse cx="110" cy="164" rx="52" ry="8" fill="#d9404a"/>';
 return s+re(176,122,28,32,'#c9502f',3)+el(190,104,20,24,'#4f9440')+ci(182,98,4,'#fff')+ci(196,90,4,'#fff')+ci(194,110,4,'#fff')+re(16,60,34,28,'#fff8ea',3)+pu('M33 82L24 72Q24 65 33 69Q42 65 42 72Z','#d9404a')},
dvoriste:function(){var s=re(0,0,220,190,'#aee3f5')+pu('M0 110Q50 74 100 104T220 90V190H0Z','#8cc46a')+pu('M0 150Q110 134 220 150V190H0Z','#6fb04a');
 s+=re(20,34,8,124,'#7a4a22')+re(192,34,8,124,'#7a4a22')+re(8,28,204,9,'#8a5527',3);for(var i=0;i<12;i++)s+=el(14+i*17.5,28+(i%3)*5,15,12,i%2?'#4f9440':'#66ad4f');
 [44,92,140,176].forEach(function(x,i){[[0,0],[9,0],[-9,0],[4,8],[-5,8],[0,16]].forEach(function(p){s+=ci(x+p[0],50+p[1]+i%2*5,6,'#7b3f8c')+ci(x+p[0]-2,48+p[1]+i%2*5,1.6,'#c79ad2')})});
 return s+re(74,128,74,10,'#cfc7b8',4)+re(98,138,26,24,'#b4ab9b',3)+[[40,170],[60,176],[164,172],[186,178],[24,182]].map(function(p,i){return re(p[0]-1,p[1]-10,2,12,'#3f7a28')+ci(p[0],p[1]-12,5,['#d9404a','#fff','#f2b632'][i%3])+ci(p[0],p[1]-12,2,'#f7c531')}).join('')}
};
/* ---- cijela kućica ---- */
C.mj={citaonica:[300,218],glazba:[520,218],spavaca:[740,218],kuhinja:[300,430],radionica:[520,430],potkrovlje:[520,16],dvoriste:[990,430],vrata:[740,430]};
C.kuca=function(f){var s='',i,j;
 /* dimnjak i krov */
 s+=re(790,40,46,110,'#bdb4a4')+re(784,34,58,14,'#9a917f',3);
 s+=pu('M262 210L500 2H760L998 210Z','#c9502f');
 for(j=0;j<9;j++){var y=26+j*22,l=502-(y-4)*1.155,r=758+(y-4)*1.155;for(i=0;l+i*24<r-20;i++)s+='<path d="M'+(l+i*24)+' '+y+'q12 15 24 0" fill="none" stroke="'+(j%2?'#a83c20':'#e27550')+'" stroke-width="4"/>'}
 /* kameni zidovi */
 s+=re(284,204,692,438,'#cfc8ba');
 var kb=['#dcd6c9','#bfb7a6','#d3ccbe','#b3ab9a'];for(j=0;j<18;j++)for(i=0;i<2;i++)s+=re(i?962:285,206+j*24,13,21,kb[(j*3+i)%4],3);
 for(i=0;i<29;i++)s+=re(286+i*24,632,21,12,kb[(i*3)%4],3)+re(286+i*24,410,21,18,kb[(i*7+1)%4],3)+re(286+i*24,204,21,12,kb[(i*5+2)%4],3);
 var im=C.im={vrata:'TAJNA VRATA',citaonica:'ČITAONICA',glazba:'GLAZBA',spavaca:'PLIŠANCI',kuhinja:'KUHINJA',radionica:'RADIONICA',potkrovlje:'POTKROVLJE',dvoriste:'DVORIŠTE'};
 Object.keys(C.mj).forEach(function(k){var m=C.mj[k],w=k=='dvoriste'?270:220,q=k=='dvoriste'?1.1:1;
  s+='<g class="soba" data-s="'+k+'" role="button" tabindex="0" aria-label="'+im[k]+'"><svg x="'+(m[0]+4)+'" y="'+m[1]+'" width="'+(w-8)+'" height="'+(k=='dvoriste'?206:190)+'" viewBox="0 0 220 190" preserveAspectRatio="xMidYMid slice"'+(k=='dvoriste'?'':' style="overflow:hidden"')+'>'+C.sobe[k]()+(f?f(k):'')+'</svg>'
  +(k=='dvoriste'?'':'<rect x="'+(m[0]+4)+'" y="'+m[1]+'" width="212" height="190" fill="none" stroke="#7d5232" stroke-width="6"/>')
  +'<g class="natpis" transform="translate('+(m[0]+w/2)+' '+(m[1]+(k=='dvoriste'?196:178))+')"><rect x="-82" y="-17" width="164" height="32" rx="7" fill="#fff8ea" stroke="#7d5232" stroke-width="3"/><text y="8" text-anchor="middle">'+im[k]+'</text></g></g>'});
 return s};
