// Compact chapter format: slider values | prompt | answer | hint | explanation
function investigation(text,settings,renderScene,deeper,notes){
 const chapters=[],tasks=[],K='var(--p)',T='var(--t)',R='var(--red)',N='var(--ink)',M='var(--mut)';
 text.trim().split('\n#').forEach((section,i)=>{
 let [header,...rows]=section.trim().split('\n'),[tag,title,model,context]=header.split('|');
 chapters.push([tag,title,model,'Sweep',settings[i]]);
 tasks.push(rows.map((line,j)=>{
 let [state,ask,answer,hint,why]=line.split('|'),v=state.split(',').map(Number),choices='num',key=Number(answer);
 if(answer.startsWith('@')){choices='lab';const goal=answer.slice(1).split(',').map(Number);key=values=>goal.every((x,n)=>values[n]===x)}
 else if(answer.includes('~')){choices=answer.split('~');key=choices.findIndex(s=>s.startsWith('*'));choices[key]=choices[key].slice(1)}
 else if(answer.startsWith('!')){choices='order';key=answer.slice(1).split(';')}
 const question=Q(v,[title,'Test a prediction','Explain the pattern','Change the conditions','Make the argument'][j],context,ask,choices,key,hint,why)
 if(choices==='lab')question.goal=answer.slice(1).split(',').map(Number);
 if(choices==='num'&&/as a percentage|what percentage|false alarm percentage|what is the specificity/i.test(ask))question.percent=true;
 return question
 }))
 })
 function playModel(i,v){let base=v.slice(),[label,l,h,d]=settings[i][0],last;
 return {duration:5400,frame(t){let a=round(l+Math.round(t*(h-l)/d)*d);if(last!==a){last=a;draw(t,[a,...base.slice(1)])}},finish(){draw()}}}
 return {chapters,tasks,renderScene,playModel,deeper:deeper.trim().split('\n').map(x=>x.split('|')),notes}
}
function sketch(){
 const P='var(--p)',T='var(--t)',R='var(--red)',A='var(--axis)',G='var(--grid)',I='var(--ink)',F='var(--paper)',f=x=>fmt(+x.toFixed(4)), parts=[];
 const add=s=>parts.push(s),line=(x,y,u,z,c=A,w=1.5,d='')=>add('<path d="M'+x+' '+y+'L'+u+' '+z+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+d+'" fill="none"/>'),
 label=(x,y,t,c=I,size=16,anchor='middle')=>add('<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" style="font-size:'+size+'px;fill:'+c+';font-weight:600;paint-order:stroke;stroke:'+F+';stroke-width:3">'+t+'</text>'),
 dot=(x,y,c,r=6)=>add('<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+F+'" stroke-width="2"/>'),
 ring=(x,y,r,c)=>add('<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+c+'" stroke-width="2" fill="none" stroke-dasharray="5 4"/>'),
 path=(fn,c,w=3,n=160)=>{let d='';for(let j=0;j<=n;j++){let [x,y]=fn(j/n);d+=(j?'L':'M')+x.toFixed(2)+' '+y.toFixed(2)}add('<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>')},
 finish=(eq,caption,legend,tip)=>{let el=$('plot');el.style.cursor='default';el.style.touchAction='pan-y';el.onpointerdown=el.onpointermove=el.onkeydown=null;
 el.innerHTML='<svg viewBox="0 0 560 350" role="img" aria-label="'+caption+'">'+parts.join('')+'</svg>';
 $('eq').textContent=eq;$('caption').textContent=caption;$('probe').textContent=tip||'Use the sliders or sweep the first control to test a prediction.';
 $('legend').innerHTML=legend.map(([c,t])=>'<span><i class="dot" style="background:'+c+'"></i>'+t+'</span>').join('')};
 return {P,T,R,A,G,I,F,f,add,line,label,dot,ring,path,finish}
}

// Each chapter supplies a model, a target, four follow-up tasks and a further investigation.
function workshop(num,lead,create,extra,capstone){
 const chapters=[],tasks=[],scenes=[],deeper=[],extensions=extra.trim().split('\n');
 const {abs,sqrt,pow,log2,cos,sin,PI}=Math;
 
 const alt=(right,b,c)=>[String(right),String(b),String(c)];
 const algebra=(x,a)=>x+sign(a);
 function graph(eq,range,fs,marks=[],status='',names=[],lines=[],bars=[]){
  const {P,T,R,A,G,I,F,f,add,line,label,dot,finish}=sketch(),[l,h,b,t]=range,W=[13,19].includes(num)?255:480,O=284-W/2,X=x=>O+W*(x-l)/(h-l),Y=y=>300-255*(y-b)/(t-b),colors=[P,T,R],ok=Number.isFinite;
  for(let z=0;z<=4;z++){
   let x=l+(h-l)*z/4,y=b+(t-b)*z/4;
   line(X(x),45,X(x),300,G);label(X(x),324,f(x),I,14);
   line(O,Y(y),O+W,Y(y),G);label(O-5,Y(y)+5,f(y),I,13,'end')
  }
  if(l<=0&&h>=0)line(X(0),45,X(0),300,A);
  if(b<=0&&t>=0)line(O,Y(0),O+W,Y(0),A);
  add('<defs><clipPath id="viewLab"><rect x="35" y="37" width="498" height="271"/></clipPath></defs><g clip-path="url(#viewLab)">');
  for(let [x,y,u,v,c=2,d='5 4'] of lines)line(X(x),Y(y),X(u),Y(v),colors[c],2,d);
  for(let [x,u,y,c] of bars)line(X(x),Y(y),X(u),Y(y),colors[c],6);
  fs.forEach((fn,i)=>{
   let d='',prev=null;
   for(let n=0;n<=480;n++){let x=l+(h-l)*n/480,y=fn(x);
    if(!ok(y)||y<b-(t-b)||y>t+(t-b)){prev=null;continue}
    d+=(prev===null||abs(y-prev)>t-b?'M':'L')+(O+W*n/480)+' '+Y(y).toFixed(2);prev=y}
   if(d)add('<path d="'+d+'" fill="none" stroke="'+colors[i]+'" stroke-width="3.2" stroke-dasharray="'+(num===25&&i===1?'8 7':'none')+'" stroke-linecap="round"/>')
  });
  for(let [x,y,c=2,hole=false] of marks)if(ok(x)&&ok(y)){
   if(hole)add('<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="6" stroke="'+colors[c]+'" stroke-width="3" fill="'+F+'"/>');else dot(X(x),Y(y),colors[c],6)
  }
  add('</g>');label(284,23,status,I,status.length>46?13:16);
  finish(eq,status||eq,names.map((n,i)=>[colors[i],n]),'Sweep the control, then pause or use the arrow keys to adjust it. The graph shows a limited window.')
 }
 for(let i=0;i<8;i++){
  let [title,story,ctrl,goal,lab,hint,why,scene,rows]=create(i,{graph,alt,abs,sqrt,pow,log2,cos,sin,PI,algebra});
  if(i===7&&capstone)rows[3]=capstone;
  const [name,lo,hi,step=1]=ctrl,base=num===23?goal+1:num===9?5:num===19?goal+2:num===7?1:goal===lo?hi:lo;
  chapters.push([title,title,name,'Sweep',[[name,lo,hi,step]]]);scenes.push(scene);
  tasks.push([[lab,'lab',hint,why],...rows].map(([prompt,key,help,reason],j)=>{
   let type='num',answer=key;
   if(key==='lab'){type='lab';answer=([v])=>v===goal}
   if(Array.isArray(key)){type=key.slice();answer=(i*7+j*5+num*11+Math.floor(i/3))%3;type.splice(answer,0,type.shift())}
   if(typeof key==='string'&&key.startsWith('!')){type='order';answer=key.slice(1).split(';')}
   let q=Q([j?goal:base],[title,'Calculate','Test a claim','Change the conditions','Justify your result'][j],lead+' '+story,prompt,type,answer,help,reason);
   if(!j)q.goal=[goal];if(num===32&&i===2&&j===4)q.percent=true;return q
  }));
  deeper.push([title,...extensions[i].split('|')])
 }
 function playModel(i,v){
  let [,l,h,d]=chapters[i][4][0],last;
  return {duration:6000,frame(t){let x=round(l+d*Math.round(t*(h-l)/d));if(x!==last){last=x;draw(t,[x])}},finish(){draw()}}
 }
 registerLesson(num,{chapters,tasks,deeper,renderScene(i,j,[x]){scenes[i](x,j)},playModel,notes:lead+' Each challenge specifies its own conditions. A sweep returns to your chosen setting. Axes may use different scales.'})
}

// A case has its own probe, transfer problem and optional investigation.
function course(n,lead,build,cases){
 const data=cases.trim().split('\n').map(s=>s.split('|'));
 if(data.length!==8||data.some(d=>d.length!==6||d.some(x=>!x.trim())))throw Error('Case format '+n);
 workshop(n,lead,(i,utils)=>{
  let [title,task,answer,solution]=data[i], [story,control,goal,prompt,hint,why,scene,...items]=build(i,utils);
  let [clue,...rest]=solution.split(' → ');
  if(!rest.length||items.length!==3)throw Error('Missing reasoning '+n+' '+i);
  items.push([task,answer.startsWith('!')?answer:answer.includes('~')?answer.split('~'):Number(answer),clue,rest.join(' ')]);
  return [title,story,control,goal,prompt,hint,why,scene,items]
 },data.map(r=>r.slice(4).join('|')).join('\n'))
}
function polarPlot(scale,ox=280,oy=175){
 const s=sketch(),{P,T,R,A,G,I,F,add,line,label,dot,path,finish}=s;
 const p=(x,y)=>[ox+x*scale,oy-y*scale],deg=t=>Math.PI*t/180,ray=(r,t)=>[r*Math.cos(deg(t)),r*Math.sin(deg(t))],
 seg=(a,b,c=P,w=3,d='')=>line(...p(...a),...p(...b),c,w,d),
 pt=(a,name,c=P,dx=0,dy=-12)=>{let [x,y]=p(...a);dot(x,y,c,5);if(name)label(x+dx,y+dy,name,c,15)},
 arc=(o,r,start,end,c=T,w=2)=>path(t=>{let [x,y]=ray(r,start+(end-start)*t);return p(o[0]+x,o[1]+y)},c,w,100),
 end=(eq,status,names)=>{label(280,22,status,I,15);finish(eq,status,names.map((name,i)=>[[P,T,R][i],name]))};
 return {...s,seg,pt,arc,p,ray,end}
}
function termsPlot(eq,arrays,index,caption,names,limit){
 const {P,T,R,A,G,I,F,f,add,line,label,dot,finish}=sketch(),C=[P,T,R],l=Math.min(0,...arrays.flat(),limit??0),h=Math.max(0,...arrays.flat(),limit??0),m=arrays[0].length;
 const X=k=>74+442*k/(m-1),Y=y=>291-233*(y-l)/(h-l||1);
 for(let j=0;j<=4;j++){let v=l+(h-l)*j/4;line(74,Y(v),516,Y(v),G);label(66,Y(v)+4,fmt(+v.toFixed(3)),I,12,'end')}
 line(74,Y(0),516,Y(0),A);line(X(index),47,X(index),300,A,2,'4 4');
 for(let k=0;k<m;k++)if(k%Math.ceil(m/15)===0||k===index)label(X(k),322,k,I,13);
 if(limit!=null){names=[...names];while(names.length<2)names.push('');names.push('Limit')}
 if(limit!=null)line(74,Y(limit),516,Y(limit),R,2,'5 4');
 arrays.forEach((arr,j)=>arr.forEach((v,k)=>{if(k)line(X(k-1),Y(arr[k-1]),X(k),Y(v),C[j],1.6);dot(X(k),Y(v),C[j],k===index?7:4)}));
 label(280,24,caption,I,15);finish(eq,caption,names.map((v,k)=>[C[k],v]).filter(x=>x[1]),'Dots are discrete observations. Lines only guide the eye. The horizontal axis is the index.')
}
