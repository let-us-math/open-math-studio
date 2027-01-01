function fieldNumber(s){let [a,b=1]=String(s).split('/');return a/b}
function fieldCombine(x,y,sign,scale){
 const [a,b=1]=x.split('/').map(Number),[c,d=1]=y.split('/').map(Number),gcd=(u,v)=>v?gcd(v,u%v):u
 let p=a*d+sign*c*b,r=b*d*scale,g=gcd(Math.abs(p),r);return p/g+(r===g?'':'/'+r/g)
}
function fieldLesson(no,story,rows,proof){
 
 const patterns=['read compare match change find','sample audit order formula filter','read match compare filter change','sample order audit find mean','compare read filter change formula','sample audit mean order find','read filter match delta formula','sample formula audit change proof']
 const tasks=rows.map(([name,stem,rule,f,Y,alt],a)=>{
 let ns=[1,2,3,4,5,6],y=n=>Y[n-1],val=n=>fieldNumber(y(n)),turn=(no+a*5)%6,cycle=ns.slice(turn).concat(ns.slice(0,turn)),unique=cycle.filter((n,h)=>cycle.findIndex(k=>y(k)===y(n))===h),sorted=unique.slice().sort((x,z)=>val(x)-val(z))
 const explain=list=>rule+'<br>'+list.map(n=>'n = '+n+' &nbsp; → &nbsp; '+f.replace(/n/g,'('+n+')')+' = <b>'+y(n)+'</b>').join('<br>')
 return patterns[a].split(' ').map((type,b)=>{
 let [u,w,r]=unique,x=cycle[b],z=cycle[(b+1)%6],cases=[u,w,r],why=explain(cases),ask,key,board,title,choices='num',hint=rule
 const set=(kind,d)=>{board={kind,d,reason:rule,prompt:ask};choices='board'}
 switch(type){
 case 'read':case 'sample':
 title=type==='read'?name+' · Calculate':name+' · Missing entry';ask='Find the exact result for n = '+x+'.';key=y(x);why=explain([x]);break
 case 'compare':
 title='Compare two cases';ask='Compare the results for n = '+x+' and n = '+z+'. Which is larger?';choices=['n = '+x,'n = '+z,'They are equal'];key=val(x)>val(z)?0:val(x)<val(z)?1:2;why=explain([x,z]);break
 case 'match':
 title='Connect the pairs';ask='Match each value of n to its result.';set('M',cases.map(n=>'n = '+n+':'+y(n)));break
 case 'change':case 'mean':{
 const avg=type==='mean';title=avg?'Balance two results':'Measure the change';[x,z]=[Math.min(w,r),Math.max(w,r)]
 ask=avg?'For n = '+x+' and n = '+z+', find the arithmetic mean of the two results.':'As n moves from '+x+' to '+z+', find the signed change in the result (final minus initial).'
 key=fieldCombine(y(z),y(x),avg?1:-1,avg?2:1);why=explain([x,z])+'<br>'+ (avg?'[('+y(z)+') + ('+y(x)+')] ÷ 2':'('+y(z)+') − ('+y(x)+')')+' = '+key;break}
 case 'order':
 title='Rank the cases';ask='Arrange these inputs from smallest result to largest result.';choices='order';key=cases.sort((a,b)=>val(a)-val(b)).map(n=>'n = '+n);why=explain(cases);break
 case 'find':case 'filter':{
 let target=sorted[Math.floor(sorted.length/2)],eq=type==='find'
 title=eq?'Reverse the rule':'Test a boundary';ask='Mark every n from 1 to 6 whose result is '+(eq?'exactly ':'strictly greater than ')+y(target)+'.'
 set('I',[ns.join(),ns.filter(n=>eq?y(n)===y(target):val(n)>val(target)).map(n=>n-1).join()]);why=explain(ns);break}
 case 'formula':{
 title='Choose a general rule';ask='Which expression gives the requested result for every n from 1 to 6?'
 const opts=[[f,Y],...alt]
 key=(no+2*a)%3
 const tests=opts.slice(3-key).concat(opts.slice(0,3-key))
 choices=tests.map(z=>z[0])
 r=cycle.find(k=>new Set(tests.map(z=>z[1][k-1])).size===3)
 why=rule+'<br>The rule gives <b>'+f+'</b>. Check the proposals at n = '+r+'.<br>'+tests.map(([expr,vs],k)=>'ABC'[k]+' · '+expr.replace(/n/g,'('+r+')')+' = '+vs[r-1]).join('<br>')
 break}
 case 'delta':{
 title='Find a local increase';let up=ns.slice(0,5).filter(n=>val(n+1)>val(n)),inc=up.length>0
 ask='Mark each starting n where the result strictly '+(inc?'increases':'decreases')+' when n is replaced by n + 1.'
 set('I',['1,2,3,4,5',(inc?up:ns.slice(0,5).filter(n=>val(n+1)<val(n))).map(n=>n-1).join()]);why=explain(ns);break}
 case 'audit':
 title='Check the records';ask='Select every card that gives a correct result.';set('C',cycle.slice(0,4).map((n,k)=>{let ok=(k+no+a)%3!==0;return (ok?'*':'')+'n = '+n+' → '+(ok?y(n):y(unique.find(t=>y(t)!==y(n))))}));why=explain(cycle.slice(0,4));break
 case 'proof':
 title='Complete the argument';stem=proof[0];ask='Put the four lines in logical order, from the starting facts to the conclusion.';choices='order';key=proof.slice(1);why=key.join(' → ');hint='Start with the given quantities or definitions. Look for a result needed by the next line.';break
 }
 return {extended:true,title,ask,story:stem,choices,key,board,hint,why,v:[],type,x,z,Y,f,rule}
 })
 })
 models.set(no,{extended:true,tasks,story,chapters:rows.map(t=>[t[0],t[0],t[0],'Play',[]]),renderScene(){}})
}
function extendedMap(){dialog(points()===40?'Investigation complete':'Lesson map','<p>'+points()+' of 40 solved · '+earned(active)*10+' XP earned</p>'+chapters.map(([title],k)=>'<button class="menu" onclick="jump('+k+')">'+(k+1)+' · '+title+'<span>'+count(k)+' / 5</span></button>').join('')+reviewMenu())}
function extendedStart(){
 filmStop();trail=[];$('letterLab').hidden=$('lab').hidden=$('cinema').hidden=true;$('road').hidden=$('work').hidden=false
 $('road').innerHTML='<div class="roadhead"><b>Stage '+(i+1)+' · '+chapters[i][0]+'</b><span>'+model.story+'</span></div><div class="breadcrumb">'+(i?chapters[i-1][0]+' → ':'')+'<strong>'+chapters[i][0]+'</strong>'+(i<7?' → '+chapters[i+1][0]:'')+'</div>'
 if(q.board){paintWork();return}
 fieldPlot(q.x)
}
let fieldTimer=0
function fieldRun(n){
 if(fieldTimer){clearInterval(fieldTimer);fieldTimer=0;fieldPlot(n);return}
 let steps=0
 fieldTimer=setInterval(()=>{
  if(!model?.extended||q.board||q.type==='proof'||document.hidden){clearInterval(fieldTimer);fieldTimer=0;return}
  n=n%6+1
  if(++steps>=6){clearInterval(fieldTimer);fieldTimer=0}
  fieldPlot(n)
 },900)
 fieldPlot(n)
}
function fieldPlot(n){
 let {type,Y,x,z}=q,ns=[1,2,3,4,5,6],vals=Y.map(fieldNumber),lo=Math.min(0,...vals),hi=Math.max(0,...vals),X=k=>40+86*(k-1),H=k=>222-175*((k?vals[k-1]:0)-lo)/(hi-lo)
 let c='var(--p)',t='var(--t)',line=(x,y,u,v,s=c)=>'<path d="M'+x+' '+y+' L'+u+' '+v+'" stroke="'+s+'" stroke-width="3" fill="none"/>',label=(x,y,text,size=18)=>'<text x="'+x+'" y="'+y+'" style="font-size:' +size+'px" text-anchor="middle" fill="var(--ink)">'+text+'</text>',art='',cap='',extra=''
 if(i===0&&type==='read'){cap=chapters[0][0]+' · Change n to test the model';art=fieldScene(active,n,line,label)}else if(type==='formula'){
 cap='Test a proposed rule'
 art=label(256,42,'Trial input   n = '+n,22)+q.choices.map((opt,h)=>'<rect x="20" y="'+(64+h*70)+'" width="472" height="57" rx="12" fill="var(--soft)"/>'+label(51,99+h*70,'ABC'[h])+label(275,99+h*70,opt.replace(/n/g,'('+n+')'),Math.min(21,581/(opt.length+7)))).join('')
 }else if(type==='proof'){
 cap='Trace the argument';art=order.map((k,b)=>'<rect x="25" y="'+(12+b*67)+'" width="462" height="53" rx="13" fill="var(--soft)"/>'+label(256,45+67*b,(b+1)+'   '+q.key[k].slice(0,43)+(q.key[k].length>43?'…':''),16)).join('')
 }else if(type==='read'){
 cap='Substitute the highlighted input';art=ns.map(k=>label(X(k),47,k,k===n?32:18)).join('')+line(X(n),62,255,123)+label(255,163,q.f.replace(/n/g,'('+n+')'),Math.min(26,820/(q.f.length+10)))+line(255,181,255,214)+label(255,250,n===x?'?':Y[n-1],26)
 }else if(type==='sample'){
 cap='One entry is missing';art=ns.map(k=>'<rect x="'+(28+156*((k-1)%3))+'" y="'+(23+122*Math.floor((k-1)/3))+'" width="141" height="108" rx="16" fill="'+(n===k?'var(--mint)':'var(--soft)')+'"/>'+label(X(1)+58+156*((k-1)%3),60+122*Math.floor((k-1)/3),'n = '+k)+label(98+156*((k-1)%3),103+122*Math.floor((k-1)/3),k===x?'?':Y[k-1],22)).join('')
 }else{
 cap=({mean:'Move the balance line between the two marked heights',change:'Read the vertical displacement',compare:'Compare the marked heights',order:'Explore the ranking'})[type]
 art=line(10,H(0),503,H(0),'var(--axis)')+ns.map(k=>{
 let on=type==='order'?q.key.includes('n = '+k):k===x||k===z,color=on?c:'var(--axis)'
 return (type==='order'?'<rect x="'+(X(k)-18)+'" y="'+Math.min(H(k),H(0))+'" width="36" height="'+Math.abs(H(k)-H(0))+'" fill="'+color+'"/>':line(X(k),H(0),X(k),H(k),color))+'<circle cx="'+X(k)+'" cy="'+H(k)+'" r="'+(n===k?10:6)+'" fill="'+(n===k?t:color)+'"/>'+label(X(k),260,'n='+k,16)+label(X(k),H(k)-16,Y[k-1],14)
 }).join('')
 if(type==='change')art+=line(X(x),H(x),X(z),H(x),t)+line(X(z),H(x),X(z),H(z),t)
 if(type==='mean'){art+=line(10,H(x),500,H(x),t).replace('<path','<path id="balance"');extra='<input style="width:100%" type="range" value="0" aria-label="Position between the two heights" oninput="$(\'balance\').setAttribute(\'transform\',\'translate(0 \'+this.value*'+(H(z)-H(x))/100+'+\')\')">'}
 }
 $('work').innerHTML='<b>'+cap+'</b><div class="board fieldboard reveal"><svg viewBox="0 0 512 280" role="img" aria-label="'+cap+'">'+art+'</svg></div>'+extra+(type==='proof'?'<div class="readout">Use the arrows to move each line.</div>':'<div class="keypad"><button onclick="fieldRun('+n+')">'+(fieldTimer?'Ⅱ Pause':'▷ Play cases')+'</button>'+ns.map(k=>'<button aria-pressed="'+(n===k)+'" onclick="clearInterval(fieldTimer);fieldTimer=0;fieldPlot('+k+')">n = '+k+'</button>').join('')+'</div><div class="readout">n = '+n+' &nbsp; → &nbsp; '+(['read','sample','formula'].includes(type)&&(n===x||type==='formula')?'?':Y[n-1])+'</div>')
}
function fieldScene(id,n,line,L){
 const p='var(--p)',t='var(--t)',s='var(--soft)',m='var(--mint)',a='var(--axis)',seq=(k,f)=>Array.from({length:k},(_,i)=>f(i)).join(''),
 rect=(x,y,w,h,col=s,b=p)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+col+'" stroke="'+b+'" stroke-width="2"/>',
 dot=(x,y,r=6,col=p,fill=col)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+col+'" stroke-width="2.5"/>',
 poly=(k,fn,col=p)=>'<polyline class="inkline" fill="none" stroke="'+col+'" stroke-width="3" points="'+seq(k+1,j=>fn(j/k).join(',')+' ')+'"/>',
 axis=line(40,229,470,229,a)+line(50,15,50,240,a),
 wheel=(k,r=98)=>[256+r*Math.cos(k),136-r*Math.sin(k)],
 grid=(k,d)=>seq(k,j=>seq(k,h=>rect(156+j*200/k,28+h*200/k,200/k,200/k,d&&(j+h)%2?p:s,a))),
 bar=(k,h)=>rect(256-15*k,130-15*h,k*30,h*30)+L(256,154+15*h,k)+L(235-15*k,135,h),
 arrow=(x,y,u,v,col=p)=>line(x,y,u,v,col)+seq(2,b=>{let h=Math.atan2(v-y,u-x)+(b?1:-1)*.45;return line(u,v,u-12*Math.cos(h),v-12*Math.sin(h),col)}),
 clock=(k,d)=>dot(256,136,98,a,'none')+seq(k,j=>dot(...wheel(Math.PI/2-2*Math.PI*j/k),5)+L(...wheel(Math.PI/2-2*Math.PI*j/k,121),j,14))+arrow(256,136,...wheel(Math.PI/2-2*Math.PI*d/k),t),
 vec=(x,y,col=p)=>arrow(50,229,50+50*x,229-50*y,col)
 switch(id){
 case 45:return bar(n,n+2)
 case 46:case 96:return line(55,136,458,136,a)+line(256,8,256,262,a)+(id===46?dot(256,136,18*Math.hypot(n,2),p,'none'):'')+line(256,136,256+18*n,100,t)+dot(256+18*n,100)+L(256+18*n+35,83,'('+n+', 2)')
 case 47:return axis+line(50,229-32*n,50+24*n,229)+L(26,233-16*n,4*n)+L(50+12*n,254,3*n)
 case 48:return rect(146,25,220,220)+seq(4,k=>rect(146+(k%2)*(220-11*n),25+(k>>1)*(220-11*n),11*n,11*n,m,t))+L(256,140,'base')
 case 49:case 50:case 56:case 57:{
 let f=id===49?x=>x**3/216:id===50?x=>(x*x-2)/36:id===56?x=>(x/6)**n:x=>1/(1+x)**2
 let h=id===56?6:n,b=id===49?h*h/72:id===50?h/18:n/6
 return axis+poly(100,x=>[50+390*x,229-185*f(6*x)])+(id===57?seq(48,k=>{let x=n*k/48;return line(50+65*x,228,50+65*x,229-185*f(x),t)})+L(54,255,'1')+L(50+65*n,255,n+1):line(50+65*h-35,229-185*(f(h)-b*35/65),50+65*h+Math.min(35,12/b),229-185*f(h)-Math.min(35*b,12)*185/65,t)+dot(50+65*h,229-185*f(h))+L(50+65*h,258,id===56?'1':n))}
 case 51:return seq(n,k=>rect(52+408*k/n,80,408/n,125,k%2?s:m))+L(52,233,0)+L(460,233,1)
 case 52:return rect(136,30,240,192)+rect(136,222-32*n,240,32*n,m,t)+seq(7,k=>L(110,227-32*k,4*k))+L(256,256,'litres')
 case 53:return axis+line(50,229,410,49)+line(50,229,410,169)+line(50+60*n,229-30*n,50+60*n,229-10*n,t)+L(50+60*n,255,n)
 case 54:case 75:return dot(256,136,18*n,p,s)+line(256,136,256+18*n,136,t)+L(256+9*n,124,n)
 case 55:case 90:return axis+line(50,193,470,25)+dot(50+60*n,193-24*n,7,t)+L(50+60*n,254,n)+L(25,197,3)
 case 58:return seq(6,j=>seq(8,k=>{let b=j+1,d=16/Math.hypot(1,2*b),y=259-b*36,x=87+k*48;return line(x-d,y+d*2*b,x+d,y-d*2*b,b===n?t:a)}))+dot(87,259-n*36)+L(48,265-n*36,n)
 case 59:return rect(237,34,38,197)+rect(237,221-n*30,38,30*n,m,t)+dot(256,230,22,t)+seq(7,k=>L(310,227-30*k,20+k*5+'°'))
 case 60:case 82:return seq(10,k=>rect(46+k*42,105,38,57,k<n?p:s))+L(256,202,id===60?'Capacity 10':'Each block represents 10 people')
 case 61:return axis+line(150,179,50+50*n,179,t)+arrow(150,179,50+50*n,29)+L(150,203,'(2, 1)')+L(50+50*n,20,'('+n+', 4)')+L(256,260,'Projection onto the xy plane')
 case 62:case 63:return axis+vec(n,id===62?2:1)+vec(id===62?3:1,id===62?1:2,t)
 case 64:return seq(3,k=>rect(110+k*104,224-30*[n,2,1][k],79,30*[n,2,1][k],k?m:s)+L(149+k*104,250,['x','y','z'][k]+' = '+[n,2,1][k]))
 case 65:return axis+rect(50,129,50*n,100)+vec(n,0)+vec(0,2,t)
 case 66:return axis+arrow(50,229,50+40*n,229-30*n)+line(50,229,50+40*n,229,t)+line(50+40*n,229,50+40*n,229-30*n,a)+L(50+40*n,210-30*n,5*n+' m/s')
 case 67:return line(100,245,380,35,a)+'<g transform="rotate(-36.8699 240 140)">'+rect(204,89,72,51)+L(240,120,n+' kg')+'</g>'+arrow(225,123,225,123+n*21,t)
 case 68:return dot(256,76,56,p,s)+line(200,76,200,140)+line(312,76,312,180)+rect(160,140,80,46)+rect(268,180,88,60,m,t)+L(200,169,n+' kg')+L(312,216,(n+2)+' kg')
 case 69:return rect(94,119,130,70)+dot(119,203,14)+dot(201,203,14)+L(159,163,n+' kg')+arrow(224,154,411,154,t)+L(310,136,'v = 4')
 case 70:return axis+rect(50,69,60*n,160)+L(28,75,'8')+L(50+60*n,254,n+' m')
 case 72:return line(36,185,475,185,a)+line(130,15,130,250,a)+dot(130+n*30,125,90,p,s)+dot(130+n*30,125,5,t)+L(130+n*30,150,n+' + 2i')
 case 73:{let k=2*n+2;return dot(256,136,98,a,'none')+poly(k,x=>wheel(x*2*Math.PI))+seq(k,j=>dot(...wheel(j*2*Math.PI/k)))+line(256,136,354,136,t)+line(256,136,...wheel(2*Math.PI/k),t)}
 case 74:return line(60,135,460,135,a)+line(133,15,133,255,a)+dot(313,135-17*n)+dot(313,135+17*n,6,t)+line(313,135-17*n,313,135+17*n)+L(380,140-17*n,'3 + '+n+'i')
 case 76:case 79:return axis+vec(n,id===76?2:0)+vec(1,0,t)+L(256,257,'Image of the unit vector in purple')
 case 77:case 78:return bar(id===77?n:5,id===77?3:n)
 case 80:case 89:return seq(100,k=>dot(124+29*(k%10),23+24*Math.floor(k/10),8,k<n?t:a,k<n?t:s))
 case 83:return seq(n+4,k=>dot(74+k%5*90,90+92*Math.floor(k/5),29,k<n?'var(--red)':p))
 case 84:return seq(3,k=>rect(48+144*k,68,128,132,k?s:m)+L(112+144*k,144,k?0:6*n,28))+L(256,232,'Three equally likely payouts')
 case 85:return seq(n,k=>seq(2**k,h=>seq(2,j=>line(40+71*k,20+228*(h+.5)/2**k,111+71*k,20+228*(2*h+j+.5)/2**(k+1),j?t:p))))
 case 86:return seq(n,k=>rect(32+76*k,97,67,67)+L(66+76*k,137,100))+L(256,203,'Trials per block · p = 0.01')
 case 87:return line(28,178,479,178,a)+seq(9,k=>L(63+48*k,210,k+39))+arrow(111,145,111+48*n,145,t)+L(111,116,'Mean')
 case 88:return seq(n,k=>rect(38+74*k,72,64,132)+L(70+74*k,147,12))+L(256,239,'Redistribute the total equally')
 case 91:return clock(7,(10+n)%7)
 case 92:return seq(n+1,k=>dot(49+68*k,132,29,p,s)+L(49+68*k,138,2**k))
 case 93:case 94:case 97:return grid(id===94?n:2*n,id===93)
 case 95:{let h=n+2;return seq(h,k=>seq(k,j=>line(...wheel(2*Math.PI*k/h),...wheel(2*Math.PI*j/h),a)))+seq(h,k=>dot(...wheel(2*Math.PI*k/h),10))}
 case 98:return rect(45,103,30*(n+1),52)+rect(45+30*(n+1),103,30*(n-1),52,m,t)+L(45+15*(n+1),92,n+1)+L(45+30*(n+1)+15*(n-1),185,n-1)
 case 99:{let h=n*Math.PI/36;return dot(256,136,98,a,'none')+seq(2,k=>line(158,136,...wheel(k?h:-h))+line(256,136,...wheel(k?h:-h),t))+dot(256,136,4,t)+L(132,111,5*n+'°')}
 case 100:return seq(n,k=>rect(48+142*(k%3),48+100*Math.floor(k/3),130,80)+L(113+142*(k%3),95+100*Math.floor(k/3),(2*k+1)+'    '+(2*k+2),24))
 }
}
