'use strict';
const $=x=>document.getElementById(x),seq=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i)),sum=a=>a.reduce((x,y)=>x+y,0),fmt=x=>Number(x.toFixed(3)),pi=Math.PI,M='#79ecda',Y='#ffd283',V='#afa6ff',B='#88acc2',W='#f7faee',N='#082138',R='#ff9e92'
const line=(x,y,u,v,c=B,w=2,d='')=>'<path d="M'+x+' '+y+'L'+u+' '+v+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+d+'"/>',dot=(x,y,r,c=M)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>',txt=(x,y,t,c=W,z=19,a='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+a+'" fill="'+c+'" font-size="'+z+'" font-weight="550">'+t+'</text>',box=(x,y,w,h,c,r=5)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>',path=(ps,c=M,w=3,f='none',d='')=>'<path d="M'+ps.map(p=>p.join(' ')).join('L')+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="'+d+'"/>',join=(n,f)=>seq(n,f).join(''),star=(x,y,c=Y)=>path(seq(9,i=>[x+(i%2?4:12)*Math.cos(i*pi/4),y+(i%2?4:12)*Math.sin(i*pi/4)]),c,1,c)
function rng(n){return (a,b)=>{n=(Math.imul(1664525,n)+1013904223)>>>0;return a+Math.floor(n/4294967296*(b-a+1))}}
let mem={},slot=read('odyssey.slot')||'0',user,stage=0,page=0,g,v,round,done=false
function read(k){try{return localStorage.getItem(k)}catch{return mem[k]}}
function write(k,x){mem[k]=x;try{localStorage.setItem(k,x)}catch{$('local').textContent='Temporary session • Storage unavailable'}}
function load(){user=JSON.parse(read('odyssey.v1.'+slot)||'null')||{name:'Sailor '+(+slot+1),seed:Math.floor(Math.random()*4294967296),wins:seq(20,()=>0),turn:seq(20,()=>0),pending:{}};page=user.last>10?1:0;save()}
function save(){write('odyssey.v1.'+slot,JSON.stringify(user));$('profile').textContent=user.name;$('stars').textContent='✦ '+sum(user.wins)}
$('profile').onclick=()=>{let d=$('slots');d.replaceChildren();for(let j=0;j<5;j++){let b=document.createElement('button');b.type='button';b.textContent=JSON.parse(read('odyssey.v1.'+j)||'null')?.name||'Sailor '+(j+1);if(j==slot)b.className='on';b.onclick=()=>{slot=String(j);write('odyssey.slot',slot);load();$('dlg').close();location.hash='map';route()};d.append(b)}$('nick').value=user.name;$('dlg').showModal()}
$('dlg').onsubmit=e=>{if(e.submitter?.value==='save'){user.name=$('nick').value.trim()||'Sailor '+(+slot+1);save()}}
const coords=[[99,305],[270,252],[445,320],[570,210],[515,85],[687,65],[845,126],[960,246],[801,321],[686,238]]
function island(x,y,i){
 let r=rng(i*678+13),h=seq(20,j=>{let a=j*pi/10,k=r(82,115)/100;return [64*Math.cos(a)*k,31*Math.sin(a)*k]})
 let rock=(u,v,z,c)=>path([[u-z,v],[u,v-z*1.65],[u+z,v]],c,1,c)+path([[u,v-z*1.65],[u+z,v],[u+4,v]],'#143e4d',1,'#143e4d')+path([[u-z*.32,v-z*1.12],[u,v-z*1.65],[u+z*.32,v-z*1.12],[u+3,v-z*1.23]],W,1,W)
 return '<a class="node" href="#'+i+'" aria-label="'+chart[i-1].name+'"><g transform="translate('+x+' '+y+')"><title>'+i+' · '+chart[i-1].name+'</title>'+[1.35,1.19,1,.89].map((k,j)=>path(h.map(([x,y])=>[x*k,y*k+10-j*3]),['#518caa55','#4aafbb66','#ffe0a3','#408d7c'][j],2,['#3b95a322','#38aaa966','#e9bc77',page?'#697fa0':'#48a389'][j])).join('')+rock(-14,6,29,'#286273')+rock(15,8,21,'#2c7180')+join(4,j=>{let x=j<2?-44+j*10:17+j*8;return path([[x-6,8],[x,-r(8,20)],[x+6,8]],'#124755',1,'#124755')})+'<circle class="pin" r="23" cy="4" fill="'+(user.wins[i-1]?M:Y)+'" stroke="'+N+'" stroke-width="4"/>'+txt(0,12,i,N,23)+'</g></a>'
}
function badge(n){return n>=10?'Master':n>=5?'Captain':n>=3?'Pilot':n?'Scout':'Uncharted'}
function milestone(n){return n>=10?'Master · '+n+' stars':badge(n)+' · '+(n>=5?10-n:n>=3?5-n:n?3-n:1)+' to '+badge(n>=5?10:n>=3?5:n?3:1)}
function map(n=page){
 page=n;let r=rng(122),start=n*10,pts=coords.map(([x,y],j)=>[x,y+(n?(j%2?19:-22):0)])
 let sea='<svg viewBox="0 0 1060 390" aria-label="Select a numbered island"><defs><linearGradient id="ocean" x2="1" y2="1"><stop stop-color="#0a293f"/><stop offset="1" stop-color="'+(n?'#423b78':'#126075')+'"/></linearGradient></defs>'+box(0,0,1060,390,'url(#ocean)')+join(130,()=>{let x=r(0,1060),y=r(0,390);return x<480&&y<220?'':line(x,y,x+r(5,35),y,'#aaf7f62c',1.5)})+path(pts,'#b3e1d2',2,'none','5 8')+pts.map(([x,y],j)=>island(x,y,start+j+1)).join('')+'</svg>'
 $('app').innerHTML='<div class="atlas">'+sea+'<div class="intro"><small>Math Studio &nbsp; / &nbsp; Sea chart 0'+(n+1)+'</small><h1>Math Odyssey</h1><p>Choose an island. Solve its puzzle to earn a star, then sail again with new conditions.</p></div></div><div class="row"><div class="tabs"><button class="'+(!n?'on':'')+'" onclick="map(0)">01–10 · Sunlit Isles</button><button class="'+(n?'on':'')+'" onclick="map(1)">11–20 · Moonlit Isles</button></div><a class="pill gold" href="#'+(user.last||1)+'">'+(user.last?'Resume '+chart[user.last-1].name:'Begin with Sunshot')+' →</a></div><div class="list">'+chart.slice(start,start+10).map((a,j)=>'<article class="voyage"><a href="#'+(start+j+1)+'"><span>'+badge(user.wins[start+j])+' · ✦ '+user.wins[start+j]+'</span><small>Island '+String(start+j+1).padStart(2,'0')+'</small><h3>'+a.name+' ↗</h3><p>'+a.desc+'</p></a><a href="'+a.link+'">'+a.id+' · '+a.topic+'</a></article>').join('')+'</div>'
}
function route(){let id=Number(location.hash.slice(1));window.scrollTo(0,0);if(id>=1&&id<=20&&Number.isInteger(id)){stage=id-1;page=stage>=10?1:0;user.last=id;start()}else map()}
function start(){
 let a=chart[stage];round=user.turn[stage];let seed=(user.seed+Math.imul(round,2654435761)+stage*437349)>>>0
 g=generate(stage+1,seed,user.wins[stage]);v=user.pending[stage]?.slice()||g.init.slice();done=false;save()
 $('app').innerHTML='<div class="row"><div><small>Island '+(stage+1)+' / 20 &nbsp; · &nbsp; Round '+(round+1)+' &nbsp; · &nbsp; '+milestone(user.wins[stage])+'</small><h1>'+a.name+'</h1></div><a class="pill" href="#'+((stage+1)%20+1)+'">Next island →</a></div><section class="game launch"><div class="panel"><div class="canvas" id="drawing"></div><div class="read" id="read"></div></div><aside><small>'+a.topic+'</small><h2>'+g.title+'</h2><p>'+g.ask+'</p><div id="controls"></div><div class="tools" id="actions"><button class="gold" onclick="check()">'+g.action+'</button><button onclick="hint()">Hint</button><button onclick="reset()">Reset</button></div><div id="info" class="result" role="status"></div><details style="margin-top:18px"><summary>Learning tools</summary><a target="_blank" rel="noopener" href="'+a.link+'">↗ '+a.book+' · '+a.id+'<br>'+a.topic+'</a>'+(stage===0?'<a target="_blank" href="../explore-100/index.html#play/1">↗ Explore 100 · The parabola</a>':'')+'<a href="#map">← Back to the chart</a></details></aside></section>'
 $('drawing').onclick=e=>{let h=e.target.closest('[data-pick]');if(h)pick(+h.dataset.pick)}
 controls();draw()
}
function controls(){
 $('controls').innerHTML=g.fields.map(([name,min,max],j)=>'<label>'+name+'<output id="o'+j+'"></output><div class="step"><button type="button" aria-label="Decrease '+name+'" onclick="alter('+j+',-1)">−</button><input aria-label="'+name+'" id="f'+j+'" type="range" min="'+min+'" max="'+max+'" value="'+v[j]+'" oninput="setv('+j+',+this.value)"><button type="button" aria-label="Increase '+name+'" onclick="alter('+j+',1)">+</button></div></label>').join('')+(g.choices?'<div class="tools">'+g.choices.map((n,i)=>'<button id="pick'+i+'" onclick="pick('+i+')">'+n+'</button>').join('')+(g.route?'<button onclick="v.pop();draw()">Undo</button>':'')+'</div>':'')
}
function pick(i){if(done)return;if(g.route){if(v.length>=g.limit){$('info').dataset.retry=1;$('info').textContent='Route full. Check it or use Undo.';return}v.push(i)}else if(g.toggle){if(v.includes(i))v.splice(v.indexOf(i),1);else v.push(i)}else v=[i];draw()}
function alter(j,d){setv(j,Math.min(g.fields[j][2],Math.max(g.fields[j][1],v[j]+d)))}
function setv(j,x){if(!done){v[j]=x;draw()}}
function draw(){
 g.fields.forEach((f,j)=>{$('o'+j).textContent=v[j];$('f'+j).value=v[j]})
 g.choices?.forEach((n,i)=>{$('pick'+i).classList.toggle('on',v.includes(i));$('pick'+i).setAttribute('aria-pressed',v.includes(i))})
 let [art,read]=g.display(v);$('drawing').innerHTML='<svg viewBox="0 0 600 390" aria-label="'+g.title+'" role="img">'+art+'</svg>';$('read').textContent=read
 if(!done){user.pending[stage]=v.slice();save();if($('info').dataset.retry)$('info').replaceChildren()}
}
function reset(){v=g.init.slice();$('info').replaceChildren();draw()}
function hint(){delete $('info').dataset.retry;$('info').innerHTML='<strong>Try this</strong><p>'+g.hint+'</p><button onclick="reveal()">Show a worked route · no star</button>'}
function reveal(){user.assist??={};user.assist[stage]=true;save();$('info').innerHTML='<strong>One route</strong><p>'+g.why+'</p><button onclick="demo()">See it on the diagram</button>'}
function demo(){v=g.solution.slice();draw()}
function check(){
 if(done)return
 let res=g.test(v);if(res!==true){$('info').dataset.retry=1;$('info').innerHTML='<strong>Try another approach</strong><p>'+res+'</p>';return}
 done=true;const assisted=user.assist?.[stage];if(!assisted)user.wins[stage]++;if(assisted)delete user.assist[stage];user.turn[stage]++;delete user.pending[stage];save();draw()
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 let paper=$('drawing')
 for(let j=0;j<12;j++){let sp=document.createElement('span');sp.className='spark';sp.textContent='✦';sp.style.setProperty('--x',Math.cos(j*pi/6)*130+'px');sp.style.setProperty('--y',Math.sin(j*pi/6)*110+'px');paper.append(sp);setTimeout(()=>sp.remove(),950)}
 }
 $('controls').querySelectorAll('input,button').forEach(e=>e.disabled=true)
 $('actions').innerHTML='<button class="gold" onclick="start()">New round ↻</button><a style="margin:0" href="#map">Sea chart</a>'
 $('info').innerHTML='<strong>'+(assisted?'Guided round · no star · ':'✦ One star earned · ')+milestone(user.wins[stage])+'</strong><p>'+(g.explain?g.explain(v):g.why)+'</p>'
}
