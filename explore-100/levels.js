'use strict';
const decks=new Map(),verbs={M:'Connect pairs',O:'Build a chain',C:'Test the claims',B:'Balance the scale',I:'Mark the number line',T:'Inspect the data',P:'Plot the points',V:'Walk the vectors',R:'Turn the arrow',F:'Program the machine',W:'Tune a wave',D:'Stretch the chord',H:'Split the strip',G:'Fit a graph',X:'Build from roots',Y:'Shade the grid',Z:'Trace a route',E:'Find the graph',J:'Launch a ball',A:'Tile a rectangle'};
function deck(n,source,titles){
 let cases=source.trim().split('\n').map((row,i)=>{
 let [prompt,params,reason]=row.split('|'),kind=prompt[0];if(!verbs[kind]||!params||!reason)throw Error('Level '+n+'/'+i);
 return {title:titles[i],kind,prompt:prompt.slice(2),d:params.split(';'),reason}
 });
 if(titles.length!==8||cases.length!==8||new Set(cases.map(x=>x.kind)).size!==8)throw Error('Diversity '+n)
 decks.set(n,cases)
}
let levelIndex=0,sceneMode=false,levelWon=false,trail=[],snap;
const levelCount=n=>Object.values(profile.lessons[n]?.stars||{}).filter(Boolean).length;
function mix(list,seed){
 let b=list.map((_,k)=>k);
 for(let i=b.length-1;i>0;i--){seed=(seed*1664525+1013904223)>>>0;let j=seed%(i+1);[b[i],b[j]]=[b[j],b[i]]}
 if(b.length>2&&b.every((x,i)=>x===i))b.push(b.shift());return b
}
function levelModel(c,actions,seed){
 const {kind:k,d}=c,nums=d.map(Number),[a,b,h]=nums,arr=s=>s.split(',').map(Number),num=x=>fmt(+x.toFixed(4)),D=Math.PI/180,sort=z=>z.slice().sort((a,b)=>a-b).join(),swap=(q,n)=>q.includes(n)?q.filter(x=>x!==n):q.concat(n),order=mix(d,seed);
 let s=[],p=0,r=0,art='',buttons='',status='',tip='',ok=false,hint='',expected=[],mode='svg',err='';
 const cell=(id,name,on=false,extra='')=>'<button class="chip '+(on?'lit':'')+'" data-key="'+id+'" aria-pressed="'+on+'" onclick="moveStage('+id+')" '+extra+'>'+name+'</button>',
 text=(x,y,t,col='ink',size=16)=>'<text x="'+x+'" y="'+y+'" fill="var(--'+col+')" text-anchor="middle" font-size="'+size+'" font-weight="600">'+t+'</text>',
 line=(x,y,u,v,col='axis',w=2,dash='')=>'<path d="M'+x+' '+y+'L'+u+' '+v+'" fill="none" stroke="var(--'+col+')" stroke-width="'+w+'" stroke-dasharray="'+dash+'"/>',
 dot=(x,y,col='p',radius=6)=>'<circle cx="'+x+'" cy="'+y+'" r="'+radius+'" fill="var(--'+col+')" stroke="var(--paper)" stroke-width="2"/>',
 rect=(x,y,w,l,col='soft')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+l+'" rx="5" fill="var(--'+col+')"/>',
 path=(f,col='p')=>{let q='';for(let j=0;j<=160;j++){let [x,y]=f(j/160);q+=(j?'L':'M')+x.toFixed(2)+' '+y.toFixed(2)}return '<path class="inkline" d="'+q+'" fill="none" stroke="var(--'+col+')" stroke-width="3.3"/>'},
 pick=(z,idx)=>mix(z,seed).map(n=>cell(n,z[n],idx.includes(n))).join(''),
 adjust=(l,x,id=0)=>'<div class="adjust">'+cell(id,'−',false,'aria-label="Decrease '+l+'"')+'<strong>'+l+' '+num(x)+'</strong>'+cell(id+1,'+',false,'aria-label="Increase '+l+'"')+'</div>',
 shift=(u,l,m,id=0,step=1)=>actions.reduce((v,z)=>Math.max(l,Math.min(m,v+(z===id?-step:z===id+1?step:k==="Y"&&z===2?5:k==="Y"&&z===3?-5:0))),u),
 pairs=d.map(x=>x.split(':')),range=n=>Array.from({length:n},(_,j)=>j);
 if(k==='M'){
 let left=-1,matched={};
 for(let z of actions){if(z<10)left=z;else if(left>=0){for(let t in matched)if(matched[t]===z-10)delete matched[t];matched[left]=z-10;left=-1}}
 let right=mix(d,seed+77);if(right.every((v,i)=>order[i]===v))right.push(right.shift());mode='html';
 art='<div class="links">'+order.map((j,t)=>'<div>'+cell(j,pairs[j][0],left===j||j in matched)+'</div><div>'+cell(10+right[t],pairs[right[t]][1],Object.values(matched).includes(right[t]))+'</div>').join('')+'<svg viewBox="0 0 100 '+d.length*50+'" preserveAspectRatio="none">'+Object.entries(matched).map(([j,y])=>line(0,25+50*order.indexOf(+j),100,25+50*right.indexOf(y),'p',3)).join('')+'</svg></div>';
 ok=d.every((_,j)=>matched[j]===j);status=left<0?'Choose a left tile, then its partner.':'Link '+pairs[left][0]+' to the right.';tip='Select a pair again to reconnect it.';hint=Object.keys(matched).length===d.length?Object.keys(matched).filter(t=>matched[t]===Number(t)).length+' links are right. Recheck the others.':'Complete all '+d.length+' links.';expected=pairs.map(t=>t.join(' ↔ ')).join(' · ')
 }else if(k==='C'||k==='O'){
 mode='html';let z=k==='O'?d:d.map(t=>t.replace(/^\*/,''));
 for(let u of actions)s=swap(s,u);
 if(k==='O'){
 art='<div class="stepshelf">'+d.map((_,j)=>'<div class="'+(s.length>j?'placed':'')+'"><b>'+(j+1)+'</b> '+(z[s[j]]||'…')+'</div>').join('')+'</div>';buttons=pick(z,s);ok=s.join()===range(d.length).join();tip='Tap tiles in order. Tap a chosen tile to remove it.';hint='Start by checking position '+(range(d.length).find(n=>s[n]!==n)+1)+'.';expected=z.join(' → ')
 }else{
 let good=range(d.length).filter(j=>d[j].startsWith('*'));art='<div class="claimset">'+pick(z,s)+'</div>';ok=sort(good)===sort(s);tip='Select every valid card. Tap again to clear.';hint='Exactly '+good.length+' cards belong.';expected=good.map(j=>z[j]).join(' · ')
 }status=s.length+' selected'
 }else if(k==='I'||k==='T'){
 let values=arr(d[0]),goal=arr(d[1]),m=values.length;
 for(let z of actions)s=swap(s,z);
 let bottom=Math.min(0,...values),top=Math.max(0,...values),Y=v=>240-196*(v-bottom)/(top-bottom||1),X=j=>45+430*(k==='I'?(values[j]-values[0])/(values[m-1]-values[0]):j/(m-1));
 art+=line(27,k==='I'?149:Y(0),494,k==='I'?149:Y(0));
 for(let j=0;j<m;j++){let x=X(j),on=s.includes(j),co=on?'t':'p',v=values[j];
 if(k==='I'){art+=line(x,133,x,165)+text(x,198+((X(j)-X(j-1)<44||X(j+1)-X(j)<44)&&j%2?24:0),v)+dot(x,149,on?'t':'axis',on?11:5);if(on)art+=text(x,105,'✓','t',24)}
 else art+=rect(x-16,Math.min(Y(v),Y(0)),32,Math.max(2,Math.abs(Y(v)-Y(0))),on?'t':'axis')+text(x,Y(v)+(v<0?20:-10),v,co,14)+text(x,290,(h||0)+j,on?'t':'ink');
 buttons+=cell(j,k==='I'?v:'n = '+((h||0)+j),on)
 }
 tip=k==='I'?'Mark all listed values that satisfy the condition.':'Toggle bars by their index below.';ok=sort(s)===sort(goal);status=s.length+' marked';expected=goal.map(j=>k==='I'?values[j]:'n = '+(j+(h||0))).join(', ');hint='There are '+goal.length+' marks to find.'
 }else if(k==='P'||k==='V'||k==='G'||k==='X'||k==='J'){
 let scaleY=1;
 if(k==='X'&&actions.length){
  let roots=actions.slice(0,d.length),l=Math.min(...roots),r=Math.max(...roots);
  for(let j=0;j<=100;j++){
   let x=l+(r-l)*j/100;
   scaleY=Math.max(scaleY,Math.ceil(Math.abs(roots.reduce((t,v)=>t*(x-v),1))/3.5))
  }
 }
 let X=x=>260+x*30,Y=y=>155-y*30;
 for(let j=-4;j<=4;j++){art+=line(X(j),35,X(j),275,j?'grid':'axis')+line(140,Y(j),380,Y(j),j?'grid':'axis')+text(X(j),297,j,'mut',13);if(j)art+=text(120,Y(j)+4,j*scaleY,'mut',13)}
 let curve=f=>{
 let q='',last;
 for(let i=0;i<=320;i++){
 let x=i/40-4,y=f(x)/scaleY;
 if(i){
 let near=Math.max(-4,Math.min(4,last)),far=Math.max(-4,Math.min(4,y));
 if(near!==far||Math.abs(y)<=4||Math.abs(last)<=4){
 let cx=v=>y===last?x-.025:x-.025+.025*(v-last)/(y-last);
 if(i===1||Math.abs(last)>4)q+='M'+X(cx(near)).toFixed(2)+' '+Y(near).toFixed(2);
 q+='L'+X(y===far?x:cx(far)).toFixed(2)+' '+Y(far).toFixed(2)
 }}
 last=y
 }
 return '<path class="inkline" d="'+q+'" fill="none" stroke="var(--p)" stroke-width="3.3"/>'
 };
 if(k==='P'){
 let goal=d.map(x=>{let [i,j]=arr(x);return (4-j)*9+4+i});
 for(let u of actions)s=swap(s,u);
 for(let j=0;j<81;j++){let x=X(j%9-4),y=Y(4-Math.floor(j/9));art+=dot(x,y,s.includes(j)?'t':'axis',s.includes(j)?7:2)}
 mode='grid';ok=sort(goal)===sort(s);tip='Tap grid intersections or use the arrow keys and Space.';status=s.length?s.map(j=>'('+(j%9-4)+', '+(4-Math.floor(j/9))+')').join(' · '):'Mark '+goal.length+' point'+(goal.length>1?'s':'');expected=d.map(x=>'('+x+')').join(' · ');hint='Read horizontal position first, then vertical position.'
 }else if(k==='V'){
 for(let u of actions)s=swap(s,u);
 let [tx,ty]=arr(d[0]);if(s.length&&s.reduce((acc,j)=>acc+arr(d[j+1])[0],0)===tx&&s.reduce((acc,j)=>acc+arr(d[j+1])[1],0)===ty)art+=dot(X(tx),Y(ty),'t',10);
 for(let z of s){let [u,v]=arr(d[z+1]);art+=line(X(p),Y(r),X(p+u),Y(r+v),'t',4)+dot(X(p+u),Y(r+v),'p');p+=u;r+=v}
 buttons=pick(d.slice(1).map(x=>'('+x+')'),s);ok=p===tx&&r===ty&&(!c.prompt.startsWith('Walk the two')||s.join()==='0,1');tip='Chain vectors from the origin. Tap again to remove one.';status='Now ('+p+', '+r+') · '+s.length+' moves';hint=tx===p&&ty===r?'Reverse the order to bounce off the floor.':'Find the missing displacement ('+(tx-p)+', '+(ty-r)+').';expected=hint
 }else if(k==='X'){
 let goal=nums;
 for(let u of actions){if(s.length<goal.length)s.push(u)}
 let f=x=>s.reduce((t,v)=>t*(x-v),1);
 if(s.length)art+=curve(f)+[...new Set(s)].map(x=>dot(X(x),Y(0),'t',5)).join('');
 for(let x=-4;x<=4;x++)buttons+=cell(x,x,s.includes(x));
 status=s.length?s.map(v=>'(x'+sign(-v)+')').join(' × '):'Choose '+goal.length+' roots';ok=sort(goal)===sort(s);tip='Each root adds a factor. Repeat a root to increase its multiplicity.';expected=goal.join(', ');hint='Use Undo to replace the last factor.'
 }else if(k==='G'){
 p=shift(a===0?1:0,-4,4);r=shift(0,-4,4,2);let quad=d[2]==='q';
 art+=curve(x=>quad?(x-p)**2+r:p*x+r);
 buttons=adjust(quad?'h':'m',p)+adjust(quad?'k':'b',r,2);ok=p===a&&r===b;status=quad?'y = (x'+sign(-p)+')²'+sign(r):'y = '+p+'x'+sign(r);expected=(quad?'h, k':'m, b')+' = '+a+', '+b;tip=quad?'Move the vertex using h and k.':'Change slope m and intercept b.';hint=p===a?'First control correct. Check the height.':'Reconsider the first control.'
 }else{
 p=shift(0,0,3);let f=x=>1+p*x-x*x/2,stop=Math.min(2,p+Math.sqrt(p*p+2)),ex=X(stop),ey=Y(f(stop));
 art+=path(t=>[X(t*stop),Y(f(t*stop))])+line(X(2)-14,Y(b),X(2)+14,Y(b),'red',5)+'<circle cx="'+ex+'" cy="'+ey+'" r="7" fill="var(--sun)">'+(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches?'':'<animateMotion dur="1.2s" fill="freeze" path="M'+(260-ex)+' '+(125-ey)+' Q'+(-15*stop)+' '+(125-15*p*stop-ey)+' 0 0"/>')+'</circle>';buttons=adjust('Launch slope',p);status='y = 1 + '+p+'x − x²/2';ok=f(2)===b;tip='Change the launch slope. Watch the ball cross x = 2.';hint='At x = 2 the height is twice the slope minus one.';expected=String(a)
 }
 }else if(k==='B'||k==='F'){
 let start=k==='F'?a:0,target=k==='F'?b:a,z=d.slice(k==='F'?2:1),v=start;
 for(let u of actions)s=swap(s,u);
 if(k==='B'){
 v=s.reduce((t,n)=>t+Number(z[n]),0);
 let e=50*Math.tanh((target-v)/(Math.abs(a)||1));art+=line(260,155,260,262,'axis',8)+line(184,262,336,262,'axis',8)+line(80,155-e,440,155+e,'p',5)+dot(260,155,'t',9);
 for(let [x,y,label] of [[102,155-e,num(v)],[418,155+e,num(target)]])art+=rect(x-52,y-60,104,55,'mint')+text(x,y-25,label,'t',23);
 tip='Add or remove weights until the beam is level.';hint='The difference still needed is '+num(target-v)+'.';expected='Total '+target
 }else{
 let apply=(v,o)=>o==='²'?v*v:o==='1/x'?1/v:o==='√'?Math.sqrt(v):o==='−x'?-v:o[0]==='×'?v*Number(o.slice(1)):o[0]==='÷'?v/Number(o.slice(1)):v+Number(o);
 let values=[v];for(let j of s){v=apply(v,z[j]);values.push(v)}
 mode='html';art='<div class="machines">'+values.map((x,j)=>(j?'<small>'+z[s[j-1]]+' →</small>':'')+'<b>'+(Number.isFinite(x)?num(x):'Undefined')+'</b>').join('')+'</div>';
 tip='Apply each operation once, in the order you choose.';hint='Work backwards from '+target+' using inverse operations.';expected=z.join(' → ')
 }
 buttons=pick(z,s);status='Target '+num(target)+' · '+s.length+' used';ok=s.length>0&&Math.abs(v-target)<1e-7&&(k==='B'||s.length===z.length)
 }else if(k==='R'||k==='D'){
 let radius=113,x=260,y=156,angle=(b||0);
 if(k==='R'){
 for(let u of actions)angle=(angle+(u===1?h:-h)+360)%360;
 let x1=x+radius*Math.cos(angle*D),y1=y-radius*Math.sin(angle*D);
 art+=line(110,y,410,y)+line(x,25,x,287)+line(x1,y,x1,y1,'t',3)+line(x,y,x1,y1,'p',4)+dot(x1,y1);
 status=angle+'° · ('+num(Math.cos(angle*D))+', '+num(Math.sin(angle*D))+')';buttons=cell(0,'↻ −'+h+'°')+cell(1,'↺ +'+h+'°');tip='Turn the unit arrow from '+b+'°. Positive angles turn anticlockwise.';hint='A full turn is 360°. Check the signs of both coordinates.';ok=angle===a;expected=a+'°'
 }else{
 angle=shift(0,0,180,0,15);let w=radius*Math.sin(angle*D/2),t=y-radius*Math.cos(angle*D/2);
 art+=line(x,y,x+w,t)+line(x,y,x-w,t)+line(x,y,x,t,'axis',2,'5 4')+line(x+w,t,x-w,t,'t',4)+dot(x,y);
 buttons=adjust('Angle °',angle);status='Radius '+a+' · chord ≈ '+num(2*a*w/radius)+' · distance ≈ '+num(a*(y-t)/radius);tip='Open the chord in steps of 15°.';hint='Bisect the central angle and use a right triangle.';ok=angle===b;expected=b+'°'
 }
 art='<circle cx="260" cy="156" r="113" fill="none" stroke="var(--axis)" stroke-width="2"/>'+art
 }else if(k==='W'){
 p=shift(1,1,5);r=shift(0,0,h-1,2);
 art+=line(26,155,494,155);for(let j=0;j<=h;j++)art+=line(32+456*j/h,36,32+456*j/h,275,'grid')+text(32+456*j/h,295,j,'mut',13);
 art+=path(t=>[32+456*t,155-22*p*Math.sin(2*Math.PI*(t-r/h))]);
 buttons=adjust('Amplitude',p)+adjust('Delay',r,2);status='y = '+p+' sin(2π(t − '+r+')/'+h+')';tip='One period is shown. Delay shifts the wave right.';hint='The rising midline crossing gives the delay.';ok=p===a&&r===b;expected='Amplitude '+a+', delay '+b
 }else if(k==='H'){
 p=shift(0,0,a);let u=420*p/a;
 art+=rect(50,120,420,64,'t')+rect(50,120,u,64,'p')+line(50+u,94,50+u,204,'ink',3)+text(260,69,'Total '+a)+text(260,239,p+'   +   '+(a-p),'ink',24);
 buttons=adjust('Left',p);status='Product '+p*(a-p)+' · difference '+(2*p-a);tip='Move one unit between the two parts.';hint='The two lengths must still add to '+a+'.';ok=p===b;expected='Left '+b+', right '+(a-b)
 }else if(k==='Y'){
 let cols=a===100?10:Math.ceil(Math.sqrt(a)),z=Math.min(36,245/Math.ceil(a/cols));
 p=shift(0,0,a);for(let j=0;j<a;j++)art+=rect(260+(j%cols-cols/2)*z,32+Math.floor(j/cols)*z,z-3,z-3,j<p?'t':'line');
 buttons=adjust('Shaded',p)+cell(2,'+ 5')+cell(3,'− 5');status=p+' of '+a+' · '+num(p/a*100)+'%';ok=p===b;tip='Build the requested fraction of the whole.';hint='One tile represents 1/'+a+'.';expected=b+' shaded'
 }else if(k==='A'){
 p=shift(1,1,12);r=shift(1,1,12,2);let u=Math.min(32,244/Math.max(p,r));
 for(let x=0;x<p;x++)for(let y=0;y<r;y++)art+=rect(260+(x-p/2)*u,155+(y-r/2)*u,u-2,u-2,(x+y)%2?'p':'t');
 buttons=adjust('Width',p)+adjust('Height',r,2);status='Area '+p*r+' · perimeter '+2*(p+r);tip='Build with unit squares.';hint='Try a factor pair of the area.';ok=p===a&&r===b;expected=a+' × '+b
 }else if(k==='Z'){
 let u=Math.min(64,385/a,238/b),X=x=>260+u*(x-a/2),Y=y=>155-u*(y-b/2),visited=[];
 for(let j=0;j<=a;j++)art+=line(X(j),Y(0),X(j),Y(b),'line');
 for(let j=0;j<=b;j++)art+=line(X(0),Y(j),X(a),Y(j),'line');
 for(let t of d.slice(2)){let [x,y]=arr(t);art+=dot(X(x),Y(y),'sun',10)}
 for(let t of actions){let x=Math.min(a,p+(t===0?1:0)),y=Math.min(b,r+(t===1?1:0));art+=line(X(p),Y(r),X(x),Y(y),'p',5);p=x;r=y;visited.push(p+','+r)}
 art+=dot(X(p),Y(r),'t',9);buttons=cell(0,'Right →')+cell(1,'Up ↑');status='('+p+', '+r+') → ('+a+', '+b+')';tip='Pass every gold point. Undo to retrace.';hint='Visit checkpoints in increasing coordinate order.';ok=p===a&&r===b&&d.slice(2).every(t=>visited.includes(t));expected=d.slice(2).concat([a+','+b]).join(' → ')
 }else if(k==='E'){
 let funcs={square:x=>x*x,cube:x=>x**3,abs:Math.abs,neg:x=>-x,line:x=>x,down:x=>-x*x,recip:x=>1/x,log:Math.log,exp:Math.exp,sine:Math.sin,cos:Math.cos,flat:x=>1,zero:x=>0,root:Math.sqrt,bell:x=>Math.exp(-x*x),shift:x=>(x-1)**2,bend:x=>x**3-3*x,step:x=>Math.sign(x),ramp:x=>Math.max(x,0),v:x=>-Math.abs(x)};
 mode='html';p=actions.length?actions.at(-1):-1;
 art='<div class="graphpicks">'+order.map((f,i)=>{let l='',last=false;for(let q=-100;q<=100;q++){let x=q*.04,y=funcs[d[f]](x);if(!Number.isFinite(y)||Math.abs(y)>4){last=false;continue}l+=(last?'L':'M')+(100+24*x)+' '+(100-24*y);last=true}return cell(f,'<svg viewBox="0 0 200 200">'+line(2,100,198,100)+line(100,2,100,198)+'<path d="'+l+'" stroke="var(--p)" fill="none" stroke-width="4"/></svg>'+String.fromCharCode(65+i),p===f)}).join('')+'</div>';tip='Select a graph. Both axes run from −4 to 4.';hint='Check intercepts, symmetry and end behaviour.';ok=p===0;expected=String.fromCharCode(65+order.indexOf(0))
 }else throw Error(k)
 return {art,buttons,status,tip,ok,hint,expected,mode}
}
function stage(n,resume=false){
 filmStop();cancel();closeDialog();sceneMode=true;levelIndex=n;levelWon=!!(resume&&data.studio?.n===n&&data.studio?.won&&data.stars?.[n]);
 data.stars??={};trail=resume&&data.studio?.n===n?data.studio.moves.slice():[];
 if(trail.length){try{let loaded=levelModel(decks.get(active)[n],trail,active*177+n);levelWon=levelWon&&loaded.ok}catch{trail=[];levelWon=false}}
 $('arena').hidden=false;$('practice').hidden=true;
 paintStage();window.scrollTo(0,0)
}
function moveStage(x){
 if(levelWon)return;
 trail.push(x);paintStage(x)
}
function paintStage(focus){
 const c=decks.get(active)[levelIndex],L=levelIndex,w=levelWon,m=levelModel(c,trail,active*177+L);
 snap=m;data.studio={n:L,moves:trail.slice(),won:w};save();
 const progress=levelCount(active);
 $('progress').textContent=progress+' of 8 levels';$('percent').textContent=Math.round(progress*12.5)+'%';$('bar').style.width=progress*12.5+'%';
 const controls='<div class="row"><button onclick="trail.pop();paintStage()" '+(!trail.length||w?'disabled':'')+'>↶ Undo</button><button onclick="stage('+L+')">Reset</button><button class="plain" onclick="stageHint()">Hint</button></div>';
 let grid=m.mode==='grid'?'<div class="plotkeys">'+Array.from({length:81},(_,j)=>'<button data-key="'+j+'" tabindex="'+(j===(focus??40)?0:-1)+'" onkeydown="gridKey(event,'+j+')" aria-label="Plot '+(j%9-4)+', '+(4-Math.floor(j/9))+'" onclick="moveStage('+j+')"></button>').join('')+'</div>':'';
 $('arena').innerHTML='<div class="levels" aria-label="Exploration levels">'+decks.get(active).map((v,i)=>'<button class="'+(i===L?'here':'')+'" '+(i===L?'aria-current="step"':'')+' onclick="stage('+i+',true)">'+(data.stars[i]?'✓ ':i+1+' ')+v.title+'</button>').join('')+'</div><div class="layout"><section class="panel playground"><div class="row"><span class="eyebrow">'+verbs[c.kind]+'</span><span class="push pill">'+levelCount(active)+' / 8 levels</span></div><div class="board kind-'+c.kind+(w?' stagepass':'')+'">'+(m.mode==='html'?m.art:'<svg viewBox="0 0 520 312" role="img" aria-label="'+verbs[c.kind]+'">'+m.art+'</svg>'+grid)+'</div><div class="readout" aria-live="polite">'+m.status+'</div><div class="keypad">'+m.buttons+'</div></section><section class="panel lesson"><div class="eyebrow">Level '+(L+1)+' of 8 · '+(data.stars[L]?'Completed':'Investigate')+'</div><h2>'+c.title+'</h2><p class="prompt">'+c.prompt+'</p><p>'+m.tip+'</p>'+controls+'<div id="stageNote" role="status">'+(w?'<div class="box wonbox"><b>✓ Solved</b><p>'+c.reason+'</p></div>':'')+'</div><button class="primary stagego" onclick="'+(w?'nextStage()':'judgeStage()')+'">'+(w?levelCount(active)===8?'See results':'Next level →':'Check my work')+'</button><button class="practicego" onclick="practiceStage()">Return to questions · '+count(L)+'/5 solved ↗</button><p class="muted">Five questions in this level</p></section></div>';
 if(focus!==undefined&&typeof matchMedia==='function'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const board=$('arena').querySelector('.board'),animate=(sel,from)=>board.querySelectorAll(sel).forEach((el,n)=>{el.style.transformBox='fill-box';el.style.transformOrigin='center';el.animate?.([{opacity:.35,transform:from},{opacity:1,transform:'none'}],{duration:230,delay:Math.min(180,n*18),easing:'ease-out'})});
 switch(c.kind){
 case 'F':animate('.machines b','translateX(-16px)');break;
 case 'M':animate('path','scaleX(.3)');break;
 case 'V':case 'Z':case 'P':animate('circle[r="7"],circle[r="9"],circle[r="6"]','scale(.25)');break;
 case 'Y':case 'A':animate('rect[fill="var(--t)"]','scale(.65)');break;
 case 'T':animate('rect[fill="var(--t)"]','scaleY(.3)');break;
 case 'I':animate('circle[r="11"]','translateY(-18px)');break;
 case 'D':case 'R':animate('path[stroke="var(--p)"],path[stroke="var(--t)"]','scale(.9)');break;
 case 'B':case 'H':animate('rect','translateY(-5px)');break;
 }
 }
 if(focus!==undefined)$('arena').querySelector?.('[data-key="'+focus+'"]')?.focus({preventScroll:true});
 let el=$('arena').querySelector?.('.levels .here');if(el)el.parentNode.scrollLeft=el.offsetLeft-el.parentNode.offsetLeft-12
}
function gridKey(e,n){let d={ArrowLeft:-1,ArrowRight:1,ArrowDown:9,ArrowUp:-9}[e.key];if(d){e.preventDefault();if((n%9===0&&d===-1)||(n%9===8&&d===1))return;$('arena').querySelector('[data-key="'+(n+d)+'"]')?.focus()}}
function judgeStage(){
 if(!snap.ok){$('stageNote').textContent='Try again. '+snap.hint;return}
 if(!data.stars[levelIndex])markActive();data.stars[levelIndex]=true;levelWon=true;paintStage()
}
function stageHint(){
 let c=decks.get(active)[levelIndex];if(levelWon){paintStage();return}$('stageNote').innerHTML='<p>'+snap.hint+'</p>'
}
function nextStage(){
 let l=levelIndex;for(let j=1;j<=8;j++)if(!data.stars[(l+j)%8])return stage((l+j)%8);
 dialog('All eight levels complete','<p>'+details(active)[0]+' · '+points()+' of 40 questions solved.</p><button onclick="closeDialog();location.hash=\'#home\'">Explore another topic</button><button onclick="closeDialog();practiceStage()">Return to questions</button>')
}
function practiceStage(){
 sceneMode=false;$('arena').hidden=true;$('practice').hidden=false;
 refreshProgress();if(i!==levelIndex){let k=tasks[levelIndex].findIndex((_,b)=>!data.done[id(levelIndex,b)]);start(levelIndex,Math.max(0,k))}else filmStart()
 window.scrollTo(0,0)
}
