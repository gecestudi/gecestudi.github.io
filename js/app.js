(function(){
"use strict";
var C=window.CURS,SS=window.SESS,M=document.getElementById("main"),D=null,KEY="gec.p.v2";
/* ---------- utilitats ---------- */
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
function P(){try{var p=JSON.parse(localStorage.getItem(KEY)||"{}");p.v=p.v||{};p.m=p.m||{};p.a=p.a||{};return p}catch(e){return{v:{},m:{},a:{}}}}
function W(p){try{localStorage.setItem(KEY,JSON.stringify(p))}catch(e){}}
function sh(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function pub(){return Object.keys(SS).map(Number).sort(function(a,b){return a-b})}
function sesTitle(n){var t="";C.blocs.forEach(function(b){b.ses.forEach(function(s){if(s[0]===n)t=s[1]})});return t}
function conc(n,id){var r=null;(SS[n]?SS[n].concepts:[]).forEach(function(c){if(c.id===id)r=c});return r}
/* text amb enllaços [[id|text]] */
function rt(s,n){return esc(s).replace(/\[\[([a-z0-9-]+)\|([^\]]+)\]\]/g,function(_,id,t){return '<a class="cl" href="#/s'+n+'/conceptes/c-'+id+'">'+t+'</a>'})}
/* ---------- domini ---------- */
function rec(n,id,ok){var p=P(),k=n+":"+id;p.m[k]=(p.m[k]||[]).concat(ok?1:0).slice(-5);W(p)}
function recMany(n,res){var p=P();Object.keys(res).forEach(function(id){var k=n+":"+id;res[id].forEach(function(o){p.m[k]=(p.m[k]||[]).concat(o).slice(-5)})});W(p)}
function dom(n,id){var a=P().m[n+":"+id];if(!a||!a.length)return{s:"no",t:"Sense avaluar"};var f=a.reduce(function(x,y){return x+y},0)/a.length;
if(a.length>=2&&f>=0.8&&a[a.length-1]===1)return{s:"ok",t:"Dominat"};if(f>=0.5)return{s:"pr",t:"En procés"};return{s:"rp",t:"A repassar"}}
function sesStats(n){var c={ok:0,pr:0,rp:0,no:0};SS[n].concepts.forEach(function(k){if(!k.ref)c[dom(n,k.id).s]++});return c}
function pct(n){var c=sesStats(n),t=SS[n].concepts.filter(function(k){return !k.ref}).length;return Math.round(100*c.ok/t)}
/* ---------- estructura de pàgines de sessió ---------- */
var T=[["estudia","Estudia"],["conceptes","Conceptes clau"],["avalua","Avalua’t"]];
function shell(tab,body){
return '<div class="sess t-'+tab+'"><aside><span class="tag">'+esc(D.bloc)+'</span><b class="n" aria-hidden="true">S'+D.n+'</b><nav aria-label="Apartats de la sessió '+D.n+'">'+T.map(function(t){return '<a href="#/s'+D.n+'/'+t[0]+'"'+(t[0]===tab?' aria-current="page"':'')+'>'+t[1]+'</a>'}).join("")+'</nav></aside><div class="body"><h2>'+esc(D.title)+'</h2><p class="lead">'+esc(D.lead)+'</p>'+body+'</div></div>'}
/* ---------- inici ---------- */
function home(){var p=P();
function row(n,t){var on=!!SS[n],v=on?pct(n):null,vis=on&&p.v[n]?Object.keys(p.v[n]).filter(function(k){return k!=="aplica"}).length:0,g=on?'a href="#/s'+n+'/estudia"':'div';
return '<'+g+' class="row'+(on?'':' off')+'"><b class="n">S'+n+'</b><span class="t">'+esc(t)+'</span>'+(on?'':'<span class="pr mono">Properament</span>')+'</'+g.split(" ")[0]+'>'}
var bl=C.blocs.map(function(b,i){return '<section class="band b'+(i+1)+'" aria-labelledby="h'+b.id+'"><h2 id="h'+b.id+'">'+esc(b.t)+'</h2><p>'+esc(b.s)+'</p>'+b.ses.map(function(s){return row(s[0],s[1])}).join("")+'</section>'}).join("");
M.innerHTML='<section class="hero"><b class="giant" aria-hidden="true">GEC</b><div class="hi"><h1>Gestió d’Empreses de Comunicació</h1><p>Manual digital d’estudi autònom per a l’assignatura. Estudia, repassa conceptes i comprova què domines.</p></div></section>'+
'<section class="ident pad" aria-label="Identificació del recurs"><dl class="idl"><div><dt>Assignatura</dt><dd>Gestió d’Empreses de Comunicació</dd></div><div><dt>Titulació</dt><dd>Grau en Comunicació i Periodisme Audiovisuals, tercer curs</dd></div><div><dt>Universitat</dt><dd>Universitat de Lleida</dd></div><div><dt>Curs</dt><dd>2026/2027</dd></div><div><dt>Docent</dt><dd>Maria Domènech Nadal</dd></div><div><dt>Naturalesa</dt><dd>Material docent de suport, elaborat per la professora de l’assignatura. És un recurs complementari a les sessions presencials: no substitueix el temari ni la guia docent, i no pertany a cap plataforma oficial de la Universitat de Lleida</dd></div></dl></section>'+bl+
'<section class="res" aria-label="Recursos generals"><a href="#/glossari">Glossari</a><a href="#/simulacre">Simulacre</a></section>'}
/* ---------- Estudia ---------- */
function tbl(n,id){var t=null;D.taules.forEach(function(x){if(x.id===id)t=x});
return '<div class="tw" tabindex="0" role="region" aria-label="'+esc(t.h)+'"><table><caption>'+esc(t.h)+'</caption><thead><tr>'+t.cols.map(function(c){return '<th scope="col">'+esc(c)+'</th>'}).join("")+'</tr></thead><tbody>'+t.rows.map(function(r){return '<tr>'+r.map(function(c,i){return i===0?'<th scope="row">'+rt(c,n)+'</th>':'<td>'+rt(c,n)+'</td>'}).join("")+'</tr>'}).join("")+'</tbody></table></div>'}
function gantt(g){var cols=g.setm,h='<th scope="col">Tasca</th><th scope="col">Responsable</th>';for(var i=1;i<=cols;i++)h+='<th scope="col" class="gw">S'+i+'</th>';
var rows=g.rows.map(function(r){if(r.length===1)return '<tr class="gg"><th scope="colgroup" colspan="'+(cols+2)+'">'+esc(r[0])+'</th></tr>';
var c='';for(var i=1;i<=cols;i++){var on=i>=r[2]&&i<=r[3];c+=on?'<td class="gb"><span class="vh">Activa</span></td>':'<td></td>'}
return '<tr><th scope="row">'+esc(r[0])+'<span class="vh"> (de la setmana '+r[2]+' a la '+r[3]+')</span></th><td>'+esc(r[1])+'</td>'+c+'</tr>'}).join("");
return '<div class="tw" tabindex="0" role="region" aria-label="'+esc(g.h)+'"><table class="gantt"><caption>'+esc(g.h)+'</caption><thead><tr>'+h+'</tr></thead><tbody>'+rows+'</tbody></table></div>'}
function blk(n,b){
if(b.p)return '<p>'+rt(b.p,n)+'</p>';
if(b.t)return tbl(n,b.t);
if(b.g){var gg=null;D.gantts.forEach(function(x){if(x.id===b.g)gg=x});return gantt(gg)}
if(b.cad)return '<figure class="cad"><figcaption>'+esc(b.cad.h)+'</figcaption><ol>'+b.cad.passos.map(function(s){return '<li><b>'+rt(s[0],n)+'</b><span>'+rt(s[1],n)+'</span></li>'}).join("")+'</ol></figure>';
if(b.ex)return '<aside class="box ex" aria-label="'+esc(b.ex.h)+'"><h4>'+esc(b.ex.h)+'</h4><p>'+rt(b.ex.p,n)+'</p></aside>';
if(b.cas)return '<aside class="box cs" aria-label="'+esc(b.cas.h)+'"><h4>'+esc(b.cas.h)+'</h4><p>'+rt(b.cas.p,n)+'</p></aside>';
if(b.impl)return '<p>'+rt(b.impl,n)+'</p>';
if(b.llista)return '<aside class="box ob"><h4>'+esc(b.llista.h)+'</h4><ul>'+D[b.llista.ref].map(function(o){return '<li>'+esc(o)+'</li>'}).join("")+'</ul></aside>';
return ""}
function estudia(){
var toc='<nav class="toc" aria-label="Contingut de la sessió"><ol>'+D.estudia.map(function(s){return '<li><a href="#/s'+D.n+'/estudia/sec-'+s.id+'">'+esc(s.h)+'</a></li>'}).join("")+'</ol></nav>';
return shell("estudia",'<p class="mono">Consultar no és dominar: el domini s’actualitza quan respons exercicis i tests.</p>'+toc+D.estudia.map(function(s){return '<article id="sec-'+s.id+'" tabindex="-1"><h3>'+esc(s.h)+'</h3>'+s.b.map(function(b){return blk(D.n,b)}).join("")+'</article>'}).join("")+
'<p class="nx"><a class="go" href="#/s'+D.n+'/conceptes">Passa als conceptes clau</a></p>')}
/* ---------- Conceptes ---------- */
var cf="tot";
function cardHtml(c,gn){var N=gn||D.n;if(c.ref){var d0=dom(SS[c.ref]?c.ref:N,c.id);return '<div class="cw" id="w-'+c.id+'" data-cat="'+c.cat+'"><button class="cd" id="c-'+c.id+'" aria-expanded="false" aria-controls="d-'+c.id+'"><strong>'+esc(c.t)+'</strong>'+(d0.s==="no"?"":'<span class="mono st st-'+d0.s+'">'+d0.t+'</span>')+'</button><div class="cdt" id="d-'+c.id+'" hidden><p>Aquest concepte es defineix i es treballa a fons a la <a class="cl" href="#/s'+c.ref+'/conceptes/c-'+c.id+'">sessió '+c.ref+'</a>.</p><p><a href="#/s'+N+'/estudia/sec-'+c.sec+'">Torna a l’apartat d’estudi</a></p></div></div>'}
var d=dom(N,c.id),a=P().a[N+":"+c.id]||"",rel=(c.r||[]).map(function(r){var k=conc(N,r);return k?'<a class="cl" href="#/s'+N+'/conceptes/c-'+r+'">'+esc(k.t)+'</a>':""}).join(", ");
return '<div class="cw" id="w-'+c.id+'" data-cat="'+c.cat+'"><button class="cd" id="c-'+c.id+'" aria-expanded="false" aria-controls="d-'+c.id+'"><strong>'+esc(c.t)+'</strong>'+(gn||d.s==="no"?'':'<span class="mono st st-'+d.s+'">'+d.t+'</span>')+'</button>'+
'<div class="cdt" id="d-'+c.id+'" hidden><p><b>Definició.</b> '+esc(c.d)+'</p>'+(c.ex?'<p><b>Exemple.</b> '+esc(c.ex)+'</p>':'')+'<p><b>No s’ha de confondre amb.</b> '+esc(c.no)+'</p>'+(rel?'<p><b>Relacionats.</b> '+rel+'</p>':'')+
(gn?'<p><b>Sessió.</b> '+N+', '+esc(SS[N].title)+'</p>':'')+'<p><a href="#/s'+N+'/estudia/sec-'+c.sec+'">Torna a l’apartat d’estudi</a></p>'+
(gn?'':'<fieldset class="ar"><legend>Com ho veus?</legend>'+[["sap","Ho domino"],["dubte","Tinc dubtes"],["no","No ho sé"]].map(function(o){return '<label><input type="radio" name="ar-'+c.id+'" data-n="'+N+'" value="'+o[0]+'"'+(a===o[0]?' checked':'')+'>'+o[1]+'</label>'}).join("")+'</fieldset>')+'</div></div>'}
function conceptes(){
var cats=Object.keys(D.cats);
var f='<fieldset class="fl"><legend>Filtra per àmbit</legend><label><input type="radio" name="cf" value="tot"'+(cf==="tot"?' checked':'')+'>Tots</label>'+cats.map(function(k){return '<label><input type="radio" name="cf" value="'+k+'"'+(cf===k?' checked':'')+'>'+esc(D.cats[k])+'</label>'}).join("")+'</fieldset>';
return shell("conceptes",'<p>Activa una targeta per veure’n la definició, un exemple i el que no s’ha de confondre. L’estat de domini surt dels teus resultats a Avalua’t; la teva valoració és independent.</p>'+f+'<div class="cards" id="cds">'+D.concepts.map(function(c){return cardHtml(c)}).join("")+'</div>')}
function openCard(id){var b=document.getElementById("c-"+id);if(!b)return;var w=b.parentNode;if(w.hidden){cf="tot";[].forEach.call(document.querySelectorAll(".cw"),function(x){x.hidden=false})}
setCard(b,true);b.scrollIntoView({block:"center"});b.focus()}
/* ---------- Avalua't i simulacre (motor de test) ---------- */
function prep(pool){return pool.map(function(q){var o=q.o.map(function(t,i){return{t:t,ok:i===q.k}});return{id:q.id,s:q.s,c:q.c,q:q.q,e:q.e,o:sh(o)}})}
function quiz(root,pool,opt){
/* pool: [{s,c,q,o,k,e,id}] ; opt.n, opt.title */
var qs=prep(pool);if(opt.n)qs=qs.slice(0,opt.n);
root.innerHTML='<fieldset class="md"><legend>Tipus de correcció</legend><label><input type="radio" name="md" value="i" checked>Immediata: cada resposta es corregeix a l’instant</label><label><input type="radio" name="md" value="f">Final: es corregeix tot en acabar, com a l’examen</label></fieldset><p><button class="go" id="st" type="button">Comença ('+qs.length+' preguntes)</button></p>';
root.querySelector("#st").onclick=function(){run(root,qs,root.querySelector("input[name=md]:checked").value,opt)}}
function run(root,qs,mode,opt){
var done=0;
root.innerHTML='<p class="mono" role="status" id="pg">0 de '+qs.length+' respostes</p>'+qs.map(function(q,i){return '<fieldset data-i="'+i+'"><legend>'+(opt.sess&&q.s?'<span class="mono qsn">Sessió '+q.s+'</span>':'')+(i+1)+'. '+esc(q.q)+'</legend>'+q.o.map(function(o,j){return '<label><input type="radio" name="q'+i+'" value="'+j+'">'+esc(o.t)+'</label>'}).join("")+'<p class="fb" role="status"></p></fieldset>'}).join("")+(mode==="f"?'<p><button class="go" id="fin" type="button">Corregeix l’examen</button></p>':'')+'<div id="res" tabindex="-1" class="resq"></div>';
function mark(f,q,j,fin){var g=q.o[j]&&q.o[j].ok;
[].forEach.call(f.querySelectorAll("input"),function(x){x.disabled=true;if(q.o[x.value].ok)x.parentNode.className="ok"});
if(j!==null&&!g)f.querySelector("input:checked").parentNode.className="ko";
f.querySelector(".fb").innerHTML='<strong>'+(j===null?"Sense resposta. ":g?"Correcte. ":"Incorrecte. ")+'</strong>'+esc(q.e);return !!g}
function finish(sel){var ok=0,res={},bad=[];
qs.forEach(function(q,i){var f=root.querySelector('[data-i="'+i+'"]'),ch=f.querySelector("input:checked"),j=ch?+ch.value:null,g=mark(f,q,j);if(g)ok++;else bad.push(i+1);
(res[q.s+"|"+q.c]=res[q.s+"|"+q.c]||[]).push(g?1:0)});
var byS={};Object.keys(res).forEach(function(k){var p=k.split("|");byS[p[0]]=byS[p[0]]||{};byS[p[0]][p[1]]=res[k]});Object.keys(byS).forEach(function(s){recMany(+s,byS[s])});
var rp=Object.keys(res).filter(function(k){return res[k].indexOf(0)>-1}).map(function(k){var p=k.split("|"),c=conc(+p[0],p[1]);return c?'<a class="cl" href="#/s'+p[0]+'/conceptes/c-'+p[1]+'">'+esc(c.t)+'</a>':""}).join(", ");
var r=document.getElementById("res");r.innerHTML='<h3>Resultat</h3><p><b>'+ok+' de '+qs.length+'</b> ('+Math.round(100*ok/qs.length)+'%). '+(bad.length?'Preguntes incorrectes o sense resposta: '+bad.join(", ")+'.':'Totes correctes.')+'</p>'+(rp?'<p>Conceptes a repassar: '+rp+'.</p>':'')+'<p><button class="go" id="rep" type="button">Repeteix amb preguntes noves</button></p>';
r.focus();r.querySelector("#rep").onclick=function(){opt.again()}}
root.onchange=function(e){if(e.target.name==="md")return;var f=e.target.closest("fieldset");if(!f||f.dataset.d)return;var i=+f.dataset.i;
if(mode==="i"){f.dataset.d=1;mark(f,qs[i],+e.target.value);done++;document.getElementById("pg").textContent=done+" de "+qs.length+" respostes";if(done===qs.length)finish()}
else{if(!f.dataset.a){f.dataset.a=1;done++}document.getElementById("pg").textContent=done+" de "+qs.length+" respostes"}};
if(mode==="f")root.querySelector("#fin").onclick=function(){if(done<qs.length&&!confirm("Hi ha "+(qs.length-done)+" preguntes sense respondre. Vols corregir igualment?"))return;this.disabled=true;finish()}}
function avalua(){
var weak=D.concepts.filter(function(c){if(c.ref)return false;var s=dom(D.n,c.id).s;return s==="rp"||s==="pr"}).length;
return shell("avalua",'<p>'+D.test.length+' preguntes de reconeixement i comprensió dels conceptes. A cada intent, l’ordre de les preguntes i de les opcions és aleatori. Si repeteixes, es valoren els darrers cinc intents de cada concepte.</p><div id="qz"></div>'+(weak?'<p><button class="go" id="prc" type="button">Practica només els conceptes a repassar o en procés ('+weak+')</button></p>':''))}
function startAvalua(){var root=document.getElementById("qz"),pool=D.test.map(function(q){q=Object.assign({},q);q.s=D.n;return q});
function go(p){quiz(root,p,{again:function(){go(p)}})}go(pool);
var b=document.getElementById("prc");if(b)b.onclick=function(){var ids=D.concepts.filter(function(c){if(c.ref)return false;var s=dom(D.n,c.id).s;return s==="rp"||s==="pr"}).map(function(c){return c.id});var sub=pool.filter(function(q){return ids.indexOf(q.c)>-1});go(sub.length?sub:pool);root.scrollIntoView()}}
/* ---------- Glossari ---------- */
function glos(){
var all=[];pub().forEach(function(n){SS[n].concepts.forEach(function(c){if(!c.ref)all.push({n:n,c:c})})});
all.sort(function(x,y){return x.c.t.localeCompare(y.c.t,"ca")});
M.innerHTML='<div class="pad pg"><h1>Glossari general</h1><p>'+all.length+' conceptes de les sessions publicades. Activa una targeta per veure’n la definició, un exemple i el que no s’ha de confondre.</p><div class="gf"><div><label for="f">Cerca un terme</label><input id="f" type="search"></div><div><label for="gs">Sessió</label><select id="gs"><option value="">Totes</option>'+pub().map(function(n){return '<option value="'+n+'">Sessió '+n+'</option>'}).join("")+'</select></div></div><p class="mono" id="gc" role="status"></p><nav id="gl" aria-label="Ordre alfabètic" class="mono"></nav><div id="g"></div></div>';
function r(){var nm=function(t){return t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")},v=nm(document.getElementById("f").value),s=document.getElementById("gs").value;
var a=all.filter(function(x){return (!s||String(x.n)===s)&&nm(x.c.t+" "+x.c.d).indexOf(v)>-1}),L={};
a.forEach(function(x){var l=x.c.t.charAt(0).normalize("NFD").charAt(0).toUpperCase();L[l]=(L[l]||[]).concat(x)});
document.getElementById("gc").textContent=a.length+" resultats";
document.getElementById("gl").innerHTML=Object.keys(L).map(function(l){return '<a href="#/glossari/g-'+l+'">'+l+'</a>'}).join(" ");
document.getElementById("g").innerHTML=Object.keys(L).map(function(l){return '<section aria-labelledby="g-'+l+'"><h2 class="gh" id="g-'+l+'" tabindex="-1">'+l+'</h2><div class="cards">'+L[l].map(function(x){return cardHtml(x.c,x.n)}).join("")+'</div></section>'}).join("")}
function r2(){closeCards(null);M.classList.remove("focus");r()}
r();document.getElementById("f").oninput=r2;document.getElementById("gs").onchange=r2}
/* ---------- Simulacre ---------- */
function simPool(){var ns=pub(),tot=ns.reduce(function(a,n){return a+SS[n].test.length},0),N=Math.min(40,tot),alloc={},used=0,base=Math.floor(N/ns.length);
ns.forEach(function(n){alloc[n]=Math.min(SS[n].test.length,base);used+=alloc[n]});
var o=sh(ns.slice()),i=0,g=0;while(used<N&&g<5000){var n=o[i%o.length];if(alloc[n]<SS[n].test.length){alloc[n]++;used++}i++;g++}
var r=[];ns.forEach(function(n){r=r.concat(sh(SS[n].test).slice(0,alloc[n]).map(function(q){q=Object.assign({},q);q.s=n;return q}))});return sh(r)}
function sim(){var ns=pub(),tot=ns.reduce(function(a,n){return a+SS[n].test.length},0);
M.innerHTML='<div class="pad ps"><h1>Simulacre d’examen</h1><p>Format de l’examen: 40 preguntes de quatre opcions. Les preguntes són originals de pràctica, no les de l’examen real.</p><div id="qz"></div></div>';
var root=document.getElementById("qz");function go(){quiz(root,simPool(),{again:go,sess:true})}go()}
/* ---------- Progrés ---------- */
function prog(){
var rows=pub().map(function(n){var c=sesStats(n),t=SS[n].concepts.filter(function(k){return !k.ref}).length,v=P().v[n]||{};
return '<tr><th scope="row"><a href="#/s'+n+'/estudia">Sessió '+n+'</a> '+esc(sesTitle(n))+'</th><td>'+Object.keys(v).filter(function(k){return k!=="aplica"}).length+' de 3</td><td>'+c.ok+'</td><td>'+c.pr+'</td><td>'+c.rp+'</td><td>'+c.no+'</td></tr>'}).join("");
var rp=[];pub().forEach(function(n){SS[n].concepts.forEach(function(c){if(c.ref)return;var d=dom(n,c.id);if(d.s==="rp")rp.push('<li><a class="cl" href="#/s'+n+'/conceptes/c-'+c.id+'">'+esc(c.t)+'</a> (sessió '+n+')</li>')})});
M.innerHTML='<div class="pad pg"><h1>El meu progrés</h1><p>Les dades només es guarden en aquest navegador. No hi ha registre ni dades personals.</p><div class="tw" tabindex="0" role="region" aria-label="Progrés per sessions"><table><caption>Estat per sessions</caption><thead><tr><th scope="col">Sessió</th><th scope="col">Apartats consultats</th><th scope="col">Dominats</th><th scope="col">En procés</th><th scope="col">A repassar</th><th scope="col">Sense avaluar</th></tr></thead><tbody>'+rows+'</tbody></table></div><p>Un concepte es considera dominat quan els darrers resultats són majoritàriament correctes i l’últim ho és. Consultar un apartat no el fa dominat.</p><h2 class="h3">Conceptes a repassar</h2>'+(rp.length?'<ul>'+rp.join("")+'</ul>':'<p>De moment no n’hi ha cap.</p>')+
'<h2 class="h3">Còpia de seguretat</h2><p><button class="go" id="ex" type="button">Exporta el progrés</button> <label class="fl2" for="im">Importa un fitxer de progrés</label><input id="im" type="file" accept="application/json"> <button class="go" id="rs" type="button">Esborra el progrés</button></p><p class="rs" id="pm" role="status"></p></div>';
document.getElementById("ex").onclick=function(){var b=new Blob([JSON.stringify(P())],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="progres-gec.json";a.click()};
document.getElementById("im").onchange=function(e){var f=e.target.files[0];if(!f)return;var r=new FileReader();r.onload=function(){try{var o=JSON.parse(r.result);if(!o||typeof o!=="object"||!o.m)throw 0;W(o);document.getElementById("pm").textContent="Progrés importat.";prog()}catch(x){document.getElementById("pm").textContent="El fitxer no és vàlid."}};r.readAsText(f)};
document.getElementById("rs").onclick=function(){if(confirm("Vols esborrar tot el progrés d’aquest navegador?")){W({v:{},m:{},a:{}});prog()}}}
/* ---------- enrutador ---------- */
function route(){
var h=location.hash.replace(/^#\/?/,"").split("/"),m=/^s(\d+)$/.exec(h[0]),tt="";D=m?SS[+m[1]]:null;
document.body.classList.toggle("audit",/audit/.test(location.search));M.classList.remove("focus");
if(m&&D){var t=h[1]||"estudia";if(!/^(estudia|conceptes|avalua)$/.test(t))t="estudia";
M.innerHTML=({estudia:estudia,conceptes:conceptes,avalua:avalua}[t])();
var p=P();p.v[D.n]=p.v[D.n]||{};p.v[D.n][t]=1;W(p);
tt="Sessió "+D.n+", "+T.filter(function(x){return x[0]===t})[0][1]+" | ";
if(t==="avalua")startAvalua();
}
else if(m){M.innerHTML='<div class="pad"><h1>Sessió '+m[1]+'</h1><p>Aquesta sessió encara no és disponible.</p><p><a href="#/">Torna a l’inici</a></p></div>'}
else if(h[0]==="glossari"){glos();tt="Glossari | "}
else if(h[0]==="simulacre"){sim();tt="Simulacre | "}
else if(h[0]==="progres"){prog();tt="Progrés | "}
else{home()}
[].forEach.call(document.querySelectorAll("header nav a"),function(a){var on=a.hash==="#/"+h[0]||(a.hash==="#/"&&!h[0])||(m&&/^#\/s\d+/.test(a.hash));if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
document.title=tt+"Gestió d’Empreses de Comunicació";
window.scrollTo(0,0);
var tg=h[2];
if(m&&D&&tg){if(/^c-/.test(tg))openCard(tg.slice(2));else{var el=document.getElementById(tg);if(el){el.scrollIntoView();el.focus()}}}
else if(h[0]==="glossari"&&h[1]){var g=document.getElementById(h[1]);if(g){g.scrollIntoView();g.focus()}}
else M.focus()}
function closeCards(not){[].forEach.call(M.querySelectorAll('.cd[aria-expanded="true"]'),function(o){if(o===not)return;o.setAttribute("aria-expanded","false");document.getElementById(o.getAttribute("aria-controls")).hidden=true;o.parentNode.classList.remove("op")})}
function setCard(b,on){closeCards(on?b:null);b.setAttribute("aria-expanded",String(on));document.getElementById(b.getAttribute("aria-controls")).hidden=!on;b.parentNode.classList.toggle("op",on);M.classList.toggle("focus",on)}
M.addEventListener("click",function(e){var b=e.target.closest(".cd");if(!b)return;setCard(b,b.getAttribute("aria-expanded")!=="true")});
M.addEventListener("change",function(e){var t=e.target;
if(t.name&&t.name.indexOf("ar-")===0){var p=P();p.a[(t.dataset.n||D.n)+":"+t.name.slice(3)]=t.value;W(p)}
if(t.name==="cf"){cf=t.value;closeCards(null);M.classList.remove("focus");[].forEach.call(document.querySelectorAll(".cw"),function(w){w.hidden=cf!=="tot"&&w.dataset.cat!==cf})}});
M.addEventListener("click",function(e){var a=e.target.closest("a.cl");if(a&&location.hash===a.getAttribute("href")){e.preventDefault();route()}});
window.addEventListener("hashchange",route);route();
})();
