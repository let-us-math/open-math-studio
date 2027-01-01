
'use strict';
const $=id=>document.getElementById(id), round=x=>Math.round(x*1e6)/1e6, fmt=x=>String(round(x)).replace('-','−'), sign=x=>x===0?'':x<0?' − '+fmt(-x):' + '+fmt(x), sq=x=>x*x;
const Q=(v,title,story,ask,choices,key,hint,why)=>({v,title,story,ask,choices,key,hint,why});
const pathway=!(location.search||'').includes('classic'),storageKey='mathstudio.explore100.v1'+(pathway?'.journey':''),models=new Map();
let profile={mode:'light',lessons:{},daily:{},dailyHelp:{},days:{},last:35,name:''},local=true,data={},active=0,model,chapters,tasks,total;
// Exact rational input. No evaluation of student-provided code.
function rationalInput(input){
 let s=String(input).trim().replaceAll('−','-').replaceAll('⁄','/').replaceAll('÷','/');
 if(s.length>64)return null;
 function scalar(s){
  s=s.trim();
  if(/^[+-]?[1-9]\d{0,2}(,\d{3})+(\.\d+)?$/.test(s))s=s.replaceAll(',','');
  else if(/^[+-]?\d+,\d+$/.test(s))s=s.replace(',','.');
  if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(s))return null;
  const dp=(s.split('.')[1]||'').length;
  return [BigInt(s.replace('.','')),10n**BigInt(dp)]
 }
 let parts=s.split('/');if(parts.length>2)return null;
 let a=scalar(parts[0]),b=scalar(parts[1]??'1');
 if(!a||!b||!b[0])return null;
 return [a[0]*b[1],a[1]*b[0]]
}
function sameValue(p,r){return !!p&&!!r&&p[0]*r[1]===p[1]*r[0]}
function verifyRegistration(n,m){
 const fail=(where)=>{throw Error('Invalid investigation '+n+' at '+where)};
 if(!releases[n]||models.has(n)||!m.tasks?.length||m.tasks.length!==m.chapters?.length||m.tasks.flat().length!==releases[n].steps||!m.renderScene||!m.playModel)fail('registration');
 m.tasks.forEach((set,a)=>{
  if(!set.length||m.deeper?.[a]?.length!==3)fail('chapter '+a);
  set.forEach((q,b)=>{
   const c=m.controlList?.(a,b)||m.chapters[a][4],where=a+' / '+b;
   if(![q.title,q.story,q.ask,q.hint,q.why].every(t=>typeof t==='string'&&t.trim())||q.v.length!==c.length)fail(where);
   c.forEach(([,lo,hi,step],k)=>{let v=q.v[k],t=(v-lo)/step;
    if(!Number.isFinite(v)||v<lo||v>hi||!(step>0)||Math.abs(t-Math.round(t))>1e-7)fail(where+' slider '+k)});
   if(Array.isArray(q.choices)){if(!Number.isInteger(q.key)||!q.choices[q.key]||new Set(q.choices).size!==q.choices.length)fail(where+' choices')}
   else if(q.choices==='order'){if(!Array.isArray(q.key)||q.key.length<2||new Set(q.key).size!==q.key.length)fail(where+' proof')}
   else if(q.choices==='lab'){if(typeof q.key!=='function'||q.key(q.v))fail(where+' model')
    if(q.goal&&(!q.key(q.goal)||q.goal.length!==c.length||q.goal.some((v,k)=>{let [,l,h,d]=c[k];return v<l||v>h||!Number.isInteger(round((v-l)/d))})))fail(where+' unreachable')}
   else if(q.choices!=='num'||!Number.isFinite(q.key))fail(where+' number')
  })
 })
}
function sanitise(p){
 const result={mode:p?.mode==='dark'?'dark':'light',name:String(p?.name||'').slice(0,24),last:releases[p?.last]?Number(p.last):41,days:{},daily:{},dailyHelp:{},lessons:{}};
 for(let field of ['days','daily','dailyHelp'])for(let [k,val] of Object.entries(p?.[field]||{}))if(/^\d{1,6}$/.test(k)&&val===true)result[field][k]=true;
 for(let [n,l] of Object.entries(p?.lessons||{})){
  if(!/^\d+$/.test(n)||!l||typeof l!=='object')continue;
  let d={i:Number.isInteger(l.i)?l.i:0,j:Number.isInteger(l.j)?l.j:0,done:{},attempts:{},review:{},assisted:{}};
  for(let field of ['done','attempts','review','assisted'])for(let [k,val] of Object.entries(l[field]||{})){
    if(!/^\d+-\d+$/.test(k))continue;
    if(field==='attempts'){if(Number.isSafeInteger(val)&&val>0)d[field][k]=val}
    else if(val===true)d[field][k]=true
  }
  if(l.draft&&typeof l.draft==='object')d.draft=l.draft;
  d.stars={};for(let k=0;k<8;k++)if(l.stars?.[k]===true)d.stars[k]=true;
  if(Number.isInteger(l.studio?.n)&&l.studio.n>=0&&l.studio.n<8&&Array.isArray(l.studio.moves)&&l.studio.moves.every(Number.isInteger))d.studio=l.studio;
  result.lessons[n]=d
 }
 return result
}
function draft(){
 if(!active||solved||!q)return;
 data.draft={code:id(),actions:q.board?trail.slice():[],estimate:q.mission?estimate:null,note:q.mission?scratch19.slice(0,500):'',values:v.slice(),answer:Array.isArray(q.choices)?answer:null,order:order.slice(),input:q.choices==='num'?$('number').value.slice(0,64):''}
}
function remember(){
 if(!active||solved)return;
 draft();clearTimeout(saveTimer);saveTimer=setTimeout(save,250)
}
function restoreDraft(d){
 if(!d||d.code!==id())return;
 if(q.board&&Array.isArray(d.actions)&&d.actions.every(Number.isInteger)){try{trail=d.actions.slice();paintWork()}catch{trail=[];paintWork()}}if(q.mission){estimate=Number.isInteger(d.estimate)?d.estimate:null;scratch19=String(d.note||"").slice(0,500);paintEstimate()}
 const limits=model.controlList?.(i,j)||chapters[i][4];
 if(Array.isArray(d.values)&&d.values.length===limits.length&&d.values.every((x,n)=>{
 let [,lo,hi,step]=limits[n];return Number.isFinite(x)&&x>=lo&&x<=hi&&Math.abs((x-lo)/step-Math.round((x-lo)/step))<1e-7
 })){v=d.values.slice();draw()}
 if(q.choices==='num'&&typeof d.input==='string')$('number').value=d.input.slice(0,64);
 if(Array.isArray(q.choices)&&Number.isInteger(d.answer)&&q.choices[d.answer]){answer=d.answer;answers()}
 if(q.choices==='order'&&Array.isArray(d.order)&&d.order.length===order.length&&new Set(d.order).size===order.length&&d.order.every(k=>Number.isInteger(k)&&k>=0&&k<order.length)){order=d.order.slice();answers()}
}
function reviewList(){
 return Object.keys(data.review||{}).filter(k=>data.review[k]).map(k=>k.split('-').map(Number)).filter(([a,b])=>tasks[a]?.[b])
}
function reviewMenu(){
 const items=reviewList();
 if(!items.length)return '';
 return '<h3>Try again independently</h3><p class="tip">A missed answer or a revealed solution adds a step here. Solve it on a fresh attempt to clear it. Your XP stays the same.</p>'+items.map(([a,b])=>'<button class="menu" onclick="closeDialog();start('+a+','+b+')"><span>'+chapters[a][0]+' · Step '+(b+1)+'<small>'+tasks[a][b].title+'</small></span>↻</button>').join('')
}
let saveTimer,needsPractice=false;

