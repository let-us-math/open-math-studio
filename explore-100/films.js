'use strict';
let filmFrame=0,filmPosition=0,filmRunning=false,filmCurrent,filmLast=0;
function filmStop(){if(fieldTimer){clearInterval(fieldTimer);fieldTimer=0}if(filmFrame)cancelAnimationFrame(filmFrame);filmRunning=false;filmFrame=0;$('motion').textContent=filmPosition===1?'Replay':'Play'}
function filmDraw(t){
 filmPosition=t;const out=filmScene(active,i,q.src??j,q,t);filmCurrent=out.kind;$('moviePlot').style.cursor=['table','flow','derive','proof'].includes(filmCurrent)?'ns-resize':'ew-resize';
 $('movieName').textContent=out.title;$('moviePlot').innerHTML=out.svg;$('filmText').textContent=out.tip;
 $('seek').value=Math.round(t*1000)
}
function filmSeek(t){filmStop();filmDraw(t);$('motion').textContent=t===1?'Replay':'Play'}
function filmPlay(){
 if(filmRunning)return filmStop();
 if(filmPosition>=1)filmPosition=0;
 filmLast=0;const startTime=performance.now()-filmPosition*5600;filmRunning=true;$('motion').textContent='Pause';
 function tick(now){
  if(!filmRunning)return;
  let t=Math.min(1,Math.max(0,(now-startTime)/5600));if(t===1||now-filmLast>=33){filmLast=now;filmDraw(t)}
  if(t<1)filmFrame=requestAnimationFrame(tick);else filmStop()
 }
 filmFrame=requestAnimationFrame(tick)
}
function modelToggle(){
 filmStop();cancel();let show=$('cinema').hidden;
 $('cinema').hidden=!show;$('lab').hidden=show;if(!show)draw();if(q.choices==='lab'&&!solved)$('go').textContent=show?'Open model to answer →':'Check my model →'
}
function filmProbe(event){
 let el=$('moviePlot'),box=el.getBoundingClientRect(),h=(event.clientX-box.left)/box.width,y=(event.clientY-box.top)/box.height;
 if(event.type==='pointerdown')el.setPointerCapture?.(event.pointerId);
 if(event.type==='pointermove'&&!el.hasPointerCapture?.(event.pointerId))return;
 let pos=['table','flow','derive','proof'].includes(filmCurrent)?y:h;
 filmSeek(Math.max(0,Math.min(1,pos)))
}
function filmStart(){
 filmStop();const original=(q.src??j)===0;
 $('cinema').hidden=original;$('lab').hidden=!original;$('showFilm').hidden=original;
 if(original)return;$('moviePlot').onpointerdown=$('moviePlot').onpointermove=filmProbe;$('modelToggle').textContent=q.choices==='lab'?'Open model to answer':'Open model';if(q.choices==='lab')$('go').textContent='Open model to answer →';
 let reduced=typeof matchMedia!=='function'||matchMedia('(prefers-reduced-motion: reduce)').matches;
 filmDraw(reduced?1:0);if(!reduced)filmPlay();else $('motion').textContent='Replay'
}
function filmScene(n,a,j,q,t){
 let svg='',title='',tip='',kind='',p=Math.min(1,t*1.07),e=p*p*(3-2*p),u=2*e-1;
 const {PI,cos,sin,abs,sqrt,round:nearest,min,max,hypot,pow}=Math,D=PI/180,A='p',B='t',C='red',I='ink',M='mut',G='grid',S='soft',F='paper',Y='sun',cols=[A,B,C],f=x=>fmt(+x.toFixed(3)),arr=(n,g)=>Array.from({length:n},(_,i)=>g(i)),cl=x=>max(0,min(1,x)),escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),add=x=>{svg+=x},
 tag=(name,note,id)=>{title=name;tip=note;kind=id||name},
 L=(x,y,X,Z,c=M,w=2,d='')=>add('<path d="M'+x+' '+y+'L'+X+' '+Z+'" stroke="var(--'+c+')" stroke-width="'+w+'" stroke-dasharray="'+d+'" fill="none" stroke-linecap="round"/>'),
 R=(x,y,w,h,c=S,r=8,op=1)=>add('<rect x="'+x+'" y="'+y+'" width="'+max(0,w)+'" height="'+max(0,h)+'" rx="'+r+'" fill="var(--'+c+')" opacity="'+op+'"/>'),
 T=(x,y,s,c=I,z=18,anchor='middle')=>add('<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-size="'+z+'" font-weight="600" fill="var(--'+c+')" stroke="var(--paper)" paint-order="stroke" stroke-width="2">'+escape(s)+'</text>'),
 O=(x,y,c=A,r=7,hollow=false)=>add('<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="var(--'+(hollow?F:c)+')" stroke="var(--'+(hollow?c:F)+')" stroke-width="2.5"/>'),
 path=(fn,c=A,w=3,N=120)=>{let s='',last=false;for(let z=0;z<=N;z++){let [x,y]=fn(z/N);if(!Number.isFinite(x+y)||abs(y)>1e5){last=false;continue}s+=(last?'L':'M')+x.toFixed(2)+' '+y.toFixed(2);last=true}add('<path d="'+s+'" stroke="var(--'+c+')" stroke-width="'+w+'" fill="none" stroke-linecap="round"/>')},
 arc=(x,y,r,l,h,c,w=3)=>path(k=>[x+r*cos((l+k*(h-l))*D),y-r*sin((l+k*(h-l))*D)],c,w,80),
 result=()=>({title,tip,kind,svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 340" role="img" aria-label="'+escape(title+' · '+tip).replaceAll('"','&quot;')+'">'+svg+'</svg>'}),
 guide=(s,c=A)=>T(280, thirty(),s,c,min(20,790/(String(s).length||1))),
 thirty=()=>30,
 axis=(l,h,b,z,square=false)=>{
 let W=square?min(452,230*(h-l)/(z-b)):452,H=square?W*(z-b)/(h-l):220,x0=285-W/2,y0=167-H/2,X=x=>x0+W*(x-l)/(h-l),V=y=>y0+H*(z-y)/(z-b);
 for(let i=0;i<5;i++){let x=l+(h-l)*i/4,y=b+(z-b)*i/4;L(X(x),y0,X(x),y0+H,G,1);L(x0,V(y),x0+W,V(y),G,1);T(X(x),y0+H+24,f(x),M,14);T(x0-8,V(y)+4,f(y),M,13,'end')}
 if(l<=0&&h>=0)L(X(0),y0,X(0),y0+H,'axis');if(b<=0&&z>=0)L(x0,V(0),x0+W,V(0),'axis');
 let plot=(fn,c=A,lo=l,hi=h,w=3)=>{add('<g clip-path="url(#filmWindow)">');path(t=>[X(lo+(hi-lo)*t),V(fn(lo+(hi-lo)*t))],c,w);add('</g>')},
 dot=(x,y,c=B,r=7,hollow=false)=>{if(x>=l-1e-8&&x<=h+1e-8&&y>=b-1e-8&&y<=z+1e-8)O(X(x),V(y),c,r,hollow)},
 seg=(x,y,k,m,c=B,w=2,d='')=>{add('<g clip-path="url(#filmWindow)">');L(X(x),V(y),X(k),V(m),c,w,d);add('</g>')};
 add('<defs><clipPath id="filmWindow"><rect x="'+x0+'" y="'+y0+'" width="'+W+'" height="'+H+'"/></clipPath></defs>');
 return {X,V,plot,dot,seg}
 },
 plot=(name,note,range,fn,g,xFn)=>{tag(name,note,'plot');let [l,h,b,z]=range,{plot,dot,seg}=axis(...range),x=xFn===undefined?l+(h-l)*e:xFn;plot(fn);if(g)plot(g,B);let y=fn(x),v=g?g(x):0;seg(x,v,x,y,C,3,'5 4');dot(x,y,A);if(g)dot(x,v,B);guide('x = '+f(x)+'    ·    '+f(y)+(g?'   vs   '+f(v):''))},
 bars=(name,note,values,labels=[],line=null,mask=false)=>{
 tag(name,note,'bars');let lo=min(...values,0,line??0),hi=max(...values,0,line??0),V=y=>243-(y-lo)*172/(hi-lo||1),w=472/values.length;
 L(36,V(0),526,V(0));if(line!==null)L(40,V(line),520,V(line),C,2,'5 4');
 values.forEach((v,k)=>{let X=44+w*(k+.5),t=cl(e*(values.length+.6)-k),c=v<0?C:k%2?B:A,y=V(v*t);R(X-w*.3,min(y,V(0)),w*.6,max(2,abs(V(0)-y)),c,4);T(X,296,labels[k]??k,I,min(16,w*1.35/max(1,String(labels[k]??k).length)));if(t>.96)T(X,y+(v<0?21:-9),mask&&k===values.length-1?'?':f(v),c,min(17,w*1.42/max(3,f(v).length)))});
 guide(line===null?(q.pascal?name:'Compare signed quantities'):'Reference = '+f(line))
 },
 flow=(name,note,steps)=>{
 tag(name,note,'flow');let N=steps.length,H=min(75,270/N),Y=k=>170+(k-(N-1)/2)*H;
 steps.forEach((s,k)=>{let y=Y(k),v=cl(e*N-k+.2);R(44,y-H*.39,472,H*.78,F,12);R(44,y-H*.39,472*v,H*.78,k%2?B:A,12,.12);O(72,y,k%2?B:A,13);T(72,y+5,k+1,I,14);T(296,y+6,s,v>.6?I:M,min(20,655/max(1,String(s).length)));if(k<N-1)L(72,y+15,72,y+15+(H-30)*v,B,3)});
 },
 machine=(name,note,steps)=>{
 tag(name,note,'machine');let N=steps.length,w=496/N;
 steps.forEach((s,k)=>{let x=32+w*(k+.5),v=cl(e*N-k+.25),y=162+18*(1-v);R(x-w*.45,y-42,w*.9,84,k%2?B:A,14,.06+.17*v);if(k>0)L(x-w*.57,162,x-w*.57+w*.14*v,162,B,3);T(x,y+6,s,k%2?B:A,min(21,w*1.35/max(1,String(s).length)));T(x,245,k+1,v>.8?B:M,14)});
 L(32,84,528,84,'axis');O(32+496*e,84,C,9);T(280,287,'Drag across the operations to inspect each step',M,16)
 },
 track=(name,note,l,h,marks,segments=[],moving=null)=>{
 tag(name,note,'track');let X=x=>52+(x-l)*456/(h-l);L(52,170,508,170,'axis',3);
 for(let k=0;k<=(h-l>24?-1:h-l);k++){let x=l+k;L(X(x),162,X(x),178,M,1);if(h-l<=18&&Number.isInteger(h-l))T(X(x),207,f(x),M,15)}
 segments.forEach(([x,y,c=B],j)=>{let v=cl(e*segments.length-j);if(v)L(X(x),170,X(x+(y-x)*v),170,c,8)});
 marks.forEach(([x,s,c=A,hole=false],j)=>{O(X(x),170,c,8,hole);T(X(x),j%2?252:110,s,c,17)});
 if(moving!==null){O(X(moving),170,C,8);guide('Probe = '+f(moving))}
 },
 orbit=(name,note,theta,start=0,mode='circle')=>{
 tag(name,note,mode);let ang=start+(theta-start)*e,x=211+106*cos(ang*D),y=172-106*sin(ang*D);
 arc(211,172,106,0,360,'axis',2);L(77,172,345,172);L(211,40,211,303);L(211,172,x,y,A,4);arc(211,172,42,start,ang,C);L(x,y,x,172,B,3);O(x,y);T(433,114,f(ang)+'°',A,26);T(437,171,'x ≈ '+f(cos(ang*D)),I,17);T(437,211,'y ≈ '+f(sin(ang*D)),B,17)
 },
 shape=(name,note,w,h,top='')=>{
 tag(name,note,'shape');let s=min(390/max(w,.01),188/max(h,.01)),x=280-w*s/2,y=176-h*s/2;guide(top);
 R(x,y,w*s,h*s,F);R(x,y,w*s*e,h*s,A,3,.28);L(x,y,x+w*s,y,A,4);L(x,y,x,y+h*s,B,4);T(280,y+h*s+31,f(w),A);T(x-16,176,f(h),B,16,'end')
 },
 proof=()=>{let steps=q.key;tag('Rebuild the argument','Move the proof cards. The diagram follows your current order.','proof');let ids=typeof order!=='undefined'&&order?.length===steps.length?order:[1,2,3,0];
 ids.forEach((k,z)=>{let y=61+73*z;R(43,y-26,475,55,F);O(60,y,z<=p*4?B:'axis',10);if(z<3)L(60,y+10,60,y+10+53*cl(4*e-z),B,3);let s=steps[k],cut=s.length>49?s.lastIndexOf(' ',49):-1;T(294,y+(cut<0?5:-4),cut<0?s:s.slice(0,cut),z<=4*p?I:M,min(16,705/(cut<0?s.length:cut)));if(cut>0)T(294,y+16,s.slice(cut+1),I,min(15,690/(s.length-cut)))})};
 const v=q.v,[x,y,z]=v, sq=x=>x*x,goal=q.key,raw=q.ask,zero=(v)=>abs(v)<1e-8?0:v;
 if(j===0)throw Error('Use the original interactive experiment for the opening question');
 if(q.choices==='order'){proof();return result()}
 const triangle=(name,note,w,h)=>{tag(name,note,'triangle');let k=min(341/max(w,.01),180/max(h,.01)),x=112,y=256;L(x,y,x+w*k,y,A,4);L(x+w*k,y,x+w*k,y-h*k,B,4);L(x,y,x+w*k*e,y-h*k*e,C,4);O(x+w*k*e,y-h*k*e,C);T(x+w*k/2,y+32,f(w),A);T(x+w*k+16,y-h*k/2,f(h),B,17,'start');guide('Horizontal² + vertical² = distance²')},
 square=(name,note,side,extra)=>{tag(name,note,'square');let k=206/(side+extra),x=178,y=60,u=k*side,v=k*extra;R(x,y,u,u,A,0,.28);R(x+u,y,v*e,u,B,0,.38);R(x,y+u,u,v*e,B,0,.38);R(x+u,y+u,v,v,C,0,.18+.6*e);T(x+u/2,y+u/2,'x²',A,21);T(x+u+v/2,y+u+v/2+6,'?',I);T(280,303,'Two equal strips and one corner',M)},
 split=(name,note,total,left,unit='')=>{tag(name,note,'split');let w=436*left/total;guide('Total '+f(total)+' '+unit);R(62,138,436,70,B);R(62,138,w*e,70,A);L(62+w*e,110,62+w*e,234,I,3);T(159,265,f(left*e),A);T(400,265,f(total-left*e),B)},
 stairs=(name,note,values,limit=null)=>{tag(name,note,'stairs');let l=min(...values,limit??Infinity),h=max(...values,limit??-Infinity),Y=y=>253-167*(y-l)/(h-l||1),X=k=>51+458*k/(values.length-1);
 if(limit!==null)L(49,Y(limit),514,Y(limit),C,2,'6 4');
 values.forEach((v,k)=>{let d=cl(e*(values.length-1)-k+1);if(k&&d){L(X(k-1),Y(values[k-1]),X(k-1)+d*(X(k)-X(k-1)),Y(values[k-1])+d*(Y(v)-Y(values[k-1])),A,3)}if(!k||d>=.98){O(X(k),Y(v),B);T(X(k),Y(v)-17,f(v),B,15)}T(X(k),293,k,M,14)});guide('Index →')},
 chord=(name,note,r,theta,fill=false)=>{tag(name,note,'chord');let h=theta*D*e/2,w=120*sin(h),y=174-120*cos(h);arc(280,174,120,0,360,'axis',2);if(fill){add('<path d="M'+(280-w)+' '+y+' A120 120 0 0 1 '+(280+w)+' '+y+' Z" fill="var(--mint)"/>')}L(280,174,280-w,y,A,2);L(280,174,280+w,y,A,2);L(280-w,y,280+w,y,B,4);L(280,174,280,y,C,2,'5 5');O(280,174,A,4);guide('r = '+r+'   ·   θ = '+f(theta*e)+'°')},
 parab=(name,note,fn,range,x,g)=>plot(name,note,range,fn,g,x),
 shot=X=>1+X-.1*X*X;
 if(n===1){
 switch(a*10+j){
 case 1:{tag('Meet at the crest','Compare the two equal heights. Both markers approach the same axis.','mirror');let {plot,dot,seg}=axis(0,12,0,4);plot(shot);seg(2,shot(2),8,shot(8),M,2,'5 4');for(let d of [-1,1]){let x=5+d*3*(1-e);dot(x,shot(x),d===1?B:C);seg(x,0,x,shot(x),d===1?B:C,1.6,'4 4')}guide('Equal heights at 2 m and 8 m');break}
 case 2:{tag('Lift the release','The dotted connector measures the vertical change at the same horizontal position.','lift');let {plot,dot,seg}=axis(0,12,0,5);plot(shot);plot(z=>shot(z)+.5*e,B);for(let x of [0,2,5,8,10]){seg(x,shot(x),x,shot(x)+.5*e,C,3);dot(x,shot(x)+.5*e,B,4)}guide('Height added = '+f(.5*e)+' m');break}
 case 3:{tag('Gravity clock','Horizontal travel grows steadily. The distance lost to gravity grows with the square of elapsed time.','clock');arc(146,159,85,0,360,'axis');arc(146,159,85,90,90-360*e,A,8);L(146,159,146+65*sin(2*PI*e),159-65*cos(2*PI*e),A,4);T(146,284,'t = '+f(e)+' s');L(308,76,308+181*e,76,B,5);L(308,86,308,86+166*e*e,C,5);T(410,58,'x = 7t',B);T(404,180,'drop = 4.9t²',C);break}
 case 4:{tag('Stop at impact','The model continues below ground. The moving ball stops at the first positive ground crossing.','land');let {plot,dot,seg}=axis(0,12,-2,4);let k=5+sqrt(35),x=k*e;plot(shot,M,k,12);plot(shot,A,0,x);seg(0,0,12,0,B,4);dot(x,shot(x),Y,10);guide('Ground level · y = 0');break}
 case 11:track('Zero the bracket','Watch x + 2 approach zero. The added 1 changes height only.',-6,2,[[-2,'Minimum of (x + 2)²']],[],1-3*e);break;
 case 12:{tag('Project the range','The horizontal marks collect heights on the vertical axis. Imagine the arms continuing downward.','range');let {plot,seg,dot}=axis(-3,5,-5,4);plot(x=>3-.5*sq(x-1));let y=3-8*e;seg(1-4*sqrt(e),y,1+4*sqrt(e),y,B);seg(0,3,0,y,C,5);dot(0,y,C);guide('Which heights can occur?');break}
 case 13:{tag('Measure the width','At height 1, compare the width of the original curve with the wider one.','width');let {plot,seg,dot}=axis(-3,3,-1,4),k=1-.75*e;plot(x=>x*x);plot(x=>k*x*x,B);seg(-1/sqrt(k),1,1/sqrt(k),1,C,4);for(let d of [-1,1])dot(d/sqrt(k),1,C);guide('a = '+f(k)+'  ·  y = 1');break}
 case 14:machine('What survives a zero scale?','Try changing the shift h. Which operation removes its effect?',['x − h','square','× 0','+ k']);break;
 case 21:flow('Rearrange the quadratic','Follow the linear term into the square. Restore the constant at the end.',['x² − 6x + 5','x² − 2·3x + 5','(x − 3)² − 3² + 5']);break;
 case 22:square('Fill the missing corner','Split bx between two strips, each of width b/2. What area fills the corner?',3,1.6);break;
 case 23:{tag('Trace the vertex','As b varies, the moving parabola leaves a trail of its lowest points.','locus');let {plot,dot}=axis(-4,4,-8,5),h=3*u;plot(x=>sq(x-h)+2-h*h);plot(x=>2-x*x,B,-3,h,4);dot(h,2-h*h,C);guide('c = 2    ·    b = '+f(-2*h));break}
 case 31:{tag('Colliding roots','Watch the two dots merge and disappear as the vertex rises.','merge');let {plot,dot}=axis(-3,5,-5,5),k=-4+6*e;plot(x=>sq(x-1)+k);if(k<=0)for(let d of [-1,1])dot(1+d*sqrt(-k),0,C);guide('k = '+f(k));break}
 case 32:track('A symmetric gap','Each root is √2 from the axis. Compare the entire span.',-2,4,[[1-sqrt(2),'Left root'],[1,'Axis'],[1+sqrt(2),'Right root']],[[1,1-sqrt(2),A],[1,1+sqrt(2),B]]);break;
 case 33:bars('Signs in the vertex formula','For a negative leading coefficient, compare the signs of −Δ and 4a before dividing.',[-4,-8],['−Δ','4a']);break;
 case 34:machine('Reverse the root spacing','The axis is x = 1. Subtract the square of half the gap from 1.',['Gap 3','÷ 2','square','1 − □']);break;
 case 41:parab('Closing gap','The two heights agree at contact. Compare neighbouring inputs.',sq,[-3,2,-4,6],-2+2*e,x=>-2*x-1);break;
 case 42:flow('The contact test','A tangent gives a repeated solution of the intersection equation.',['x² = mx + n','x² − mx − n = 0','Δ = (−m)² − 4(1)(−n)']);break;
 case 43:{tag('Pivot about a fixed point','Two opposite slopes give symmetric points of contact.','pivot');let {plot,dot}=axis(-4,4,-5,9),m=4*e;plot(sq);plot(x=>m*x-4,B);plot(x=>-m*x-4,C);dot(0,-4);guide('Intercept fixed at −4');break}
 case 44:{tag('The leftover square','For 0 < t < x, remove two strips of width t. The corner was removed twice, so restore it once.','cut');R(175,58,210,210,A,0,.32);R(315,58,70,210*cl(3*e),F,0);R(175,198,210*cl(3*e-1),70,F,0);R(315,198,70,70,C,0,.5*cl(3*e-1)*(1-cl(3*e-2)));T(245,132,'?');if(e<.95)T(350,231,'t²',B);T(245,295,'x − t');T(350,295,'t');guide('x² − 2tx + t²');break}
 case 51:{tag('Halfway to the line','The vertex stays midway between the focus and its foot on the directrix.','bisect');let y=40+80*e;L(280,170-y,280,170+y);L(86,170+y,474,170+y,C,3);O(280,170-y,A);O(280,170,B);T(320,170-y,'F');T(340,173,'Vertex');T(416,160+y,'Directrix',C);break}
 case 52:triangle('Build the focal triangle','For x = 2 and p = 1.5, the legs have lengths |x| and |y − p|. Compare the hypotenuse with y + p.',2,1.5-4/6);break;
 case 53:bars('Compare the two heights','The same input x = 2 is used for both focal lengths.',[2,.5],['p = 0.5','p = 2']);break;
 case 54:{tag('Extend the focal chord','The horizontal chord passes through the focus and ends where the curve reaches height p.','chord');let {plot,dot,seg}=axis(-4,4,-1,3,true);plot(x=>x*x/6);seg(-3*e,1.5,3*e,1.5,C,4);dot(0,1.5);guide('p = 1.5');break}
 case 61:shape('Double the half-width','The base extends u on both sides. The arch determines the height.',3,6.75,'u = 1.5');break;
 case 62:{tag('Scan candidate windows','This graph shows area against half-width. Adjust u on the original model to submit your choice.','scan');let {plot,dot,seg}=axis(0,3,0,24),x=nearest(e*60)/20,F=x=>18*x-2*x**3;plot(F);seg(x,0,x,F(x),C);dot(x,F(x));guide('u = '+f(x)+'    ·    A ≈ '+f(F(x)));break}
 case 63:plot('Track the area derivative','Where the slope changes from positive to negative, area stops increasing.',[0,3,-40,20],x=>18-6*x*x,x=>0);break;
 case 64:flow('Certify the maximum','Inspect the sign of each factor. Can the last factor ever vanish on [0, 3]?',['r = √3','(u − r)² ≥ 0','u + 2r > 0','Deficit = 2(u − r)²(u + 2r)']);break;
 case 71:plot('Read the discriminant','Locate both crossings, then follow where the graph lies above the axis.',[-3,4,-4,12],x=>(x+1)*(x-2));break;
 case 72:track('A counterexample','The two roots lie on the same side of zero. Check their sum as well as their product.',-4,2,[[(-3-sqrt(7))/2,'First'],[(-3+sqrt(7))/2,'Second']],[[(-3-sqrt(7))/2,(-3+sqrt(7))/2,C]]);break;
 case 74:machine('Move the origin','Shift the roots by one, then apply the positive-root test to the new equation.',['x = z + 1','sum 2k − 2','product 3 − k','Δ > 0']);break
 }
 return result()
 }
 const i=a,k=a+1,g=i-4,m=i%2?2:1,s=i%2?-1:1,b=i%3-1,sub=a*10+j;
 const table=(name,note,headers,rows)=>{
 tag(name,note,'table');let w=492/headers.length,H=min(54,222/rows.length);
 headers.forEach((x,i)=>T(34+w*(i+.5),55,x,A,min(17,w*1.45/String(x).length)));
 rows.forEach((row,l)=>{let v=cl(e*rows.length-l+.15),y=78+l*H;R(34,y,492,H-5,F);R(34,y,492*v,H-5,l%2?A:B,5,.11);row.forEach((x,i)=>T(34+w*(i+.5),y+H*.58,x,v>.5?I:M,min(17,w*1.48/max(1,String(x).length))))})},
 vector=(name,note,X,V,flip=false)=>{
 tag(name,note,'vector');let extent=max(4,abs(X),abs(V)),c=axis(-extent,extent,-extent,extent,true);c.seg(0,0,X,V,A,3);let x=flip?X:X*e,y=flip?V*(1-2*e):V*e;
 c.seg(0,0,x,0,B,4);c.seg(x,0,x,y,C,4);c.dot(x,y,C);guide('('+f(x)+', '+f(y)+')')},
 cubic=x=>x**3-3*x;
 if(n===2){
 const title=['Evaluate a product','Choose a scale','Touch or cross','A flat crossing','Read the coefficients','Trace a tangent','Move the level','Recover the rule'][i];
 switch(sub){
 case 1:machine('Three factors','Substitute x = 2 into each factor.',['2 + 2','× (2 − 1)','× (2 + 1)']);break;
 case 2:track('Signs between roots','Test one point in each region. The dotted positions are the zeros.',-3,3,[[-2,'−2'],[1,'1'],[2,'2']],[],3*u);break;
 case 3:{tag('Merge two zeros','Follow the two roots converging to the same input.','merge');let {plot,dot}=axis(-3,3,-5,6),r=2-e;plot(x=>(x+2)*(x-1)*(x-r));[-2,1,r].forEach(x=>dot(x,0));guide('r = '+f(r));break}
 case 4:{tag('Change r, keep x fixed','Follow the moving zero and the fixed point at x = 1. Which factor vanishes for every r?','pin');let c=axis(-3,4,-12,12),r=3*u;c.plot(z=>(z+2)*(z-1)*(z-r));c.dot(r,0,C);c.dot(1,0,B);guide('r = '+f(r)+'    ·    P(1) = 3 × 0 × (1 − r)');break}
 case 11:flow('Distribute the scale','Track the degree of each term.',['2x(x² − 4)','2x · x² − 2x · 4','2x³ − (2 · 4)x']);break;
 case 12:{tag('Reflect the graph','The zeros stay fixed while the scale passes through zero.','flip');let {plot}=axis(-3,3,-6,6);plot(x=>x*(x*x-4),M);plot(x=>-u*x*(x*x-4),B);guide('a = '+f(-u));break}
 case 13:bars('Collapse the coefficients','As a approaches zero watch the cubic and linear coefficients.',[1-e,-4*(1-e)],['x³','x']);break;
 case 14:machine('Reconstruct the scale','Use the value at 3 to determine a before moving to −1.',['P(3) = 30','÷ (3 × 5)','× (−1)(−3)']);break;
 case 21:track('Inspect both sides','The squared factor stays positive away from the zero. Inspect x − 1.',-4,2,[[-2,'Double'],[1,'Simple']],[], -2+.8*u);break;
 case 22:plot('Magnify the contact','Watch the heights immediately on each side of 2.',[1.5,2.5,-.1,.4],x=>sq(x-2)*(x-1));break;
 case 23:bars('Test opposite signs','Compare −r² at opposite r values.',[-4,-1,0,-1,-4],['−2','−1','0','1','2']);break;
 case 31:machine('Cube a displacement','Translate first. Then use the signed displacement three times.',['1.5','−1','cube']);break;
 case 32:plot('Two types of flat point','Compare the signed cube and the square across x = 1.',[0,2,-1,1],x=>(x-1)**3,x=>sq(x-1));break;
 case 33:square('Select two x factors','In three brackets (x + 1), choose which two supply x. Count the possible pairs.',2,1);break;
 case 34:flow('Successive derivatives','Stop at the first expression that does not vanish at x = r.',['(x − r)³','3(x − r)²','6(x − r)','6']);break;
 case 41:bars('Pairwise products','Add the three signed contributions to the linear coefficient.',[-6,2,-3],['−2 × 3','−2 × −1','3 × −1']);break;
 case 42:machine('Constant term','Use the negative product of the roots.',['12','÷ (−2 × 3)','negate']);break;
 case 43:plot('Compare coefficients','Do both coefficient traces reach zero at the same input?',[-3,8,-10,6],x=>-1-x,x=>x-6);break;
 case 44:shape('Square each root','With sum zero, square the three magnitudes 2, 3 and 1 and add the areas.',3,3,'Largest square · 3 by 3');break;
 case 51:plot('Flat contact','Read the height at the left turning point.',[-2,2,-3,3],cubic,x=>2,-2+e);break;
 case 52:track('Count multiplicity','Two roots of the difference coincide at the point of contact. All three sum to zero.',-3,3,[[1,'Double']],[],1-3*e);break;
 case 53:machine('Sum of intersections','The difference from a line still has no quadratic term.',['t = 1/2','× 2','negate']);break;
 case 54:flow('Subtract the tangent','A triple root represents a single point of intersection.',['P(x) = x³ − 3x','T(x) = −3x','P(x) − T(x) = x³']);break;
 case 61:track('Locate the zeros','Separate the factor x from x² − 3.',-3,3,[[-sqrt(3),'−√3'],[0,'0'],[sqrt(3),'√3']],[],3*u);break;
 case 62:plot('Count distinct contacts','A line can touch once and cut elsewhere.',[-2.5,2.5,-4,4],cubic,x=>-2);break;
 case 63:bars('Bracket the solution','Compare sampled heights with the dashed level 3.',[-2,2,18],['P(1)','P(2)','P(3)'],3);break;
 case 64:flow('Three monotone branches','A common height must be inside both turning levels.',['Left peak = 2','Right trough = −2','Exclude tangencies']);break;
 case 71:machine('Evaluate in factored form','Use the repeated root 1 and remaining root −2.',['−3 − 1','square','× (−3 + 2)']);break;
 case 72:plot('Where does it touch?','Locate the repeated root of the shifted cubic.',[-3,3,-5,5],x=>cubic(x)-2);break;
 case 73:track('Translate vertically','Move both critical heights together. Retain a positive peak and a negative trough.',-4,4,[[-2,'Lower'],[2,'Upper']],[],nearest(4*u));break
 }
 return result()
 }
 if(q.pascal)return routeFilm(q.pascal,{e,tag,guide,axis,arr,L,R,O,T,A,B,C,M,I,F,G,track,machine,flow,bars,stairs,table,shape,result});
 if(n===3){let r=[-3,-2,-1,0,1,2,3,1][i],d=[1,2,3,-3,-2,-1,0,3][i],l=min(r,d),h=max(r,d);
 if(j===1){let z=arr(h-l-1,t=>l+t+1);bars('Test the interior integers','Inspect the sign of each quotient between the two critical inputs.',z.map(t=>(t-r)/(t-d)),z.map(t=>'x = '+t))}
 if(j===2)track('Decide the endpoints','Solid marks a zero. The open point remains excluded.',-4,4,[[r,'Zero'],[d,'Pole',C,true]],[[l,h]]);
 if(j===3)table('Sign sweep','Combine signs of numerator and denominator. Ignore the two boundaries.',['Input','x − zero','x − pole'],[-4,(l+h)/2,4].map(t=>[t,t>r?'+':'−',t>d?'+':'−']));
 if(j===4)flow('Clear the fraction','Keep the pole excluded while solving.',['(x'+sign(-r)+') / (x'+sign(-d)+') = 2','x'+sign(-r)+' = 2x'+sign(-2*d),'Collect the x terms'])
 }
 if(n===4){let r=[2,3,1,4,3,2,4,1][i],l=g-r,h=g+r;
 if(j===1)track('Walk left','Move the radius in the negative direction.',-8,8,[[g,'Centre']],[[g,l]]);
 if(j===2){tag('Strict endpoints','Open circles mean equality is excluded.','band');let X=x=>280+26*x;L(50,165,510,165);L(X(g-r*e),165,X(g+r*e),165,B,7);for(let z of [l,h]){O(X(z),165,C,9,true);T(X(z),208,z)}T(X(g),123,'Centre '+g)}
 if(j===3){tag('Count the exterior','Each dot represents one integer. Endpoints count toward the exterior.','dots');arr(17,j=>{let x=j-8;O(60+j*27,156,j<=16*e&&abs(x-g)>=r?B:'axis',7);T(60+j*27,194,x,I,14)});guide('Distance at least '+r)}
 if(j===4){let x=g+(r+1)*u;bars('A moving detour','Compare the two distances as the point passes between the endpoints.',[abs(x-l),abs(x-h)],['Left distance','Right distance'])}
 }
 if(n===5){let b=i%2?3:2,h=i%4+1,x=i-3,c=2*h-x;
 if(j===1)machine('Cancel common powers','Compare exponents after converting both bases.',['x = '+(x+2),'add '+c,'subtract '+2*h,'base '+b]);
 if(j===2)plot('Which exponent leads?','For base above one, the greater exponent gives the greater value.',[x-3,x+3,2*h-4,2*h+4],t=>t+c,t=>2*h);
 if(j===3)track('Reflect the exponent','Reciprocating the target negates its exponent.',-9,9,[[2*h,'Original'],[-2*h,'Reciprocal']],[],2*h*(1-2*e));
 if(j===4)flow('Square the entire side','Double the entire exponent, including its constant.',['('+b+'^(x'+sign(c)+'))²','2(x'+sign(c)+') = '+2*h,'x'+sign(c)+' = '+h])
 }
 if(n===6){let d=i%2?3:1,l=g-d;
 if(j===1)track('Intersect the domains','Both arguments must lie strictly above zero.',l-1,g+4,[[l,'Weaker',A,true],[g,'Stricter',B,true]],[[l,g+4,A],[g,g+4,B]]);
 if(j===2)bars('Before combining','Inspect each argument separately, even if their product is positive.',[-d-1,-1,d+1],['First','Second','Product']);
 if(j===3)machine('Increase one log unit','Each additional unit doubles the required product.',['log₂ = '+Math.log2(d+1),'add 1','raise 2 to power']);
 if(j===4)plot('Check both signs','Absolute values permit a negative product too. The horizontal axis is the first argument. Compare the minimum with the negative level.',[-d-2,2,-d-2,d+2],x=>x*(x+d),x=>-(d+1))
 }
 if(n===7){let h=i+2;
 if(j===1)square('Measure the loss','The missing corner has side equal to the deviation from the mean.',h,2);
 if(j===2)plot('Track the deficit','Compare the area with its horizontal upper bound.',[0,h*2,0,h*h+1],x=>x*(2*h-x),()=>h*h);
 if(j===3){let w=h*(.5+e);shape('Keep the product fixed','As the shape changes, compare the sum of its two sides.',w,h*h/w,'Area = '+h*h)}
 }
 if(n===8){
 if(j===1)track('Reflect the roots','Each root is two units from the vertex.',g-4,g+4,[[g,'Axis']],[[g,g-2,A],[g,g+2,B]]);
 if(j===2)plot('Move into the forbidden side','Compare the horizontal level with the turning height.',[g-3,g+3,b-5,b+5],x=>s*sq(x-g)+b,x=>b-s*3*e);
 if(j===3)machine('Recover the level','Use half the separation as the distance from the axis.',['6','halve','square','× '+s,'add '+b]);
 if(j===4)flow('Multiply symmetric roots','The cross terms cancel.',['Roots '+g+' ± d','Product = '+g*g+' − d²','Compare with '+(g*g-1)])
 }
 if(n===9){let l=[2,3,2,3,2,1,3,2][i],r=[1,1,-1,-1,2,-2,0,-2][i],S=n=>l**n+r**n;
 if(j===1)bars('Remove the cross terms','The square of the sum contains two copies of ab.',[S(1)**2,-2*l*r],['s²','−2p']);
 if(j===2)flow('Expand two factors','Track the linear and constant terms separately.',['(x − a)(x − b)','x² − ax − bx + ab','Group by degree']);
 if(j===3)machine('Square the squared roots','The new sum is S₂ and the new product is p².',['S₂ = '+S(2),'square','subtract '+2*(l*r)**2]);
 if(j===4)stairs('The recurrence ladder','Use the final two visible sums to predict the next one.',arr(5,S))
 }
 if(n===10){let c=i%4+1;
 if(j===1)plot('Slide toward equality','The squared displacement reaches zero at the vertex.',[g-3,g+3,0,c+10],x=>m*sq(x-g)+c,()=>c,g-2+2*e);
 if(j===2)bars('Check the worst point','The required lower bound is compared with the minimum attained.',[c,c+1],['Minimum','Proposed K']);
 if(j===3)track('Restrict the domain','The nearest allowed position to the vertex gives the new minimum.',g-3,g+6,[[g,'Vertex'],[g+2,'First allowed']],[[g+2,g+6]]);
 if(j===4)flow('Shift the origin','Use u for displacement from the vertex.',['K = '+(c-1),m+'u² + 1 = 0','Δ = 0² − 4 × '+m+' × 1'])
 }
 if(n===11){
 if(j===1)machine('Reverse the slope','For a parabola y = x², the tangent slope is twice its contact input.',['Slope '+2*g,'divide by 2','contact x']);
 if(j===2)plot('Plot the difference','A crossing requires the difference to reach zero.',[g-3,g+3,-1,10],x=>sq(x-g)+1);
 if(j===3)track('The left crossing','Measure from the midpoint toward smaller x.',g-4,g+4,[[g,'Midpoint']],[[g,g-2]]);
 if(j===4)flow('Recover the intercept','Square half the horizontal separation.',['Half-gap = 6/2','(x'+sign(-g)+')² = c + '+g*g,'9 = c + '+g*g])
 }
 if(n===12){let r=i%4+2,c=i<4?i+1:3-i;
 if(j===1)machine('Translate before stretching','Read B from the inside out.',['2','square','add '+c,'× '+r]);
 if(j===2)bars('Compare vertex heights','The common quadratic term cancels at every input.',[c,r*c],['A at 0','B at 0']);
 if(j===3)shape('Distribute the stretch','A stretch gives this many copies of the shift. Retain its original sign.',r,abs(c),'Signed shift per copy = '+c);
 if(j===4)flow('Cancel the shared term','Track only the constant terms after subtracting.',['B = '+r+'(49'+sign(c)+')','A = '+r+' × 49'+sign(c),'B − A = '+r+' × ('+c+') − ('+c+')'])
 }
 if(n===13){
 if(j===1)track('Project the output interval','The lowest output of the original becomes the first input of the inverse.',b-2,b+6,[[b,'Minimum']],[[b,b+6]]);
 if(j===2)plot('Keep one branch','Inspect the allowed side of the vertex.',[g-3,g+3,b-1,b+8],x=>s*(x-g)>=0?sq(x-g)+b:NaN,undefined,g+s*e*3);
 if(j===3)machine('Reverse the operations','Choose the sign for the retained branch.',['y = '+(b+9),'− ('+b+')','√','× '+s,'add '+g]);
 if(j===4)bars('Different inputs, same height','The inverse must return an input on the selected branch.',[b+1,b+1],['x = '+(g-1),'x = '+(g+1)])
 }
 if(n===14){let h=g+m*m;
 if(j===1)track('Keep the endpoint','The radical permits zero. Exclude the separate denominator zero.',g-2,h+3,[[g,'Start'],[h,'Pole',C,true]],[[g,h],[h,h+3]]);
 if(j===2)plot('Sign of the denominator','A positive numerator means the sign follows this curve.',[g,g+16,-3,5],x=>sqrt(x-g)-m);
 if(j===3)machine('Final calculation from one','Undo the reciprocal, subtraction and root in reverse order.',['1','reciprocal','add '+m,'square','add '+g]);
 if(j===4)stairs('Approach the pole','The inner input increases from zero toward the pole. Track the reciprocal.',[0,.25,.5,.75,.875].map(w=>1/(m*w-m)))
 }
 if(n===15){let h=g-2*s,d=-s;
 if(j===1)machine('Locate a surviving zero','After cancellation, solve only the denominator that remains.',['Cancel','x'+sign(-h)+' = 0','isolate x']);
 if(j===2){tag('Zoom into the gap','A finite approach from both sides does not restore the missing input.','hole');let {plot,dot}=axis(g-1,g+1,-.5,1.5),F=x=>1+d/(x-h);plot(F);for(let z of [-1,1]){let x=g+z*(1-.97*e);dot(x,F(x))}dot(g,F(g),C,6,true);guide('Excluded input '+g)}
 if(j===3)table('Numerical microscope','Inspect both sides of the hole.',['x','Reduced value'],[-.2,-.01,.01,.2].map(z=>[f(g+z),f(1+d/(g+z-h))]));
 if(j===4)track('Missing output levels','Separate the horizontal asymptote from the height lost at the hole.',-1,3,[[.5,'Hole',C,true],[1,'Asymptote',A,true]],[],.5+.5*e)
 }
 if(n===16){let h=i+2;
 if(j===1)machine('Double the benchmark','The power law receives a factor 2ᵖ.',['2^'+h,'× 2^'+m,'new output']);
 if(j===2)bars('Compare log heights','A larger base-2 logarithm implies a larger positive value.',[2*h,h+m],['Exponential','Power']);
 if(j===3)flow('Divide powers','Subtract the exponents when dividing.',['2^'+2*h+' ÷ 2^'+(h+m),'Exponent = '+2*h+' − '+(h+m),'Return to base 2']);
 if(j===4)plot('Log-scale separation','Track the vertical distance as the input quadruples.',[h,4*h,0,4*h+2],x=>x,x=>h+m*Math.log2(x/h))
 }
 if(n===17){let r=2*g+(1-i%2);
 if(j===1){tag('Who owns the endpoint?','Open means excluded. The filled point determines the function value.','endpoint');let {plot,dot}=axis(g-1,g+1,g*g-10,g*g+12);plot(t=>t<=g?t*t:NaN);plot(t=>t>g?r*(t-g)+g*g+3*e:NaN,B);dot(g,g*g,A);dot(g,g*g+3*e,B,7,true);guide('Join at x = '+g)}
 if(j===2)bars('Compare one-sided slopes','A continuous graph can still have unequal slopes.',[2*g,r],['Left slope','Right slope']);
 if(j===3)machine('Set the lower height','The right limit is four below the left value.',['Height '+g*g,'− 4','− ('+r*g+')']);
 if(j===4)flow('Fit the tangent','Use slope twice the contact input.',['Point ('+g+', '+g*g+')','Slope = '+2*g,'Intercept = height − slope × input'])
 }
 if(n===18){let r=[2,-1,-2,.5,-1,2,-.5,-1][i],F=x=>g+r*(x-g);
 if(j===1)machine('Undo a linear map','Subtract the intercept before dividing by slope.',['y = '+(g+1),'− ('+f(g*(1-r))+')','÷ '+r]);
 if(j===2)plot('Reflection test','Compare f and its inverse. Coincident lines have identical outputs.',[g-3,g+3,g-3,g+3,true],F,x=>g+(x-g)/r);
 if(j===3)stairs('Follow two updates','Each new height becomes the next input.',[g+2,F(g+2),F(F(g+2))]);
 if(j===4)track('Look for a two-cycle','Only a nonzero displacement that returns after two steps qualifies.',g-4,g+4,[[g,'Fixed']],[[g+1,F(g+1),A],[F(g+1),F(F(g+1)),B]])
 }
 if(n===19){let r=[.5,-.5,1.5,-1,0,-1.5,.25,-.25][i];
 if(j===1)track('Move from the fixed point','The starting displacement is four. Multiply by the signed rate.',g-7,g+7,[[g,'Fixed'],[g+4,'Start']],[[g+4,g+4*r]]);
 if(j===2)stairs('Growth of deviations','The height records absolute distance from equilibrium.',arr(6,k=>abs(r)**k));
 if(j===3)machine('Compose twice','Start with the signed error and restore the centre last.',['−2','× '+r,'× '+r,'add '+g]);
 if(j===4)bars('Four-step change','Compare the errors at successive generations.',arr(5,k=>4*abs(r)**k),[],null,true)
 }
 if(n===20){let r=i%3+1,h=i+2,d=[1,-2,3,-1,2,-3,4,-4][i];
 if(j===1)bars('Observe the signed residual','Subtract the predicted value from the observation.',[3*r+h+d,3*r+h],['Observed','Predicted']);
 if(j===2)plot('Scan the loss curve','Lower points represent smaller sums of squared errors.',[h-2,h+2,0,52],x=>3*sq(x-h)+sq(h+d-x),undefined,h+d*e/4);
 if(j===3)machine('Extend the trend','A forecast outside the sample assumes a stable slope.',['x = 10','× '+r,'add '+f(h+d/4)]);
 if(j===4){tag('Remove and refit','The last observation disappears. The other three residuals shrink as the intercept returns to its original value. Add the initial square areas.','residuals');let q=abs(d)/4,w=60*(1-cl(2*e-1)),v=e<.5?180:0;for(let z=0;z<3;z++)R(65+80*z,258-w,w,w,A,1,.55);R(326,258-v,v,v,C,1,.55*(1-cl(2*e)));L(52,258,510,258,M);T(177,299,'3 × ('+f(q*(1-cl(2*e-1)))+')²');T(411,299,e<.5?'('+f(3*q)+')²':'removed');guide('Residual squares · initial fit → refit')}
 }
 if(n>=3&&n<=20)return result()
 if(n===22){
 let r=i%4+1,H=i<4?4:8,d=i-3,h=x+H/4,F=z=>d+r*sin((z-x)*2*PI/H)
 if(j===1)bars('Measure both excursions','The middle line is the reference. Count one amplitude on each side.',[d-r,d,d+r],['low','middle','high'],d)
 if(j===2)plot('Slide a duplicate','Watch for the first full overlap after the shift begins.',[0,H*2,d-r-1,d+r+1],F,z=>F(z-H*e),h)
 if(j===3)track('Half a cycle later','The highest and lowest points are separated by half a period.',0,H*2,[[h,'peak'],[h+H/2,'low',B]],[[h,h+H/2]],h+e*H/2)
 if(j===4)orbit('Change the starting phase','A cosine starts at its peak. Convert the extra quarter-turn to time and wrap at one period.',360*h/H,360*x/H)
 }
 if(n===23){
 let h=i+2,r=2*h,d=h*sqrt(3),a=h+1
 if(j===1)track('Two intersection window','The lower endpoint gives tangency. At the upper endpoint one vertex collapses.',0,r+1,[[h,'height',A,true],[r,'side b',B,true]],[[h,r]],h+(r-h)*e)
 if(j===2){tag('The vanishing vertex','Watch the left intersection approach the origin as the radius reaches b.');let c=axis(-2,4*h,-h,3*h,true),w=sqrt(sq(h+h*e)-h*h);c.seg(0,0,d,h,A);c.seg(0,0,4*h,0,M);for(let z of [d-w,d+w]){c.seg(d,h,z,0,B);c.dot(z,0)}guide('BC = '+f(h+h*e))}
 if(j===3)triangle('Bisect the isosceles base','The altitude splits the isosceles triangle into congruent right triangles. Compare the two base angles.',d,h)
 if(j===4)chord('Span between solutions','The circle radius is '+a+'. Its centre is '+h+' above the ray. Double the half-chord before squaring.',a,2*Math.acos(h/a)/D)
 }
 if(n===24){
 let r=[30,45,60,90,120,150,210,315][i]
 if(j===1)orbit('Project the final arrow','Read the first coordinate after the second turn.',r+x,r)
 if(j===2){tag('Two vertical contributions','Rotate the horizontal and vertical parts separately, then add their signed heights.');let c=axis(-1.3,1.3,-1.3,1.3,true),h=x*e*D,l=cos(r*D)*cos(h),v=cos(r*D)*sin(h);c.seg(0,0,l,v,A,5);c.seg(l,v,cos(r*D+h),sin(r*D+h),B,5);c.dot(cos(r*D+h),sin(r*D+h));guide('β = '+f(x*e)+'°')}
 if(j===3)machine('Replace a turn','Keep track of signs as the second rotation is reversed.',[r+x+'°','undo '+x+'°','add '+r+'°'])
 }
 if(n===25){
 let [a,b]=[[3,4],[4,3],[5,12],[-3,4],[4,-3],[-5,-12],[8,15],[7,24]][i]
 if(j===1)bars('Sample at zero','One of the two components disappears at the origin.',[a*0,b],['a sin 0°','b cos 0°'])
 if(j===2)vector('Locate the phase','The coefficients are the components of a vector of length R.',a,b)
 if(j===3)plot('Sweep the range','Compare the largest and smallest heights over a whole turn.',[0,360,-x,x],z=>a*sin(D*z)+b*cos(D*z))
 }
 if(n===26){
 let c=[0,.5,1,-.5,-1,0,.5,1][i],h=90*k
 if(j===1)plot('Count level hits','Include the starting point. Stop just before the right boundary.',[0,h,-1.2,1.2],x=>sin(x*D),()=>c,e*(h-.01))
 if(j===2)orbit('Inspect the boundary','Compare the final vertical coordinate with '+c+'.',h,h-90)
 if(j===3){let roots=arr(360,j=>h+1+j).filter(x=>abs(sin(x*D)-c)<1e-6);track('One extra revolution','Only hits strictly after the old endpoint count.',h,h+360,roots.map(x=>[x,x+'°']),[[h,h+360]],h+360*e)}
 }
 if(n===27){
 let r=i+2,h=[60,90,120,180][i%4]
 if(j===1)triangle('Split the chord','The hypotenuse is the radius. The vertical leg is the distance to the chord.',r*sin(h*D/2),zero(r*cos(h*D/2)))
 if(j===2)chord('Cut out the triangle','Remove the triangle from the sector. Use radians for the sector formula.',r,h,true)
 if(j===3){tag('Unroll the arc','Arc length is radius times the angle in radians.');arc(140,165,89,0,360,G);arc(140,165,89,h*e,h,A,6);L(250,254,250+h*D*89*e,254,B,6);guide('Radius '+r+'   ·   '+f(h*e)+'° straightened')}
 }
 if(n===28){
 let r=i+3,d=i%3+1
 if(j===1)split('Partition the diameter','Multiply the near and far pieces.',2*r,r-d)
 if(j===2){tag('Turn through P','Read the two lengths together. What stays fixed as one grows?');let h=PI*e,l=d*cos(h),w=sqrt(r*r-d*d+l*l),s=113/r;arc(280,173,113,0,360,M);for(let v of [-l-w,w-l])L(280+s*d,173,280+s*(d+v*cos(h)),173-s*v*sin(h),v<0?A:B,5);O(280+s*d,173,C);guide(f(w+l)+' × '+f(w-l))}
 if(j===3)triangle('Shortest half-span','The shortest chord is perpendicular to OP. Double its half-length, then square.',d,sqrt(r*r-d*d))
 }
 if(n===29){
 let h=i>>1,r=i%2?4:3,d=h===2?5:r
 if(j===1)shape('Square the full separation','The two endpoints lie on opposite sides of zero, each '+d+' units away.',2*d,2*d,'Area represents distance squared')
 if(j===2){tag('Trace the distance rule','Compare the purple and teal lengths. Test equality, their sum and their difference.');let c=axis(-8,8,-6,6,true),F=t=>[[0,5*(2*t-1)],[5*cos(2*PI*t),sqrt(25-r*r)*sin(2*PI*t)],[r*Math.cosh(2*t-1),sqrt(25-r*r)*Math.sinh(2*t-1)],[12*t-6,sq(12*t-6)/(4*r)]][h],[X,V]=F(e);path(t=>[c.X(F(t)[0]),c.V(F(t)[1])],M);if(h===3)c.seg(-8,-r,8,-r,M);c.seg(X,V,h===3?0:-d,h===3?r:0,A,4);c.seg(X,V,h===3?X:d,h===3?-r:0,B,4);c.dot(X,V,C);guide('P = ('+f(X)+', '+f(V)+')')}
 if(j===3)track('From the origin','Measure along the relevant symmetry axis.',-5,5,[[0,'O'],[r,['G','G','vertex','focus'][h],B]],[[0,r]],r*e)
 }
 if(n===30){
 let d=i<4?5:6,b=d-x
 if(j===1)triangle('Unfold the route','The reflected endpoint lies below the floor. Add the two heights.',d,x+b)
 if(j===2){tag('Equal paths from the floor','The floor is the perpendicular bisector of the vertical segment joining B and its image.');let c=axis(-1,7,-5,5,true);for(let t of [b,-b]){c.seg(e*d,0,d,t,t>0?A:B,3);c.dot(d,t)}c.dot(e*d,0,C);guide('P = ('+f(e*d)+', 0)')}
 if(j===3)split('Stretch the floor','The heights still divide the route in the same ratio.',2*d,2*x)
 }
 if(n===31){
 let r=[.5,-.5,.75,-.75,1,-1,2,-2][i],U=z=>2*r**z,tot=0
 if(j===1)machine('Three multiplications','The starting term is indexed zero.',['2',...arr(3,()=> '× '+r)])
 if(j===2)stairs('Follow the running totals','Look for settling, oscillation or growth.',arr(9,z=>tot+=U(z)),abs(r)<1?2/(1-r):null)
 if(j===3)bars('Terms left after subtraction','Cancel the shared terms through index two.',[U(3),U(4)],['a₃','a₄'])
 }
 if(n===32){
 let h=i<4?100:500,r=[0,.05,.1,.2][i%4],d=i<4?50:-50,v=h*(1+r)+d
 if(j===1)machine('Close the first period','Apply interest before the cash flow.',[h,'× '+f(1+r),d>0?'+50':'−50'])
 if(j===2)bars('Net change','Compare the heights using the opening balance as a reference.',[h,v],['opening','closing'],h)
 if(j===3)table('Carry forward','Use the first close as the next opening balance.',['period','open','interest','flow'],[[1,h,f(h*r),d],[2,f(v),f(v*r),d]])
 }
 if(n===33){
 let h=[1,2,-1,3,-2,1,-1,2][i],F=x=>h*x*x+g*x+2*i+1
 if(j===1)bars('Successive changes','Subtract the first jump from the second.',[F(1)-F(0),F(2)-F(1)],['Δu₀','Δu₁'])
 if(j===2)flow('Isolate the leading term','The linear part disappears on taking differences twice.',['an² + bn + c','a(2n + 1) + b','2a = '+2*h])
 if(j===3)stairs('Extend the sequence','Compare the final jump with the one before it.',arr(4,F))
 }
 if(n===34){
 let H=i+2,F=z=>H-1+H/z
 if(j===1)machine('First substitution','The input goes in the denominator.',['1',H+' ÷ input','add '+(H-1)])
 if(j===2)flow('Freeze an iteration','At a fixed point the next and current values agree.',['xₙ₊₁ = '+(H-1)+' + '+H+'/xₙ','L = '+(H-1)+' + '+H+'/L','L² = '+(H-1)+'L + '+H])
 if(j===3)plot('Cross the diagonal','Read the positive intersection with the identity line.',[.5,2*H,0,2*H],F,z=>z,H**e)
 }
 if(n===35){
 let w=i%4+2,h=i<4?2:3
 if(j===1)machine('Choose slots','Select the positions occupied by upward moves.',[w+' right',h+' up',w+h+' slots'])
 if(j===2)table('Trace the final move','Every route arrives from exactly one of these neighbours.',['move','from','to'],[['up',[w,h-1],[w,h]],['right',[w-1,h],[w,h]]])
 if(j===3){tag('Pass through the checkpoint','Count paths on each side of the red point and multiply.');let c=axis(0,w,0,h,true);for(let x=0;x<=w;x++)for(let y=0;y<=h;y++)c.dot(x,y,M,4);let route=[[0,0],[1,0],[1,1],...arr(w-1,z=>[z+2,1]),...arr(h-1,z=>[w,z+2])];route.slice(1).forEach(([x,y],j)=>{let [a,b]=route[j],t=cl(e*(w+h)-j);c.seg(a,b,a+t*(x-a),b+t*(y-b),j<2?A:B,4)});c.dot(1,1,C);guide('One possible route')}
 }
 if(n===36){
 let r=s*(.5+Math.floor(i/2)),c=r*(r-1)/2
 if(j===1)machine('Build the quadratic coefficient','Multiply two falling factors, then divide by 2!.',[r,'× ('+(r-1)+')','÷ 2'])
 if(j===2)plot('Zoom towards zero','Compare the exact curve with its quadratic approximation.',[-.4,.4,0,3],z=>(1+z)**r,z=>1+r*z+c*z*z,.35*(1-e))
 if(j===3)bars('Add three contributions','Substitute one half into each term.',[1,r/2,c/4],['constant','linear','quadratic'])
 }
 if(n===37){
 if(j===1)stairs('Accumulate three terms','Each additional term contributes less.',arr(4,z=>k*z/(z+1)))
 if(j===2)flow('Cancel the middle fractions','The negative term cancels the start of the next row.',['1/1 − 1/2','1/2 − 1/3','1/3 − 1/4','1/4 − 1/5'])
 if(j===3)bars('Cross a strict threshold','Equality is insufficient. Find the first bar below the line.',arr(5,z=>k/(4*k-1+z)),arr(5,z=>'n='+ (4*k-2+z)),.25)
 }
 if(n===38){
 let d=i%3+1
 if(j===1)machine('Test the first term','At n = 1 there are no increments.',[k,'+ 0 × '+d,'S₁'])
 if(j===2)table('Index the next term','Count gaps from the first term.',['index','gaps','term'],[[1,0,k],[2,1,k+d],['k','k − 1',k+' + '+d+'(k − 1)'],['k + 1','k',k+' + '+d+'k']])
 if(j===3)bars('Keep the last two','Subtracting S₃ removes the first three terms.',[k+3*d,k+4*d],['fourth','fifth'])
 }
 if(n===39){
 let F=[0,1,1];while(F.length<13)F.push(F.at(-1)+F.at(-2));let h=i+3
 if(j===1)bars('Add neighbouring lengths','Build the next side from these two lengths.',[F[h-1],F[h]],['previous','current'])
 if(j===2)flow('Rescale the rectangle','Divide both lengths by the old long side.',['short = a,   long = b','new ratio = (a + b)/b','1 + a/b','R = b/a'])
 if(j===3)shape('Fill the bounding rectangle','The squares cover the rectangle without overlap.',F[h+1],F[h],h+' square tiles')
 }
 if(n===40){
 let r=[.5,1,1.5,2,2.5,3,3.2,4][i],F=z=>r*z*(1-z)
 if(j===1)plot('Balance competing factors','The graph is symmetric about one half.',[0,1,0,r/3],F,null,e/2)
 if(j===2)flow('Keep the zero solution','Check whether the other candidate is distinct and in range.',['x = '+r+'x(1 − x)','x[1 − '+r+'(1 − x)] = 0','x = 0   or   1 − x = 1/'+r])
 if(j===3)machine('One population update','Multiply the starting fraction by its complement, then scale.',['3/4','× 1/4','× '+r])
 }
 if(n===42){
 let l=[-1,2,-2,0,1,-1,3,2][i],r=[1,2,1,-1,0,-1,-2,4][i]
 if(j===1)plot('Left secant slopes','The horizontal coordinate is h. Follow the limiting height as h approaches zero.',[-1,0,l-1,l+1],h=>h+l,null,-1+.999*e)
 if(j===2)bars('Compare the two limits','A derivative needs agreement on both sides.',[l,r],['left','right'])
 if(j===3)machine('A finite right step','The quadratic term contributes h to the secant slope.',['h = ½','h² ÷ h','add '+r])
 }
 if(n===43){
 if(j===1)machine('Differentiate at the centre','The shifted input vanishes here.',['x = '+g,'u = 0',s>0?'3u² − 3':'3 − 3u²'])
 if(j===2)plot('Inspect the sign of the slope','The sign between the two zeros controls monotonicity.',[g-2,g+2,-10,10],z=>3*s*(sq(z-g)-1),null,g+u)
 if(j===3)track('Find the upward sign change','The slope must change from negative to positive. The probe follows the derivative’s zeros.',g-2,g+2,[[g-1,'zero'],[g+1,'zero']],[[g-2,g-1,s>0?B:C],[g-1,g+1,s>0?C:B],[g+1,g+2,s>0?B:C]],g+2*u)
 }
 if(n===44){
 let h=[1,2,-1,3,-2,1,2,-3][i],d=i-3
 if(j===1)plot('Local rate against u','The graph shows dy/du. Stop at u(0).',[-5,5,-10,10],z=>2*z,null,-5+(5+d)*e)
 if(j===2)machine('Chain the local rates','Multiply the two rates to eliminate the intermediate unit.',['t','du/dt = '+h,'dy/du = 2u'])
 if(j===3)flow('Differentiate once more','The inner rate is constant, so only u changes.',['u = '+h+'t + ('+d+')','y′ = 2u × ('+h+')','y″ = 2 × ('+h+') × u′'])
 }
 if(j===4&&n>=24&&n<=44&&n!==41){
 const lines={
 24:['(1, 0) · (cos 90°, sin 90°)|1 × cos 90° + 0 × sin 90°','45° × n = 360°|n = 360° ÷ 45°','x² + y² = r²|r = 1','(x, y) → (−y, x)|x = 3, y = 5','120° = 180° − 60°|−2 cos 60°','150° − 120° = 30°|2 × sin 30°','210n = 360k|7n = 12k'],
 25:['R sin(x + φ)|R sin φ × cos x|Compare with 4 cos x','Period = 360°|720° ÷ 360°','(5, 12) → (10, 24)|R² = 10² + 24²','R² = 9 + 16|sin(x + φ) = 1','R sin(x + φ) = 0|x + φ = 180° × k','R² = 25 + 144|minimum = 14 − R','x = 0° → 15|x = 90° → 8|15² + 8²'],
 26:['x = 180°k|0 ≤ k ≤ 2','sin 30° = 1/2|180° − 30°','−90° ≤ x ≤ 90°|Check the right endpoint','reference angle = 30°|first negative quadrant → III','first low at 270°|add 360° until past 1080°','2x = 180°k|0 ≤ 2x < 720°','sin x = ±1/2|one reference angle in each quadrant'],
 27:['chord = 4 sin 30°|2 + 2 + chord','two perpendicular radii|½ × 3 × 3','half angle = 60°|4 cos 60°','maximum at θ = 180°|2r sin 90°','r → 3r|r² → (3r)²','inscribed angle × 2|central angle = 90°','major + minor = 360°|major + 120° = 360°'],
 28:['near + OP = r|near + 1 = 3','OP = 0|4² − 0²','2 × other = 16|other = 16 ÷ 2','radius ⟂ tangent|t² + 6² = 10²','external × whole = t²|4 × 9 = t²','xy = 25|x + y ≥ 2√(xy)|test x = y','r² − OP² = 65|OP² = 81 − 65'],
 29:['Δx = 3, Δy = 4|PF² = 3² + 4²','−4 + 3 and 4 + 3|take the midpoint','b² = 5² − 3²|full axis = 2b','PF + PG ≥ FG|place P between F and G','|PF − PG| ≤ FG|place P beyond G','PF − PG = 8|or PG − PF = 8','x² = 4cy|6² = 12y'],
 30:['B is at y = 4|its image is at y = −4','rise magnitude = 2 + 3|tan θ = 5/5','length falls up to x = 3|test the right endpoint','equal heights → equal runs|2x = 14','L → 3L|L² → (3L)²','x/15 = 2/(2 + 4)|x = 15 × 2/6','x = d/2|3/(3 + b) = 1/2'],
 31:['S = 2 + S/2|S(1 − 1/2) = 2','limit = 2/(1 + 1/2)|2, 1, 1.5, 1.25','S = a + ¾S|S/a = 1/(1 − ¾)','S₁ − S₀ = a₁|take the magnitude of 2 × (−¾)','index 0 through 99|100 × 2','2 − 2 + 2 − 2 + …|1002 terms in pairs','2 + 4 + … + 64|2(2⁶ − 1)'],
 32:['100 + 50n = 600|50n = 500','50 × 1.05 versus 50|extra = 50 × 0.05','1 → 1.1 → 1.1²|100(1.1² − 1)%','1.2B + 50 = 290|B = 240/1.2','500 − 50n = 0|n = 500/50','payment = interest|500 × 0.05','1.1B − 50 = B|0.1B = 50'],
 33:['n = 0|a × 0² + b × 0 + c = 1','u₁ − u₀ = −1|2 + b = −1','Δ²u = 2a|2a = −2','n = 2k|3(2k)² = 12k²|Δ² = 2 × 12','n = −1|−2(−1)² + 9','Δ²u = 2|Δ³u = 2 − 2','u₀ fixes c|Δu₀ fixes a + b|Δ²u₀ fixes 2a'],
 34:['1 → 3 → 5/3 → 11/5|compare each output with 2','denominator = x|require x ≠ 0','x² − 3x − 4 = 0|(x − 4)(x + 1) = 0','F′ = −5/x²|magnitude = 5/5²','x₁ = 5 + 6/3|subtract 6 and take magnitude','F(7) = 6 + 7/7|compare with the input','1 → 4/1|4 → 4/4|look for a cycle'],
 35:['all paths − paths via centre|C(4,2) − C(2,1)²','remove final U|arrange R R R U','group identical moves|R…U… or U…R…','7 steps, 2 right|choose 2 slots from 7','remove U U|arrange R R U','to (2,2) then to (3,3)|C(4,2) × C(2,1)','R or U in every slot|multiply 7 factors of 2'],
 36:['p(p−1)(p−2)/6|½ × (−½) × (−3/2) ÷ 6','1 + x = 1/4|(1/4)^(−1/2)','T₂′ = p + p(p−1)x|evaluate at x = 0','T₂″ = p(p−1)|(−3/2)(−5/2)','−1 < 2x < 1|divide all parts by 2','constant is positive|each new factor is negative|+   −   +   −','start at power zero|stop after power four'],
 37:['1 − 1/2 + … + 1/7 − 1/8|1 − 1/8','2(1/2 − 1/3 + … + 1/7 − 1/8)|2(1/2 − 1/8)','remaining fraction = 0.1|1/(n + 1) = 0.1','2(1/k − 1/(k + 2))|2(1 + 1/2)','tail = 5/(n + 1)|(5/20) ÷ (5/10)','tail = 6 − 5|6/(n + 1) = 1','7(1 − 1/4 + 1/4 − … − 1/16)|7(1 − 1/16)'],
 38:['n = 1|1(1 + 1)/2','2k → 2(k + 1)|2(6 + 1)','3 versus 3|3 + 6 versus 3 × 2','1 → 3 → 5|continue in steps of two','9² − 8²|(9 − 8)(9 + 8)','3(3ⁿ − 1) = 3ⁿ⁺¹ − 3|−3 + c = −1','2⁴ = 4²|compare 2⁵ and 5²'],
 39:['short = 2, long = 3|2(2 + 3)','5/3 = 1 + 2/3|compare with 1.5','8 − 5 = 3|5 − 3 = 2|3 − 2 = 1','5 × 13 − 8²|65 − 64','F₈ = 8 + 13|area = F₈²','multiply by L|L² = L + 1','discriminant = 5|product of roots = −1'],
 40:['x₁ = ½ × ½ × ½|x₂ = ½ × x₁ × (1 − x₁)','x − x(1 − x) = x²|x = 1/4','1 = 1.5(1 − x)|3x = 3(1 − 1/1.5)','2 × ½ × (1 − ½)|compare with the starting value','1 = 2.5(1 − x)|x = 1 − 1/2.5','multiplier = 2 − r|substitute r = 3','x₁ = 3.2 × 0.25|x₂ = 3.2 × x₁ × (1 − x₁)'],
 42:['right − left|1 − (−1)','left = 2|right = 2','left = −2|right = 1','right quotient = h − 1|h → 0⁺','right quotient = h + 0|h → 0⁺','(f(x+h)+8) − (f(x)+8)|constant shift cancels','left + right|3 + (−2)'],
 43:['3(u² − 1) = 0|(u − 1)(u + 1) = 0','old slope = 3|multiply by −1','u = ±1|distance = 1 − (−1)','u = −1 and 1|compare −u³ + 3u at both','f′ = 3x² − 3|f″ = 6x','derivative of 17 is zero|f′ = 3 − 3u² at u = 0','u = −2|reflect across x = 2'],
 44:['y′ = 2(t − 3)|solve y′ = 0','A′ = 2ss′|2 × 5 × 2','y′ = 2uu′|2 × (−2) × (−1)','z′ = 5 × 2u × u′|5 × 2 × 3 × 3','−12 = 2 × 3 × u′|divide by 6','y′ = 3u²u′|3 × 2² × 1','y″ = 2(u′)² + 2uu″|2 × 2² + 2 × 3 × 1']
 }[n][i].replace('|PF − PG|','abs(PF − PG)').split('|')
 tag('Final calculation · '+(i+1),'Pause before the last step. Use the highlighted relation to finish the calculation.','derive')
 lines.forEach((line,z)=>{let v=cl(e*lines.length-z+.3),y=173+(z-(lines.length-1)/2)*86;add('<g opacity="'+v+'" transform="translate(0 '+(22*(1-v))+')">');R(36,y-32,488,64,z%2?B:A,10,.11);T(280,y+7,line,z%2?B:A,min(22,790/line.length));add('</g>')})
 }
 if(n===21)switch(sub){
 case 1:{tag('Fold across the horizontal','The horizontal coordinate stays fixed. Watch the height change sign.','fold');let c=axis(-1.2,1.2,-1.2,1.2,true),X=cos(40*D),Y=sin(40*D);arc(c.X(0),c.V(0),c.X(1)-c.X(0),0,360,M);c.seg(0,0,X,Y,M);c.seg(X,Y,X,-Y,B,2,'4 4');c.seg(0,0,X,-u*Y,A,4);c.dot(X,-u*Y,C);guide('x ≈ '+f(X)+'   ·   y ≈ '+f(-u*Y));break}
 case 2:orbit('A diagonal in quadrant III','Use symmetry and the unit radius for the exact values.',225,180);break
 case 3:{tag('Two points, one projection','Choose Open model to set the angle with negative sine.','projection');let h=60+240*e;arc(220,175,118,0,360,M);L(83,175,357,175,M);L(279,58,279,295,B,3,'6 5');L(220,175,220+118*cos(h*D),175-118*sin(h*D),A,4);O(220+118*cos(h*D),175-118*sin(h*D),C);T(431,167,'x = '+f(cos(h*D)));T(431,202,'y = '+f(sin(h*D)));guide('Target x = ½');break}
 case 4:plot('Trace two revolutions','Count intersections with the half-height line.',[0,720,-1,1],t=>sin(D*t),()=>.5);break
 case 11:{tag('Expand a sector','Compare arc length divided by radius as both grow.');let r=44+91*e;arc(264,216,r,0,120,B,5);L(264,216,264+r,216,A,4);L(264,216,264-r/2,216-r*sqrt(3)/2,A,4);guide('radius '+f(r/44)+'   ·   arc '+f(2*PI*r/132));break}
 case 12:machine('Change angular units','Replace π radians by half a turn.',['7π/6','× 180°','÷ π']);break
 case 13:shape('Half an arc times radius','A sector has half the area of this rectangle.',2*PI,4,'Width = arc length');break
 case 14:table('Same arc, different angles','Compare the central angles in degrees.',['radius','arc','radians'],[[2,'π','π/2'],[5,'π','π/5']]);break
 case 21:plot('Magnify the denominator','Both ratios divide by the horizontal component.',[89,91,-.02,.02],x=>cos(x*D));break
 case 22:orbit('Test the vertical component','Look for ratios that divide by the final y-coordinate.',180,135);break
 case 23:machine('Invert the horizontal coordinate','Choose Open model and find the point above the axis.',['sec θ = −2','1/sec θ','cos θ']);break
 case 24:triangle('Reconstruct the radius','Lengths are unsigned. Restore the negative vertical sign before taking the reciprocal.',4,3);break
 case 31:plot('Shift by a quarter turn','Compare sine shifted forward by 90° with cosine.',[0,360,-1,1],x=>sin((x+90*e)*D),x=>cos(x*D));break
 case 32:orbit('Opposite rays','How do two sign changes affect the quotient y/x?',215,35);break
 case 33:bars('Approach from both sides','These finite samples exclude the vertical asymptote.',[85,89,91,95].map(z=>Math.tan(z*D)),['85°','89°','91°','95°']);break
 case 34:track('Double the angle','Read the doubled angle. Each multiple of 180° gives a zero, including endpoints.',0,720,arr(5,k=>[180*k,k*180+'°']),[[0,720]],720*e);break
 case 41:triangle('Find the missing component','Scale the radius to 5. The horizontal length is 3. Restore the quadrant signs.',3,4);break
 case 42:flow('Divide by cosine squared','Check the domain before simplifying.',['sin² θ + cos² θ = 1','sin² θ / cos² θ + 1 = 1 / cos² θ','cos θ ≠ 0']);break
 case 43:orbit('Test cancellation','Consider the reciprocal when the horizontal coordinate reaches zero.',90,55);break
 case 51:{tag('Rotate the basis','Follow the two unit vectors separately.');let c=axis(-1.2,1.2,-1.2,1.2,true);for(let h of [0,90])c.seg(0,0,cos((h+90*e)*D),sin((h+90*e)*D),h?A:B,5);guide(f(90*e)+'°');break}
 case 52:bars('Combine horizontal projections','The rotated vertical basis vector contributes with a minus sign.',[cos(30*D)*cos(45*D),-sin(30*D)*sin(45*D)],['cos θ cos β','−sin θ sin β']);break
 case 53:flow('Build 75 degrees','Use exact values in each product.',['45° + 30°','cos 45° cos 30° − sin 45° sin 30°','(√2/2)(√3/2) − (√2/2)(1/2)']);break
 case 54:orbit('Add the next rotation','Start from the direction after the clockwise turn.',235,75);break
 case 61:vector('Align for maximum output','Find the length of the coefficient vector.',3,4);break
 case 62:triangle('Resolve equal coefficients','The two legs are R cos φ and R sin φ.',1,1);break
 case 63:plot('Find the first crossing','Choose Open model to set the first positive zero.',[0,360,-3,3],z=>2*sin(z*D)-2*cos(z*D));break
 case 64:bars('Average the expansion','The mixed term averages to zero.',[16/2,0,9/2],['16 sin²','−24 sin cos','9 cos²']);break
 case 71:flow('Preserve both factors','Dividing can lose an entire family of roots.',['2 sin θ cos θ = cos θ','cos θ (2 sin θ − 1) = 0','check cos θ = 0 first']);break
 case 72:plot('Count distinct intersections','Exclude 360° from the count.',[0,360,-1,1],z=>sin(2*z*D),z=>cos(z*D));break
 case 73:{tag('Merge two intersections','Choose Open model and set λ at tangency.');let v=1.2*e,c=axis(-1.3,1.3,-1.3,1.3,true);arc(c.X(0),c.V(0),c.X(1)-c.X(0),0,360,A);c.seg(-1.3,v,1.3,v,B,3);if(v<=1)for(let s of [-1,1])c.dot(s*sqrt(1-v*v),v,C);guide('λ/2 = '+f(v));break}
 case 74:track('Test the boundary cases','At ±2 check for overlap with a cosine zero.',-3,3,[[-2,'−2',A,true],[2,'2',B,true]],[[ -2,2]],3*u);break
 }
 if(n===41)switch(sub){
 case 1:plot('Step backwards','Compare the changes in x and y as the probe moves left.',[-1,2,-1,4],sq,x=>x,1-e);break
 case 2:flow('Cancel a common factor','Only a nonzero h can be cancelled.',['((a+h)² − a²) / h','(2ah + h²) / h','h(2a+h) / h']);break
 case 3:{tag('Find equal heights','Compare the signs of the two inputs.');let c=axis(-2,2,0,4);c.plot(sq);c.seg(-2*e,4*e*e,2*e,4*e*e,B,4);guide('Height '+f(4*e*e));break}
 case 4:machine('Match the gradients','The parallel tangent has the same slope as the secant.',['2a + h','= 2t','solve for t']);break
 case 11:table('Inspect the missing value','Compare the numerator and denominator before cancelling.',['h','Δy','Δx'],[-.1,-.01,0,.01,.1].map(z=>[z,f(3*z+z*z),z]));break
 case 12:plot('Zoom in on the limit','The graph shows the simplified slope against h. The original quotient excludes zero.',[-.5,.5,-4,-2],h=>-3+h,null,.5-.499*e);break
 case 13:track('An open error interval','Exclude zero and both boundary values.',-.02,.02,[[-.01,'−0.01',A,true],[0,'0',C,true],[.01,'0.01',A,true]],[[-.01,0],[0,.01]],.02*u);break
 case 21:plot('Follow the tangent back','Read the teal line at zero.',[-1,3,-6,9],x=>4*x-4,sq,2-2*e);break
 case 22:flow('Use the contact point','Substitute the gradient and the point into point-slope form.',['(a, a²)','slope = 2a','y − a² = 2a(x − a)']);break
 case 23:track('Solve for contact inputs','The intercept is −a². Seek values giving −1.',-2,2,[[-1,'contact'],[1,'contact']],[],2*u);break
 case 24:bars('Test the intercept ceiling','Can −a² reach a positive height?',[-4,-1,0,-1,-4],['−2','−1','0','1','2'],2);break
 case 31:machine('Turn a slope perpendicular','A normal uses the negative reciprocal.',['a = 1','2a','−1/(2a)']);break
 case 32:plot('A perpendicular pair','Locate their common point on the parabola.',[-2,2,-2,2,true],z=>z+.75,z=>-z-.25);break
 case 33:flow('Find the contact input','Keep the positive input.',['m = −1/(2a)','−1/(2a) = −1','2a = 1']);break
 case 34:{tag('Include the vertical normal','Check the vertex separately from the two sloping lines.');let c=axis(-2,2,-1,3,true);c.plot(sq);for(let h of [-1,1])c.seg(h,1,h*(1-e),1+e*.5,B,3);c.seg(0,0,0,1.5*e,C,3);guide('Target (0, 1.5)');break}
 case 41:machine('Evaluate the right extremum','Substitute the positive zero of the derivative.',['x = 1','x³','subtract 3x']);break
 case 42:{tag('Slope sign chart','Red marks negative slopes and teal marks positive slopes. What happens between the zeros?','sign chart');let z=2*u;for(let k=0;k<81;k++){let h=k/20-2,x=60+5.5*k;L(x,175,x,175-11*(3*h*h-3),h>z?G:abs(h)<1?C:B,4)}L(55,175,505,175,I);for(let k=-2;k<=2;k++)T(280+110*k,242,k);O(280+110*z,175-11*(3*z*z-3));guide('x = '+f(z)+'   ·   slope = '+f(3*z*z-3));break}
 case 43:table('Approach the inflection','Track slopes on either side of the origin.',['x','3x²','3x² − 3'],[-1,-.5,0,.5,1].map(z=>[z,3*z*z,3*z*z-3]));break
 case 44:plot('Trace the second meeting','Distinguish a crossing from a repeated root.',[-2.5,2.5,-5,5],z=>z**3-3*z,()=>-2,1-3.5*e);break
 case 51:triangle('Equal rise and run','Both lengths grow together for h positive.',1,1);break
 case 52:bars('Two approaches','Compare the one-sided slopes.',[-1,1],['left','right']);break
 case 53:plot('Join opposite sides','Check the heights of both endpoints.',[-1,1,-.2,1],abs,()=>.5,u*.5);break
 case 54:table('Shrink symmetric steps','A symmetric slope can hide a corner.',['step','left height','right height'],[1,.5,.1,.01].map(z=>[z,z,z]));break
 case 61:track('Travel between readings','The probe shows position in metres from t = 1 to t = 3.',0,10,[[1,'1 s'],[9,'3 s']],[],sq(1+2*e));break
 case 62:plot('Match the average','The first line is velocity, the second is the average.',[0,4,0,8],z=>2*z,()=>4);break
 case 63:stairs('Velocity each second','Acceleration measures change in velocity per second.',[0,2,4,6,8]);break
 case 64:machine('Use local velocity','Estimate position using a short linear step.',['v = 4','× 0.1 s','add 4 m']);break
 case 71:plot('Measure the vertical gap','The lines touch at 0.5. Compare heights at 1.',[0,1.5,-.5,2.5],sq,z=>z-.25,.5+.5*e);break
 case 72:flow('Factor the gap','Look for a perfect square.',['x² − (2ax − a²)','x² − 2ax + a²','(x − a)²']);break
 case 73:machine('Divide through by x','A positive divisor preserves the inequality.',['x² + 1','≥ 2x','divide by x']);break
 case 74:bars('Balance the two terms','The terms have fixed product. Test where they agree.',[1+2*e,9/(1+2*e)],['x','9/x']);break
 }
 if(n===71)switch(sub){
 case 1:vector('Read the signed height','The imaginary part is the signed vertical coordinate.',3,-2);break
 case 2:orbit('Half-turn about zero','This is a direction diagram. Keep the original modulus.',225,45);break
 case 3:triangle('Measure a displacement','Use the absolute changes in real and imaginary parts.',3,4);break
 case 4:{tag('Collapse the radius','The angle keeps changing even as the endpoint tends to the origin.');let h=6*PI*e,r=122*(1-e);arc(280,170,r,0,360,M);L(280,170,280+r*cos(h),170-r*sin(h),A,4);O(280,170,B);guide('r = '+f(r/122));break}
 case 11:orbit('Turn towards the negative imaginary axis','Ignore length when measuring direction.',-90);break
 case 12:track('Choose the principal representative','Only the filled endpoint is included.',-180,180,[[-180,'−180°',A,true],[180,'180°',B]],[[ -180,180]]);break
 case 13:triangle('Project a radius of two','The horizontal leg equals r cos θ.',1,sqrt(3));break
 case 14:machine('Wrap a negative angle','One complete revolution preserves direction.',['−45°','+ 360°','reduce']);break
 case 21:orbit('Rotate without scaling','Follow the radius on the unit circle.',120,30);break
 case 22:flow('Distribute the multiplier','Use i² = −1.',['i(x + yi)','xi + yi²','real part first']);break
 case 23:stairs('Accumulate quarter turns','Compare each angle with one full revolution.',[0,90,180,270,360],360);break
 case 24:machine('Reduce the exponent','The powers repeat in cycles of four.',['2027','mod 4','power of i']);break
 case 31:vector('Pair the conjugates','Imagine adding the two arrows. Which components cancel?',1,sqrt(3),true);break
 case 32:shape('Square the modulus','The two arguments cancel and the lengths multiply.',2,2,'z × conjugate of z');break
 case 33:plot('Compare imaginary parts','The horizontal coordinate here is the original imaginary part. Find where the lines meet.',[-2,2,-2,2,true],z=>z,z=>-z);break
 case 34:flow('Compare with the inverse','Multiplication by z is valid because z is nonzero.',['conjugate of z = 1/z','z × conjugate of z = 1','r² = 1']);break
 case 41:{tag('Resolve the rotated product','The initial argument is −60°. The multiplier adds 60°.','rotation');let c=axis(-4,4,-4,4,true),h=(-60+60*e)*D,X=3*cos(h),Y=3*sin(h);c.seg(0,0,X,Y,A,4);c.seg(X,0,X,Y,B,3);c.dot(X,Y);guide('Modulus 3 · x ≈ '+f(X));break}
 case 42:track('Cross the branch cut','Subtract one turn when the angle exceeds 180°.',120,240,[[150,'start'],[180,'cut'],[210,'finish']],[[150,210]],150+60*e);break
 case 43:orbit('Count 60° increments','Pause at successive multiples of 60°.',360);break
 case 44:stairs('Scale with every turn','The index counts multiplications, starting at zero.',[2,4,8,16]);break
 case 51:orbit('Multiply the argument by four','Read the final horizontal projection.',180,45);break
 case 52:machine('Take the fifth power','Convert the reduced angle back to a complex number.',['90°','× 5','mod 360°']);break
 case 53:bars('Raise the modulus','Start at power one and double for each additional factor.',[2,4,8,16,32,64],[1,2,3,4,5,6],null,true);break
 case 61:{tag('Divide the rim into five','Measure one of the five equal arcs.');arc(280,170,119,0,360,G);for(let z=0;z<5;z++){let h=72*z;arc(280,170,119,h,h+72*e,z%2?B:A,5);O(280+119*cos(h*D),170-119*sin(h*D))}guide('One full turn');break}
 case 62:table('Raise every direction','Reduce each result by whole turns.',['offset angle','fourth power angle'],[45,135,225,315].map(z=>[z+'°',4*z+'°']));break
 case 63:{tag('Add tip to tail','Follow three equal steps at 0°, 120° and 240°.');let x=174,y=261;for(let z=0;z<3;z++){let h=120*z*D,v=cl(e*3-z),X=x+208*cos(h)*v,Y=y-208*sin(h)*v;L(x,y,X,Y,cols[z],5);x=X;y=Y}O(x,y,C);guide('Result = final displacement');break}
 case 64:flow('Rotate the whole set','A rotation permutes the roots without changing their sum.',['S = 1 + ω + … + ωⁿ⁻¹','ωS = S','(ω − 1)S = 0','ω ≠ 1']);break
 case 71:track('Closest point','Measure the distance from zero to the nearer endpoint.',-2,4,[[-1,'left'],[1,'centre'],[3,'right']],[[1,-1]]);break
 case 72:machine('Farthest point','Travel from the origin through the centre and continue along the radius.',['centre 1','+ radius 2','distance']);break
 case 73:triangle('Drop to the imaginary axis','Use both signs for the vertical displacement. The radius is 2.',1,sqrt(3));break
 case 74:flow('Eliminate the common height','Subtract the circle equations to remove y².',['x² + y² = 4','(x − 1)² + y² = 4','x² − (x − 1)² = 0']);break
 }
 if(n===81){
 let d=100*x,h=10000-d,w=x*y,r=(100-x)*z
 switch(sub){
 case 1:split('Remove damaged parcels','The teal remainder represents intact parcels.',10000,d);break
 case 2:bars('Double the prior','The warehouse size stays fixed.',[100,200],['1%','2%']);break
 case 3:machine('Normalise by the damaged group','Divide both group sizes by the same amount.',[h+' intact','÷ '+d,'per damaged']);break
 case 4:table('Scale the warehouse','Compare the shares in the two rows.',['size','true','false'],[[10000,w,r],[20000,2*w,2*r]]);break
 case 11:split('Separate hits and misses','Only damaged parcels enter this split.',d,w);break
 case 12:flow('Choose the denominator','Condition on damage before counting successful detections.',['all parcels','keep damaged parcels','flagged among damaged']);break
 case 13:machine('Chain two percentages','Multiply the prior by the detection probability.',[x+'%','× '+y+'%','of all']);break
 case 14:bars('Perfect detection test','Check whether the intact group can still produce flags.',[w,r],['true','false']);break
 case 21:split('Complement the false alarm rate','The remainder is the correctly cleared share.',100,z,'%');break
 case 22:machine('Count correct clearances','Apply specificity to intact parcels alone.',[h,'× '+(100-z)+'%','clear']);break
 case 23:table('Change one branch','Compare before and after using the same damaged group.',['false rate','true','false'],[[z+'%',w,r],[z/2+'%',w,r/2]]);break
 case 24:bars('Switch off false alarms','Check which group remains among the flags.',[w,r],['true','false']);break
 case 31:bars('Pool two flag sources','Add these disjoint counts.',[w,r],['damaged flags','intact flags']);break
 case 32:split('Zoom in on flags','The purple share is the damaged fraction within the flagged group.',w+r,w);break
 case 33:machine('Follow a rare event','Start with the damaged branch before scanning.',[10000,'× 1%','× 90%']);break
 case 41:machine('Compare flag rates','The likelihood ratio compares detection with false alarms.',[y+'%','÷ '+z+'%','factor']);break
 case 42:flow('Convert odds to shares','Use both parts in the denominator.',['1 to 4','multiply the first part by 4','4 / (4 + 4)']);break
 case 43:table('Apply equal rates','Compare the proportions before and after filtering.',['group','before','after'],[['damaged',d,w],['intact',h,r]]);break
 case 44:bars('An adverse signal','Which group is more likely to generate a flag?',[y,z],['damaged flag rate','intact flag rate']);tip='Compare flag rates within the damaged and intact groups.';break
 case 51:stairs('Filter intact parcels twice','Index zero precedes the first scan.',[h,r,r*z/100]);break
 case 52:split('Keep double flags','Divide the damaged count by the combined total.',w*y/100+r*z/100,w*y/100);break
 case 53:machine('Multiply independent evidence','Each independent scan applies the same factor.',[1,'× 90/10','× 90/10']);break
 case 54:table('Copy a result','A copy removes no additional parcels.',['stage','damaged','intact'],[['first',w,r],['copy',w,r]]);break
 case 61:machine('Count true alerts','Apply detection only to damaged parcels.',[d,'× '+y+'%','true alerts']);break
 case 62:split('Allocate the alert budget','At the boundary, 1,600 occupies four of every five equal parts.',5,4,'parts');break
 case 63:bars('Test candidate rates','Compare false counts with the allowed maximum.',[320,400,480],['4%','5%','6%'],400);break
 case 64:flow('Test the conditioning event','Check the denominator before dividing.',['true flags = 0','false flags = 0','true flags / all flags = 0/0']);break
 case 71:bars('Weight policy A errors','Add the two costs after weighting misses.',[5*(d-w),r],['miss cost','false cost']);break
 case 72:table('Build policy B loss','Multiply across each row, then add.',['error','count','cost each'],[['miss',d-w,5],['false',r,1]]);break
 case 73:track('Compare total loss','A lower total is better.',0,1250,[[1090,'B'],[1150,'A']],[[0,1090],[1090,1150,C]],1150*e);break
 case 74:plot('Find the break-even cost','The horizontal axis is cost per miss. Compare the two total losses.',[0,10,0,2200],z=>50*z+900,z=>200*z+90);break
 }}
 if(!title||!svg)throw Error('Missing scene '+[n,a,j])
 return result()
}