function registerLesson(n,module){verifyRegistration(n,module);models.set(n,module)}
try{
 const raw=localStorage.getItem(storageKey);
 if(raw)profile=sanitise(JSON.parse(raw));
 else if(!pathway){const legacy=JSON.parse(localStorage.getItem('mathstudio.aurora.parabola.v1')||'null');if(legacy?.done)profile=sanitise({last:1,mode:legacy.mode,lessons:{1:legacy}})}
}catch{local=false}
function day(d=new Date()){return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)}
function markActive(){profile.days[day()]=true}
function streak(){let t=day(),n=0;if(!profile.days[t])t--;while(profile.days[t--])n++;return n}
function solvedCount(n){return Object.keys(profile.lessons[n]?.done||{}).length}
function earned(n){let d=profile.lessons[n];return Object.keys(d?.done||{}).filter(k=>!d.assisted?.[k]).length}
function experience(){return Object.keys(releases).reduce((s,n)=>s+10*earned(n)+10*levelCount(n),0)+5*Object.keys(profile.daily).filter(k=>!profile.dailyHelp[k]).length}
function save(){
 if(active){data.i=i;data.j=j;profile.lessons[active]=data}
 try{if(local)localStorage.setItem(storageKey,JSON.stringify(profile))}catch{local=false}
 $('saved').textContent=local?'Saved on this browser':'Session only · storage unavailable';
 $('xp').textContent='✦ '+experience()+' XP'
}
function loadLesson(n){
 if(models.has(n))return Promise.resolve();
 return new Promise((resolve,reject)=>{let script=document.createElement('script');script.src='lessons/'+releases[n].file+'.js';script.onload=()=>models.has(n)?resolve():reject();script.onerror=reject;document.head.appendChild(script)})
}
function launch(n){
 if(typeof navigator!=='undefined'&&'serviceWorker' in navigator&&location.protocol==='https:'){
 navigator.serviceWorker.ready.then(reg=>reg.active?.postMessage({lesson:releases[n].file})).catch(()=>{});
 }
 $('plot').style.touchAction='pan-y';$('plot').style.cursor='crosshair';$('plot').onpointerup=$('plot').onpointercancel=$('plot').onlostpointercapture=null;
 $('plot').setAttribute('aria-label',n===21?'Unit circle. Arrow keys move by one degree.':n===1?'Probe the curve with arrow keys.':'Mathematical simulation. Use the sliders below.');
 $('plot').tabIndex=[1,21].includes(n)?0:-1;$('legend').dataset.key='';model=models.get(n).extended?models.get(n):pathway?journey(n,models.get(n)):models.get(n);active=profile.last=n;chapters=model.chapters;tasks=model.tasks;total=tasks.flat().length;
 data=profile.lessons[n]??{done:{},attempts:{},i:0,j:0};
 data.review??={};data.assisted??={};
 for(const field of ['done','attempts','review','assisted'])for(const code of Object.keys(data[field])){let [r,c]=code.split('-');if(!tasks[r]?.[c])delete data[field][code]}
 const pending=data.draft;
 let a=data.i,b=data.j;
 if(!tasks[a]?.[b])a=b=0;
 if(data.done[id(a,b)]&&!pending){let unsolved=tasks.flatMap((row,x)=>row.map((_,y)=>[x,y])).find(([x,y])=>!data.done[id(x,y)]);[a,b]=unsolved||[0,0]}
 $('heading').textContent=details(n)[0];$('which').textContent='Investigation '+pad(n)+' / '+worlds[Math.floor((n-1)/10)][0];
 $('dashboard').hidden=true;$('runner').hidden=false;$('backhome').hidden=false;
 start(a,b,false,true);restoreDraft(pending);if(!model.extended&&q.choices==="order")filmDraw(filmPosition);save();window.scrollTo(0,0);
}
let i=0,j=0,q,v,answer,order,solved,raf=0;
function theme(){document.documentElement.dataset.mode=profile.mode;$('theme').innerHTML=profile.mode==='light'?'<svg width="20" height="20" viewBox="0 0 24 24"><path d="M20.5 14A9 9 0 0110 3 9 9 0 1020.5 14Z" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>':'☀';save()}
$('theme').onclick=()=>{profile.mode=profile.mode==='light'?'dark':'light';theme()};
const id=(a=i,b=j)=>a+'-'+b,count=a=>tasks[a].filter((_,b)=>data.done[id(a,b)]).length,points=()=>Object.keys(data.done).length;
function refreshProgress(){
 let n=points();$('xp').textContent='✦ '+experience()+' XP';$('progress').textContent=n+' of '+total+' solved';$('percent').textContent=Math.floor(n/total*100)+'%';$('bar').style.width=n/total*100+'%';
 $('chapters').innerHTML=chapters.map((x,a)=>'<button '+(i===a?'class="current" aria-current="step"':'')+' onclick="jump('+a+')" title="'+x[1]+'"><span class="bubble '+(count(a)===tasks[a].length?'complete':'')+'">'+(count(a)===tasks[a].length?'✓':a+1)+'</span>'+x[0]+'</button>').join('');
 let el=$('chapters').children[i];if(el)$('chapters').scrollLeft=Math.max(0,el.offsetLeft-$('chapters').offsetLeft-65);
 $('steps').innerHTML=tasks[i].map((x,b)=>'<button title="'+x.title+'" aria-label="Step '+(b+1)+', '+x.title+(data.done[id(i,b)]?', solved':'')+'" class="'+(data.done[id(i,b)]?'done ':'')+(b===j?'active':'')+'" onclick="start('+i+','+b+')">'+(data.done[id(i,b)]&&b!==j?'✓':b+1)+'</button>').join('');save()
}
function jump(a){
 closeDialog();const b=tasks[a].findIndex((_,b)=>!data.done[id(a,b)]);
 if(b>=0)return start(a,b);
 const deep=model.deeper?.[a];
 dialog(chapters[a][1],'<p>Chapter complete. Choose any step to practise again.</p>'+tasks[a].map((t,b)=>'<button class="menu" onclick="closeDialog();start('+a+','+b+')"><span>'+ (b+1)+'. '+t.title+'<small>'+t.ask+'</small></span></button>').join('')+(deep?'<h3>Explore deeper</h3><p>'+deep[1]+'</p><details><summary>See the argument</summary><p>'+deep[2]+'</p></details>':''))
}
function shuffleProof(parts){
 let a=parts.map((_,k)=>k);
 for(let k=a.length-1;k>0;k--){let j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}
 if(a.every((x,k)=>x===k))a.reverse();
 return a
}
function controls(){
 $('controls').innerHTML=(model.controlList?.(i,j)||chapters[i][4]).map(([label,min,max,step],n)=>'<label><span>'+label+'</span><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v[n]+'" oninput="change('+n+',+this.value)"><output></output></label>').join('');
 draw()
}
function draw(phase=null,values=v){
 $('controls').querySelectorAll('output').forEach((el,n)=>el.textContent=fmt(values[n]));
 $('controls').querySelectorAll('input').forEach((el,n)=>el.value=values[n]);model.renderScene(i,j,values,phase)
}
function change(n,x){cancel();v[n]=x;draw();if(!solved){remember();$('feedback').innerHTML='';if(q.choices==='lab')$('go').disabled=false}}
function cancel(){cancelAnimationFrame(raf);raf=0;$('play').textContent='▶ '+chapters[i][3]}
function reset(){cancel();v=q.v.slice();$('legend').dataset.key='';draw();remember();if(!solved)$('feedback').innerHTML=''}
$('reset').onclick=reset;
$('play').onclick=()=>{
 if(raf){cancel();draw();remember();return}
 if(!solved)$('feedback').innerHTML='';const animation=model.playModel(i,v),time=performance.now();let lastFrame=-1000;$('play').textContent='■ Stop';
 function tick(now){let t=Math.min(1,Math.max(0,(now-time)/animation.duration));if(t===1||now-lastFrame>=1000/60-1){animation.frame(t);lastFrame=now}if(t<1)raf=requestAnimationFrame(tick);else{cancel();animation.finish();remember()}}
 raf=requestAnimationFrame(tick)
};
function start(a,b,move=true,loading=false){
 if(fieldTimer){clearInterval(fieldTimer);fieldTimer=0}
 clearTimeout(saveTimer);if(!loading)delete data.draft;needsPractice=false;
 cancelAnimationFrame(raf);raf=0;i=a;j=b;q=tasks[i][j];v=q.v.slice();answer=null;solved=false;order=q.choices==='order'?shuffleProof(q.key):[];cancel();
 $('labname').textContent=chapters[i][2];$('legend').dataset.key='';controls();
 $('lesson').innerHTML='<div class="row"><span class="eyebrow">'+['Explore','Investigate','Reason','Extend','Challenge'][j]+'</span><div id="steps" class="steps push"></div></div><div class="reveal"><h2 tabindex="-1" id="taskTitle">'+q.title+'</h2><p class="intro">'+q.story+'</p><p class="prompt">'+q.ask+'</p><div class="answers" id="answers"></div><div id="feedback" aria-live="polite"></div><button class="primary" id="go" onclick="check()">'+(q.choices==='lab'?'Check my model':'Check answer')+' →</button><div class="tools" id="tools"><button class="plain" onclick="hint()">◇ Show hint</button><button class="plain" onclick="explain()">View solution · '+(data.done[id()]?'Review':'0 XP')+'</button></div><div class="bottom row"><button class="plain" '+(i+j===0?'disabled':'')+' onclick="previous()">← Previous</button><span class="muted" id="completed">'+(data.done[id()]?'Solved · Replay':'Step '+(j+1)+' of '+tasks[i].length+(data.assisted[id()]?' · Assisted · 0 XP':' · 10 XP'))+'</span><button class="plain" id="skip" onclick="next()">Skip →</button></div></div>';
 answers();refreshProgress();if(model.extended)extendedStart();else if(pathway)journeyStart();else filmStart();if(move){window.scrollTo(0,0);$('taskTitle').focus?.({preventScroll:true})}
}
function answers(){
 if(Array.isArray(q.choices))$('answers').innerHTML=q.choices.map((x,n)=>'<button class="opt '+(answer===n?(solved?'correct':'chosen'):'')+'" aria-pressed="'+(answer===n)+'" onclick="selectOption('+n+')"><b>'+String.fromCharCode(65+n)+'</b>'+x+'</button>').join('');
 if(q.choices==='num')$('answers').innerHTML='<input class="number" type="text" inputmode="text" autocomplete="off" id="number" aria-label="Numerical answer" maxlength="64" oninput="remember()" placeholder="Number or fraction, e.g. −1/2" onkeydown="if(event.key===\'Enter\')check()">';
 if(q.choices==='order')$('answers').innerHTML=order.map((n,b)=>'<div class="order"><span>'+q.key[n]+'</span><button aria-label="Move step '+(b+1)+' up" '+(!b||solved?'disabled':'')+' onclick="swap('+b+',-1)">↑</button><button aria-label="Move step '+(b+1)+' down" '+(b===order.length-1||solved?'disabled':'')+' onclick="swap('+b+',1)">↓</button></div>').join('')
}
function selectOption(n){if(!solved){answer=n;answers();remember();$('feedback').innerHTML='';$('answers').children[n].focus()}}
function swap(n,d){if(!solved){[order[n],order[n+d]]=[order[n+d],order[n]];answers();if(q.type==='proof')fieldPlot(q.x);if(!model.extended&&!$('cinema').hidden)filmDraw(filmPosition);remember();$('answers').children[n+d]?.querySelector?.('button:not(:disabled)')?.focus();$('feedback').innerHTML=''}}
function message(type,title,content){$('feedback').innerHTML='<div class="box reveal '+type+'"><b>'+title+'</b>'+content+'</div>';if($('feedback').getBoundingClientRect().bottom>innerHeight-65)$('feedback').scrollIntoView({block:'center'})}
function hint(){message('','A hint',q.hint)}
function explain(){
 const code=id(),review=!!data.done[code];
 if(!review){data.assisted[code]=true;needsPractice=true;data.review[code]=true;draft();save();$('completed').textContent='Assisted · 0 XP'}
 message('','Worked solution',workedAnswer()+'<p class="reason">'+(review?'Previous credit is unchanged.':'This question now counts towards completion only. Replays earn 0 XP.')+'</p>')
}
function validate(q,v,ans,ord){if(q.board)return snap.ok;if(q.choices==='lab')return q.key(v);if(q.choices==='order')return ord.length===q.key.length&&ord.every((x,n)=>x===n);return ans===q.key}
function check(){
 if(!solved&&q.choices==='lab'&&!$('cinema').hidden){modelToggle();return}
 if(solved){if(points()===total)openMap();else next();return}
 cancel();draw();
 if(q.choices==='num'){
 let raw=$('number').value.trim();
 if(q.percent||q.ask.toLowerCase().includes('as a percentage')||q.story.includes('upper-tail percentage'))raw=raw.replace(/%$/,'');
 const pair=rationalInput(raw);
 if(!pair)return message('warn','Check the number','Enter a number or a fraction with a non-zero denominator. For example, −0.5 and −1/2 are equivalent.');
 answer=sameValue(pair,rationalInput(q.key))?q.key:NaN;
 
 }
 if(Array.isArray(q.choices)&&answer===null)return message('warn','Make a prediction','Choose one of the statements first.');
 let code=id();
 if(!validate(q,v,answer,order)){
 needsPractice=true;data.review[code]=true;draft();data.attempts[code]=(data.attempts[code]||0)+1;save();
 let reason=q.hint;if(q.board&&snap.hint)reason=snap.hint;
 const given=q.choices==='num'?Number($('number').value.replace('−','-')):answer;
 reason=model.feedbackFor?.(code,given,v,i,j,reason)??reason;
 if(q.choices==='lab'&&q.goal){const n=q.goal.findIndex((x,k)=>x!==v[k]);if(n>=0)reason=chapters[i][4][n][0]+' needs to '+(q.goal[n]>v[n]?'increase':'decrease')+'. '+reason}
 if(q.choices==='order'){let p=order.findIndex((x,n)=>x!==n);reason='Review step '+(p+1)+'. '+(p>0?'The earlier steps are in place. ':'')+reason}
 return message('warn','Try again',reason)
 }
 clearTimeout(saveTimer);delete data.draft;if(!needsPractice&&(!data.assisted[code]||data.done[code]))delete data.review[code];$('skip').hidden=true;solved=true;let fresh=!data.done[code];data.done[code]=true;let credit=fresh&&!data.assisted[code];if(credit)markActive();refreshProgress();save();
 if(Array.isArray(q.choices)||q.choices==='order')answers();if(q.choices==='num')$('number').disabled=true;if(q.board)paintWork();if(q.mission)paintEstimate();
 $('completed').textContent='Solved · '+(data.assisted[code]?'Assisted · 0 XP':fresh?'10 XP earned':'Previously credited');$('tools').innerHTML='<button class="plain" onclick="start(i,j)">↻ Try this step again</button>';
 $('go').textContent=points()===total?'See results →':j<tasks[i].length-1?'Continue →':i===7?'Review progress →':'Next level →';
 $('go').onclick=()=>points()===total?openMap():next();
 const deeper=model.deeper;let [name,ask,solution]=deeper?.[i]||[];
 message('good',data.assisted[code]?'Correct · Assisted · 0 XP':fresh?'Correct · +10 XP':'Correct · Already earned',q.why+(model.extended&&j===4&&i<7?'<p class="reason">Next · '+chapters[i+1][0]+'<br>'+tasks[i+1][0].story+'</p>':'')+(pathway&&!model.extended&&j===4&&i<7?handoff19():'')+(needsPractice?'<p class="reason">Added to your review list in Map. Try it again later without the solution.</p>':'')+(j===tasks[i].length-1&&name?'<details class="reason"><summary>Explore deeper · '+name+'</summary><p>'+ask+'</p><details class="reason"><summary>See the argument</summary><p>'+solution+'</p></details></details>':''))
}
function next(){if(j<tasks[i].length-1)start(i,j+1);else if(i<tasks.length-1)start(i+1,0);else openMap()}
function previous(){if(j)start(i,j-1);else if(i)start(i-1,tasks[i-1].length-1)}
function closeDialog(){if($('modal').open)$('modal').close()}
function dialog(title,html){$('mt').textContent=title;$('body').innerHTML=html;if(!$('modal').open)$('modal').showModal();$('modal').scrollTop=0}
function openMap(){
 filmStop();
 if(sceneMode)return dialog('Level map',decks.get(active).map((c,n)=>'<button class="menu" onclick="stage('+n+',true)"><span>'+c.title+'<small>'+verbs[c.kind]+'</small></span><b>'+(data.stars?.[n]?'✓':n+1)+'</b></button>').join(''));
 if(model.extended)return extendedMap();if(pathway)return journeyMap();let n=points();dialog(n===total?'Investigation complete':'Lesson map','<p class="tip">'+n+' of '+total+' solved · '+earned(active)*10+' XP earned. '+(n===total?'All chapters complete.':'Choose a chapter to open its first unfinished step.')+'</p>'+chapters.map((ch,a)=>'<button class="menu" onclick="jump('+a+')"><span>'+(a+1)+'. '+ch[1]+'<small>'+ch[2]+'</small></span><span class="pill">'+count(a)+' / '+tasks[a].length+'</span></button>').join('')+'<button class="plain" onclick="stage('+i+',true)">Optional bonus · '+verbs[decks.get(active)[i].kind]+'</button>'+reviewMenu()+(model.extra||''))
}
$('map').onclick=openMap;
function lessonHelp(){if(model.extended)return dialog('How to investigate','<p>'+model.story+'</p><p>Each stage has five tasks. Change n to test cases. For a matching task choose a left tile and then its partner. For a selection task mark all valid cases. Use the arrows to reorder lines.</p><p>Enter exact fractions when needed. Hints are free. Viewing the worked solution first makes this question worth 0 XP, including on replay.</p>');if(pathway)return journeyHelp();dialog('How to investigate','<p class="tip">'+chapters.length+' chapters · '+total+' steps · Post-IGCSE / MYP 5</p><p>Change the sliders, run a simulation and test your reasoning. Use the arrow keys for precise slider changes. Reset restores the starting model for the current question.</p><div class="box">Play, pause or scrub the question animation. Open model returns to the original experiment. An independent solution earns 10 XP, up to '+total*10+'. Hints and retries are unlimited. Open Map to revisit a chapter, finish a skipped step or review mistakes. Numerical answers accept fractions and decimals.</div><p class="tip">Solved steps and your last position are stored in this browser when available. Your last unfinished step, slider settings and draft answer are saved when storage is available. No account or internet connection is required.</p><details><summary>Mathematical conventions</summary>Intersection coordinates may be rounded to three decimals. '+(model.notes||'')+'</details>');}
