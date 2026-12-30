(()=>{
'use strict';
const {PI:P,sin,cos,tan,sqrt,abs,exp,log,min,max,floor,ceil,round,hypot,atan2}=Math,tau=2*P,rad=P/180;
const M='#66e7cf',G='#ffc878',L='#afa5ff',W='#e4efff',B='#90adc9',R='#ff8b9b',N='#102339',grid='#25415d';
const labs={},seq=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i)),sum=a=>a.reduce((x,y)=>x+y,0),avg=a=>sum(a)/a.length,clamp=(x,a,b)=>max(a,min(b,x)),fmt=(n,p=4)=>!Number.isFinite(n)?'undefined':abs(n)<1e-11?'0':abs(n)>1e6||abs(n)<10**(-p)?n.toExponential(3):String(+n.toFixed(p)),pct=x=>fmt(x*100,2)+'%',near=(x,y)=>abs(x-y)<1e-7;
function add(keys,title,question,fields,draw,options={}){for(let id of keys.split(' '))labs[id]={title,question,fields,draw,...options}}
let c,X,Y,xmin,xmax,ymin,ymax;
function view(a=0,b=600,d=0,e=336){xmin=a;xmax=b;ymin=d;ymax=e;X=x=>(x-a)*600/(b-a);Y=y=>(e-y)*336/(e-d)}
function path(pts,color=M,width=3,fill='',dash=[]){
 if(!pts.length)return;c.beginPath();for(let [x,y] of pts)c.lineTo(X(x),Y(y));if(fill){c.fillStyle=fill;c.fill()}if(width){c.setLineDash(dash);c.strokeStyle=color;c.lineWidth=width;c.stroke();c.setLineDash([])}
}
function line(a,b,x,y,col=M,w=2,d=[]){path([[a,b],[x,y]],col,w,'',d)}
function dot(x,y,col=G,r=6,open=false){c.beginPath();c.arc(X(x),Y(y),r,0,tau);c.fillStyle=open?N:col;c.fill();if(open){c.strokeStyle=col;c.lineWidth=3;c.stroke()}}
function label(x,y,t,col=W,size=19,align='center'){c.font='500 '+size+'px system-ui';c.textAlign=align;c.textBaseline='middle';c.fillStyle=col;c.fillText(t,X(x),Y(y))}
function arrow(a,b,x,y,col=M){line(a,b,x,y,col,3);let dx=X(x)-X(a),dy=Y(y)-Y(b);if(hypot(dx,dy)<3)return;let t=atan2(dy,dx);for(let h of [-.43,.43]){c.beginPath();c.moveTo(X(x),Y(y));c.lineTo(X(x)-12*cos(t+h),Y(y)-12*sin(t+h));c.strokeStyle=col;c.stroke()}}
function axes(a=-6,b=6,d=-3.36,e=3.36,show=true){
 view(a,b,d,e)
 let nice=v=>{let s=10**floor(Math.log10(v));return [1,2,2.5,5,10].find(i=>i*s>=v)*s},u=nice((b-a)/9),v=nice((e-d)/6)
 for(let x=ceil(a/u)*u;x<b;x+=u){line(x,d,x,e,grid,1);if(show&&abs(x)>1e-8&&X(x)>18&&X(x)<580)label(x,clamp(-.058*(e-d),d+.058*(e-d),e-.058*(e-d)),fmt(x,2),B,17)}
 for(let y=ceil(d/v)*v;y<e;y+=v){line(a,y,b,y,grid,1);if(show&&abs(y)>1e-8&&Y(y)>12&&Y(y)<324)label(clamp(0,a+.012*(b-a),b-.12*(b-a))+.014*(b-a),y,fmt(y,2),B,17,'left')}
 line(a,0,b,0,'#69859e',1.4);line(0,d,0,e,'#69859e',1.4)
}
function curve(f,col=M,a=xmin,b=xmax,w=3,n=600,breaks=[]){let pts=[];for(let j=0;j<=n;j++){let x=a+(b-a)*j/n,y=f(x);if(!Number.isFinite(y)||abs(Y(y))>5000||breaks.some(v=>abs(v-x)<.53*(b-a)/n)){path(pts,col,w);pts=[];continue}
 if(pts.length&&abs(Y(y)-Y(pts.at(-1)[1]))>335){path(pts,col,w);pts=[]}pts.push([x,y])}path(pts,col,w)}
function param(f,a=0,b=tau,col=M,n=300){path(seq(n+1,j=>f(a+(b-a)*j/n)),col)}
function circle(x,y,r,col=M){param(t=>[x+r*cos(t),y+r*sin(t)],0,tau,col)}
function box(x,y,w,h,col=M,alpha='40'){path([[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]],col,1.4,col+alpha)}
function bars(data,col=M,mark=-1){let hi=max(...data,1e-9);view(0,data.length,0,hi*1.22);data.forEach((v,j)=>{box(j+.09,0,.82,v,j===mark?G:col,'99');if(data.length<=11)label(j+.5,v+.073*hi,fmt(v,2),W,17)})}
const field=(name,a,b,x,step=.01)=>[name,a,b,x,step],pick=(name,s,v=0)=>[name,s.split('|'),0,v],ang=(name='Angle θ',v=40)=>field(name,0,360,v,.1),num=(name='x',v=1)=>field(name,-4,4,v),integer=(name,a,b,v)=>field(name,a,b,v,1);
function mount(root,id){
 let lab=labs[id];if(!lab||root.dataset.ready)return;root.dataset.ready='1'
 root.innerHTML='<div class="vh"><small>VISUAL INVESTIGATION</small><h3></h3><p></p></div><canvas width="1200" height="672" role="img"></canvas><div class="panel"><div class="equation"></div><div class="params"></div><div class="tools"></div><div class="answerbox"></div><div class="guide"></div></div>'
 const q=t=>root.querySelector(t),cv=q('canvas'),ctx=cv.getContext('2d'),fields=lab.fields,values=fields.map(f=>f[3]),state={id,v:values,yaw:.66,pitch:.43},inputs=[],outputs=[]
 q('h3').textContent=lab.title;q('p').textContent=lab.question;cv.setAttribute('aria-label',lab.title+'. See values and explanation below.')
 function render(){
  if(!root.isConnected)return
  c=ctx;c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,600,336);c.lineJoin='round';c.lineCap='round';view();
  inputs.forEach((el,j)=>{el.value=values[j];if(outputs[j])outputs[j].textContent=fmt(values[j])})
  const answer=lab.draw(state,...values)
  q('.answerbox').textContent=answer;state.world=[xmin,xmax,ymin,ymax]
 }
 let frame=0,btn
 function stop(){cancelAnimationFrame(frame);frame=0;if(btn)btn.textContent='▶ Play'}
 function button(name,fn){let b=document.createElement('button');b.type='button';b.textContent=name;b.onclick=fn;q('.tools').append(b);return b}
 fields.forEach(([name,a,b,x,step],j)=>{
 let l=document.createElement('label');l.textContent=name;let choices=Array.isArray(a),el=document.createElement(choices?'select':'input')
 if(choices)a.forEach((t,i)=>el.add(new Option(t,i)));else{el.type='range';el.min=a;el.max=b;el.step=step;outputs[j]=document.createElement('output');l.append(outputs[j])}
 el.setAttribute('aria-label',name);inputs.push(el);l.append(el);q('.params').append(l)
 el.oninput=()=>{stop();values[j]=+el.value;lab.change?.(state,j);render()}
 })
 if(lab.play!=null){
 let j=lab.play,[,a,b,,step]=fields[j]
 btn=button('▶ Play',()=>{if(frame)return stop();b=+inputs[j].max;let start=performance.now(),from=values[j]===b?a:values[j];btn.textContent='Pause'
 function tick(now){if(!root.isConnected||document.hidden)return stop();let x=from+(now-start)*(b-a)/(lab.duration||9600);values[j]=+min(b,a+step*round((x-a)/step)).toFixed(8);render();if(x<b)frame=requestAnimationFrame(tick);else stop()}
 frame=requestAnimationFrame(tick)})
 button('Step',()=>{stop();b=+inputs[j].max;values[j]=values[j]>=b?a:+min(b,values[j]+max(step,step*round((b-a)/60))).toFixed(8);render()})
 }
 lab.setup?.(state,button,render,q)
 button('Reset',()=>{stop();fields.forEach((f,i)=>values[i]=f[3]);state.yaw=.66;state.pitch=.43;lab.reset?.(state);render()})
 if(lab.drag){cv.classList.add('move');let last
 let move=e=>{let r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height,[a,b,d,h]=state.world;lab.drag(state,a+x*(b-a),h-y*(h-d),last?x-last[0]:0,last?y-last[1]:0);last=[x,y];render()}
 cv.onpointerdown=e=>{stop();cv.setPointerCapture(e.pointerId);last=null;move(e)}
 cv.onpointermove=e=>{if(cv.hasPointerCapture(e.pointerId))move(e)}
 cv.onlostpointercapture=()=>last=null
 }
 q('.guide').textContent=lab.hint||(lab.drag?'Drag in the diagram or use the controls below it.':'')
 state.redraw=render;root.model=state;render()
}
const drag=(j=0,axis=0)=>({drag:(s,x,y)=>{let [,a,b,,step]=labs[s.id].fields[j];s.v[j]=clamp(+(a+round(((axis?y:x)-a)/step)*step).toFixed(8),a,b)}})
const trim=a=>{while(a.length>1&&abs(a.at(-1))<1e-10)a.pop();return a},plus=(a,b,k=1)=>trim(seq(max(a.length,b.length),i=>(a[i]||0)+k*(b[i]||0))),times=(a,b)=>{if(a.length+b.length>8)throw Error('Use degree 6 or lower.');let r=seq(a.length+b.length-1,()=>0);a.forEach((u,i)=>b.forEach((v,j)=>r[i+j]+=u*v));return trim(r)},ev=(a,x)=>a.reduceRight((s,v)=>s*x+v,0),zero=a=>a.length===1&&a[0]===0
function polynomial(src){
 if(src.length>90)throw Error('Use a shorter polynomial.')
 let t=src.replaceAll('²','^2').replaceAll('³','^3').replaceAll('−','-').toLowerCase().match(/\d*\.?\d+|[^\s]/g)||[],i=0
 function atom(){let a,v=t[i++];if(v==='('){a=expr();if(t[i++]!==')')throw Error('Close each parenthesis.')}else if(v==='x')a=[0,1];else if(Number.isFinite(+v))a=[+v];else throw Error('Enter a polynomial in x, for example (x−1)(x+2).')
 if(t[i]==='^'){i++;let n=+t[i++];if(!Number.isInteger(n)||n<0||n>6)throw Error('Use whole powers from 0 to 6.');let r=[1];while(n-->0)r=times(r,a);return r}return a}
 function term(){let k=1;while(['+','-'].includes(t[i]))if(t[i++]==='-')k*=-1;let a=atom().map(x=>x*k);while(['*','x','('].includes(t[i])){if(t[i]==='*')i++;a=times(a,atom())}return a}
 function expr(){let a=term();while(t[i]==='+'||t[i]==='-'){let k=t[i++]==='-'?-1:1;a=plus(a,term(),k)}return a}
 let a=trim(expr());if(i!==t.length||a.some(x=>!Number.isFinite(x)||abs(x)>1e5||x!==0&&abs(x)<1e-6))throw Error('Check the symbols and use moderate coefficients.');return a
}
function divide(a,b){a=a.slice();let q=[0];while(a.length>=b.length&&!zero(a)){let n=a.length-b.length,k=a.at(-1)/b.at(-1);q[n]=k;b.forEach((v,i)=>a[i+n]-=k*v);a[a.length-1]=0;trim(a)}return [Array.from(q,x=>x||0),a]}
function roots(a){
 if(a.length<2)return []
 if(a.length===2)return [-a[0]/a[1]]
 let h=1+max(...a.slice(0,-1).map(x=>abs(x/a.at(-1)))),xs=[-h,...roots(a.slice(1).map((x,i)=>x*(i+1))).filter(x=>abs(x)<h),h],r=[]
 for(let i=1;i<xs.length;i++){
 let l=xs[i-1],u=xs[i],v=ev(a,l),w=ev(a,u)
 if(abs(v)<1e-8){r.push(l);continue}if(abs(w)<1e-8||v*w>=0)continue
 for(let j=0;j<90;j++){let t=(l+u)/2;if(ev(a,t)*v>0)l=t;else u=t}r.push((l+u)/2)}
 return r.filter((x,i)=>!i||!near(x,r[i-1]))
}
function factor(a,x){let m=0;while(a.length>1&&abs(ev(a,x))<1e-6){a=divide(a,[-x,1])[0];m++}return [m,a]}
function polystr(a){return a.map((x,i)=>!x?'':(x<0?' − ':' + ')+(abs(x)===1&&i?'':fmt(abs(x)))+(i?'x':'')+(i>1?'^'+i:'')).reverse().join('').trim().replace(/^\+ /,'')||'0'}
function rational(p,q){
 let a=polynomial(p),b=polynomial(q);if(zero(b))throw Error('A zero denominator gives no domain. Choose a nonzero polynomial.')
 const den=roots(b),holes=[],poles=[],notes=[],zeros=roots(a).filter(x=>!den.some(y=>near(x,y))),asym=divide(a,b)[0]
 for(let x of den){let [m,num]=factor(a,x),[n,div]=factor(b,x),k=ev(num,x)/ev(div,x)
 let name='(x '+(x<0?'+ ':'− ')+fmt(abs(x))+')'
 if(m>=n||zero(a)){let y=m===n?k:0;holes.push([x,y]);notes.push(name+' cancels from the denominator. Hole at ('+fmt(x)+', '+fmt(y)+').')}
 else{let h=n-m;poles.push(x);let sign=t=>t>0?'+∞':'−∞';notes.push(name+' remains in the denominator with power '+h+'. At x = '+fmt(x)+', left → '+sign(k*(-1)**h)+', right → '+sign(k)+'.')}}
 return {a,b,den,holes,poles,zeros,asym,notes}
}
const examples=[['x^2-1','x^2-x-2'],['(x-1)^2','x-1'],['x+1','(x-1)^2'],['x^2+2','x-1'],['x^2+1','x^2+4'],['1','x^2-4']]
add('A5.6','What survives cancellation?','Enter two polynomials or compare the presets. Can you turn a hole into a pole by changing just one exponent?', [field('Window radius',2,30,6,.5),field('Probe x',-10,10,1,.01)],(s,z,x)=>{
 let {a,b,den,holes,poles,zeros,asym,notes}=s.r;axes(-z,z,-z*.75,z*.75)
 for(let v of poles)line(v,ymin,v,ymax,R,2,[7,6])
 let f=t=>ev(a,t)/ev(b,t)
 curve(t=>ev(asym,t),L,xmin,xmax,2);curve(f,M,xmin,xmax,3,1100,den)
 for(let v of zeros)dot(v,0,G,5)
 for(let [u,v] of holes)dot(u,v,G,7,true)
 if(!den.some(t=>near(t,x)))dot(x,f(x),W,4)
 let list=v=>v.map(t=>fmt(t)).join(', ')||'none'
 return 'f('+fmt(x)+') = '+(den.some(t=>near(t,x))?'undefined':fmt(f(x)))+'\nExcluded x values: '+list(den)+'\nZeros: '+(zero(a)?'every allowed x':list(zeros))+'   ·   y-intercept: '+(b[0]===0?'undefined':fmt(f(0)))+'\n'+notes.join('\n')+(notes.length?'\n':'')+'End behaviour: y = '+polystr(asym)+' ('+(!zero(divide(a,b)[1])?(asym.length===1?'horizontal asymptote':asym.length===2?'oblique asymptote':'polynomial asymptote'):'exact on its domain')+').'
},{...drag(1),hint:'Mint curve · Gold zeros and open holes · Coral poles · Violet end behaviour. Real roots are numerical estimates. Use well-separated roots and moderate coefficients. Features outside the window are listed below the graph.',
 setup(s,button,render,q){
 let el=q('.equation');el.innerHTML='<label>Numerator<input value="x^2-1" maxlength="90"></label><label>Denominator<input value="x^2-x-2" maxlength="90"></label><label>Compare<select><option>Hole and pole</option><option>Missing zero</option><option>Double pole</option><option>Sloping line</option><option>Horizontal limit</option><option>Two poles</option></select></label><p role="alert"></p>'
 let [p,d]=el.querySelectorAll('input'),sel=el.querySelector('select'),msg=el.querySelector('p')
 function apply(){try{s.r=rational(p.value,d.value);msg.textContent='';render()}catch(e){msg.textContent=e.message+' Showing the last valid graph.'}}
 s.load=i=>{sel.value=sel.options[i].value;[p.value,d.value]=examples[i];apply()};sel.onchange=()=>s.load(sel.selectedIndex);el.onkeydown=e=>{if(e.key==='Enter')apply()};button('Plot function',apply);s.r=rational(...examples[0])
 },reset:s=>s.load(0)})
function space(id,title,question,field1,build,more=[]){
 add(id,title,question,[field1,...more,ang('Rotate',38),field('Elevation °',-85,90,26,.5)],(s,...v)=>{
 let b=v.pop()*rad,a=v.pop()*rad,faces=[],lines=[]
 function proj([x,y,z]){let u=x*cos(a)-y*sin(a),d=x*sin(a)+y*cos(a);return [u,z*cos(b)-d*sin(b),z*sin(b)+d*cos(b)]}
 function mesh(f,color=M,m=16,n=14,opacity='80'){
  let pts=seq(m+1,i=>seq(n+1,j=>proj(f(i/m,j/n))))
  for(let i=0;i<m;i++)for(let j=0;j<n;j++){let p=[pts[i][j],pts[i+1][j],pts[i+1][j+1],pts[i][j+1]];faces.push([avg(p.map(r=>r[2])),p,color,opacity])}}
 function wire(f,col=G,n=75,w=3){lines.push([seq(n+1,i=>proj(f(i/n))),col,w])}
 const vec=(p,col=G,o=[0,0,0])=>lines.push([[proj(o),proj(p)],col,-1])
 const result=build({mesh,wire,vec},...v)
 let pts=faces.flatMap(f=>f[1]).concat(lines.flatMap(l=>l[0])),h=max(2.2,...pts.map(p=>max(abs(p[1]),abs(p[0])*.6)))*1.17
 view(-h*1.786,h*1.786,-h,h)
 for(let i=0;i<3;i++){let p=proj(seq(3,j=>i===j?h*.88:0));if(hypot(p[0],p[1])<.18*h)continue;line(-p[0],-p[1],p[0],p[1],B,1,[3,5]);label(p[0]*1.06,p[1]*1.06,'xyz'[i],W,17)}
 faces.sort((a,b)=>a[0]-b[0]);for(let [,p,col,opacity] of faces)path([...p,p[0]],col+'90',.7,col+opacity)
 for(let [p,col,w] of lines)if(w===-1)arrow(p[0][0],p[0][1],p[1][0],p[1][1],col);else path(p,col,w)
 return result
 },{drag(s,x,y,dx,dy){let v=s.v,n=v.length;v[n-2]=round(((v[n-2]+dx*240+360)%360)*10)/10;v[n-1]=round(clamp(v[n-1]+dy*180,-85,90)*2)/2},
 setup(s,button,render){for(let [name,a,b] of [['Top',0,90],['Front',0,0],['Isometric',45,35]])button(name,()=>{s.v.splice(-2,2,a,b);render()})},hint:'Drag to orbit. Use Top or Front for a flat projection. Highlighted sections and arrows remain visible through the surface.'})
}
const pm=u=>4*u-2,flat=(z=0)=>(u,v)=>[pm(u),pm(v),z],cyl=(r,t,z)=>[r*cos(t),r*sin(t),z],sph=(r,t,u)=>cyl(r*sin(u),t,r*cos(u))
function brick({mesh},a,b,h,col=M){
 for(let t of [0,1]){
 mesh((u,v)=>[a*(u-.5),b*(v-.5),h*t],col,4,4,'44')
 mesh((u,v)=>[a*(u-.5),b*(t-.5),h*v],col,4,4,'44')
 mesh((u,v)=>[a*(t-.5),b*(u-.5),h*v],col,4,4,'44')}
}
space('A11.2','Three constraints, one point','Rotate the planes x=0, y=0 and z=h. Which coordinate can the intersection change?',field('Height h',-1.8,1.8,0),({mesh,vec},t)=>{mesh(flat(t),M);mesh((u,v)=>[0,pm(u),pm(v)],L);mesh((u,v)=>[pm(u),0,pm(v)],G);vec([0,0,t],R,[0,0,t-.45]);return 'All three equations agree only at (0, 0, '+fmt(t)+').'})
space('T10.1','Where two planes meet','Tilt one plane and find the common line. What happens at zero tilt?',field('Tilt °',0,90,52,.1),({mesh,wire},t)=>{mesh(flat(),M);mesh((u,v)=>[pm(u),pm(v)*cos(t*rad),pm(v)*sin(t*rad)],L);if(t)wire(u=>[pm(u),0,0]);return t?'The intersection is the entire x-axis.':'The planes coincide. Every point is shared.'})
space('A15.4 T10.7','Fold a net into a box','Follow the four side faces as they hinge upwards. Compare the material used with the space enclosed.',field('Fold °',0,90,70,.1),({mesh},t,h)=>{let a=rad*t,r=cos(a),z=sin(a);mesh((u,v)=>[2*u-1,2*v-1,0]);for(let s of [-1,1]){mesh((u,v)=>[s*(1+h*r*v),2*u-1,h*z*v],L,5,5);mesh((u,v)=>[2*u-1,s*(1+h*r*v),h*z*v],M,5,5)}mesh((u,v)=>[2*u-1,1+h*r+2*v*cos(2*a),h*z+2*v*sin(2*a)],G,6,6);return 'Base 2 × 2 · Height '+fmt(h)+'\nSurface area = '+fmt(8+8*h)+' square units. Closed volume = '+fmt(4*h)+' cubic units.'},[field('Box height',.5,3,2)])
space('T9.3','Cubes in a cubic metre','Build the volume one layer at a time. Each small edge measures 10 cm.',integer('Layers',1,10,6),({mesh,wire},n)=>{mesh((u,v)=>[2*u-1,2*v-1,n/5],M,10,10);for(let t of [-1,1])for(let k of [0,1])mesh((u,v)=>[k?t:2*u-1,k?2*u-1:t,v*n/5],L,10,n);return n*100+' cubes × 1,000 cm³ = '+n*100000+' cm³ = '+fmt(n/10)+' m³.'})
space('C4.7','Cut and fold an open box','Cut squares from a 10 by 6 sheet. As the walls rise, what happens to the base?',field('Cut x',0,3,1), (g,x)=>{brick(g,(10-2*x)/2,(6-2*x)/2,x/2);return 'V = x(10 − 2x)(6 − 2x) = '+fmt(x*(10-2*x)*(6-2*x))+' cubic units. Both extreme cuts give zero volume.'})
space('C6.2','Slices through a solid','Compare a cylinder, cone and washer solid. Move the gold cross-section to see which radius enters the area.',field('Slice x',0,2,1),({mesh,wire},x,k,h)=>{
 let f=x=>[1,x/2,1+x/2][k],r=k===2?.5:0,ring=(x,a,t)=>[x-1,a*cos(t),a*sin(t)]
 mesh((u,v)=>ring(2*u,f(2*u),v*h*rad),M,15,28,'4a');if(r)mesh((u,v)=>ring(2*u,r,v*h*rad),L)
 mesh((u,v)=>ring(x,r+u*(f(x)-r),v*h*rad),G,4,30);wire(u=>ring(x,f(x),u*h*rad))
 return 'Outer radius '+fmt(f(x))+' · Inner radius '+r+'\nFull slice area π(R²−r²) = '+fmt(P*(f(x)**2-r*r))+'. Full volume on [0, 2] = '+fmt(P*[2,2/3,25/6][k])+'. The sweep shows '+fmt(h/360*100,1)+'% of a turn.'
},[pick('Profile','Cylinder|Cone|Washer',2),ang('Sweep',360)])
space('C6.3','Build a solid from shells','Rotate the region below y = 2 − x on [0,2] about the vertical axis. Compare the radius with the shell height.',field('Shell radius',0,2,.8),({mesh,wire},r,h)=>{mesh((u,v)=>cyl(2*u,v*rad*h,2-2*u),M,14,32,'36');mesh((u,v)=>cyl(r,u*rad*h,v*(2-r)),G,26,5);wire(t=>cyl(r,t*rad*h,2-r));return 'At radius '+fmt(r)+', height = '+fmt(2-r)+'. Full-shell volume per unit thickness = 2πr(2−r) = '+fmt(2*P*r*(2-r))+'. Full volume = 8π/3.'},[ang('Sweep',290)])
space('C6.4','A curve becomes a surface','Rotate a sloping segment around the z-axis. Why is the slant length used in the lateral area?',field('Top radius',0,2,1.6),({mesh,wire},r,h)=>{let f=(u,v)=>cyl(1+(r-1)*u,v*h*rad,2*u-1);mesh(f,M,9,32);wire(t=>f(t,1));return 'Slant length = '+fmt(hypot(2,r-1))+' · Swept area = '+fmt(h/360*P*(1+r)*hypot(2,r-1))+'. At equal radii this is a cylinder.'},[ang('Sweep',250)])
space('C12.2','Resolve a vector into components','Rotate the coordinate frame. The projection changes on screen. Does the length change?',field('z',-3,3,2),({vec,wire},z)=>{vec([1,2,z]);vec([1,0,0],M);vec([1,2,0],L,[1,0,0]);vec([1,2,z],R,[1,2,0]);return 'v = (1, 2, '+fmt(z)+') · Length √(5 + z²) = '+fmt(hypot(1,2,z))})
space('C12.4','The oriented normal','Turn b around the z-axis. Watch the gold vector switch direction when you reverse the product.',ang('Angle',60),({vec,mesh},a,k)=>{let x=cos(a*rad),y=sin(a*rad);mesh((u,v)=>[u+x*v,y*v,0]);vec([1,0,0],M);vec([x,y,0],L);vec([0,0,y*(k?-1:1)]);return 'Cross product = (0, 0, '+fmt(y*(k?-1:1))+'). Area = '+fmt(abs(y))+'. Parallel vectors give zero.'},[pick('Order','a × b|b × a')])
space('C12.5','Where a line meets a plane','Compare z = 0 with the line (t, 0, 1 + mt). Can you make them parallel?',field('Slope m',-2,2,1,.05),({mesh,wire},m)=>{mesh(flat());wire(t=>[pm(t),0,1+m*pm(t)]);return m?'Intersection at t = '+fmt(-1/m)+(abs(m)<.5?' outside the displayed segment.':'.'):'The line stays one unit above the plane.'})
space('C12.6','Horizontal sections','Slice the surface at z=h. Compare a sphere with a paraboloid and a saddle.',field('Height h',-1,1,.4),({mesh,wire},t,k)=>{
 if(!k){mesh((u,v)=>sph(1,u*tau,v*P),M,28,16);wire(u=>cyl(sqrt(1-t*t),u*tau,t));return 'x² + y² + z² = 1 · Slice radius √(1−h²) = '+fmt(sqrt(1-t*t))}
 if(k===1){mesh((u,v)=>cyl(u*1.4,v*tau,u*u*1.96),M,16,28);if(t>=0)wire(u=>cyl(sqrt(t),u*tau,t));return t<0?'No real slice below the vertex.':'z = x² + y² · Slice radius = '+fmt(sqrt(t))}
 mesh((u,v)=>[2*u-1,2*v-1,(2*u-1)**2-(2*v-1)**2]);for(let s of [-1,1])wire(u=>{let x=(2*u-1)*sqrt(1-abs(t)),y=s*sqrt(x*x+abs(t));return t>=0?[y,x,t]:[x,y,t]});return 'x²−y² = '+fmt(t)+(t?' gives a hyperbola.':' gives the lines y = ±x.')
},[pick('Surface','Sphere|Paraboloid|Saddle')])
space('C12.7','Three names for one point','Compare the distance from the axis with the distance from the origin. Here φ is measured from positive z.',field('Polar φ °',0,180,50),({mesh,wire,vec},p,t,h)=>{p*=rad;t*=rad;let r=h*sin(p),z=h*cos(p);mesh((u,v)=>sph(h,u*tau,v*P),M,22,14,'18');wire(u=>cyl(r,u*tau,z),L);vec(cyl(r,t,z));vec(cyl(r,t,0),M);vec(cyl(r,t,z),R,cyl(r,t,0));return 'Cartesian ('+sph(h,t,p).map(x=>fmt(x,2)).join(', ')+') · Cylindrical r = '+fmt(r)+' · Spherical ρ = '+fmt(h)+(abs(r)<1e-9?' · Azimuth is arbitrary on the axis.':'')},[ang('Azimuth θ',30),field('Radius ρ',.5,2,1.5)])
for(let [i,name,ask] of [[1,'Follow a helix','Trace one turn. How far does the point rise?'],[2,'Tangent to a space curve','Compare the velocity arrow with the direction of travel.'],[3,'The circle of curvature','Compare the helix with its osculating circle. Set rise to zero for a planar circle.'],[4,'Velocity and acceleration','Find the direction of acceleration as the point turns.']]){
space('C13.'+i,name,ask,field('Parameter t',0,6.28,1.6),({wire,vec},t,b)=>{
 let f=t=>[cos(t),sin(t),b*t],p=f(t),v=[-sin(t),cos(t),b],a=[-cos(t),-sin(t),0],r=1+b*b
 wire(u=>f(u*tau),M);vec(p.map((x,j)=>x+v[j]),G,p)
 if(i===4)vec(p.map((x,j)=>x+a[j]),R,p)
 if(i===3)wire(u=>p.map((x,j)=>x+r*((1-cos(tau*u))*a[j]+sin(tau*u)*v[j]/sqrt(r))),L)
 return 'r(t) = (cos t, sin t, bt) · Rise per turn '+fmt(b*tau)+'\nGold velocity · Speed '+fmt(sqrt(r))+' · Distance travelled '+fmt(t*sqrt(r))+(i===3?' · Curvature '+fmt(1/r):i===4?' · Coral acceleration points toward the axis.':'')
},[field('Rise per radian b',0,.5,.25)])
}
for(let [i,name,ask] of [[1,'Level sets','Compare the section at height h with its shadow on the base.'],[3,'Two partial slopes','Compare a slice parallel to x with one parallel to y.'],[4,'A tangent patch','Shrink the tangent patch. How quickly does the gap disappear?'],[6,'The steepest direction','Rotate the gold direction. Compare its slope with the maximum possible slope.'],[7,'Bowl, hill or saddle?','Change a single sign. Does the origin remain a minimum?']]){
space('C14.'+i,name,ask,i===1?field('Height h',0,2,.7):i===7?pick('Shape','Bowl|Hill|Saddle',2):field('Point x',-1,1,.6),({mesh,wire,vec},x,y,t)=>{
 let a=i===7&&x===1?-1:1,b=i===7&&x!==0?-1:1,f=(u,v)=>[u,v,(a*u*u+b*v*v)/2]
 mesh((u,v)=>f(pm(u),pm(v)),M,22,22,'45')
 if(i===1){for(let z of [0,x])wire(u=>cyl(sqrt(2*x),tau*u,z),z?G:L);return 'z = (x² + y²)/2 · Level radius √(2h) = '+fmt(sqrt(2*x))}
 if(i===7){wire(u=>f(pm(u),0),G);wire(u=>f(0,pm(u)),L);return 'z = ('+(a<0?'−':'')+'x² '+(b<0?'−':'+')+' y²)/2 · '+['Minimum','Maximum','Saddle'][x]+' at the origin.'}
 let z=f(x,y)[2],r='z = (x² + y²)/2 · Gradient ('+fmt(x)+', '+fmt(y)+')'
 if(i===3){wire(u=>f(pm(u),y));wire(u=>f(x,pm(u)),L);return r+' · Gold x-slope '+fmt(x)+' · Violet y-slope '+fmt(y)}
 if(i===4){mesh((u,v)=>{let dx=(2*u-1)*t,dy=(2*v-1)*t;return [x+dx,y+dy,z+x*dx+y*dy]},G,7,7);return r+' · Vertical gap at a patch corner = '+fmt(t*t)}
 let h=x*cos(t*rad)+y*sin(t*rad);vec([x+cos(t*rad),y+sin(t*rad),z+h],G,[x,y,z]);return r+' · Directional derivative '+fmt(h)+' · Maximum '+fmt(hypot(x,y))
},i===1||i===7?[]:[field('Point y',-1,1,.5),...(i===6?[ang('Direction')]:i===4?[field('Half width',.05,1,.6)]:[])])
}
space('C14.2','One limit, many paths','Approach the origin on y=mx for f=xy/(x²+y²). Try slopes 0 and 1.',num('Slope m',1),({mesh,wire},m)=>{let z=m/(1+m*m);mesh((u,v)=>cyl(.04+1.94*u,v*tau,sin(2*v*tau)/2),M,9,48);for(let k of [-1,1])wire(u=>cyl(k*(.04+1.94*u),Math.atan(m),z));return 'Path limit m/(1+m²) = '+fmt(z)+'. Different path limits rule out a two-variable limit.'})
space('C15.1','Volume by columns','Refine midpoint columns under z = x² + y² over the unit square.',integer('Divisions',1,10,4),({mesh},n)=>{let v=0;for(let i=0;i<n;i++)for(let j=0;j<n;j++){let h=((i+.5)**2+(j+.5)**2)/n**2;v+=h/n**2;mesh((u,w)=>[(i+u)/n,(j+w)/n,h],G,1,1);for(let k of [0,1])mesh((u,w)=>[(i+(k?u:0))/n,(j+(k?0:u))/n,h*w],M,1,1)}return n*n+' columns · Volume estimate '+fmt(v)+' · Exact 2/3.'})
space('C15.2','One triangle, two orders','Switch the integration order over x + y ≤ 2 in the first quadrant.',field('Slice position',0,2,.75),({mesh},t,k)=>{mesh((u,v)=>[2*u,2*(1-u)*v,1+u],M);mesh((u,v)=>{let x=k?(2-t)*u:t,y=k?t:(2-t)*u;return [x,y,v*(1+x/2)]},G,12,4);return 'Height 1 + x/2 · '+(k?'x from 0 to 2−y':'y from 0 to 2−x')+' · Slice area '+fmt(k?2-t+(2-t)**2/4:(2-t)*(1+t/2))+' · Volume 8/3.'},[pick('Inner variable','y|x')])
space('C15.4','Peel a unit cube','Adjust the upper z bound. How much of the cube is included?',field('Upper z',0,1,.65),gCube)
function gCube(g,h){brick(g,1,1,h);return 'Base area 1 · Height '+fmt(h)+' · Volume '+fmt(h)}
space('C15.5','Two volume elements','Compare how a change in radius stretches a cylindrical or spherical wedge.',field('Outer radius',.5,2,1.5),({mesh},r,k)=>{let f=(u,v,w)=>k?sph(r*u,v*P/2,w*P/3):cyl(r*u,v*P/2,2*w);for(let t of [0,1]){mesh((u,v)=>f(t,u,v),M);mesh((u,v)=>f(u,t,v),L);mesh((u,v)=>f(u,v,t),G)}return (k?'0 ≤ φ ≤ π/3 · Volume scale ρ² sin φ':'Height 2 · Volume scale r')+' · Quarter turn · Volume '+fmt(k?P*r**3/12:P*r*r/2)},[pick('Coordinates','Cylindrical|Spherical')])
space('C15.6','Mass and rotational inertia','Move two equal unit masses away from the z-axis. What stays fixed?',field('Radius',0,2,1),({wire,mesh},r)=>{wire(u=>cyl(r,tau*u,0),L);for(let k of [-1,1])mesh((u,v)=>{let p=sph(.09,u*tau,v*P);p[0]+=k*r;return p},G,12,7);return 'Centre stays at the origin · I = 2r² = '+fmt(2*r*r)})
for(let i of [6,7,8])space('C16.'+i,['Flux through a tilted patch','Boundary and curl','Net flux through a sphere'][i-6],['Tilt a square in a constant upward field.','Compare the oriented disk with its positively traversed boundary in F=(−y,x,0).','Compare a constant field with the position field.'][i-6],i===6?field('Tilt °',0,180,35):field('Radius',.2,2,1),({mesh,vec,wire},r,k)=>{
 let sign=k?-1:1
 if(i===6){let t=r*rad;mesh((u,v)=>[(2*u-1)*cos(t),2*v-1,(1-2*u)*sin(t)]);vec([sign*sin(t),0,sign*cos(t)]);vec([0,0,1.7],L);return 'Area 4 · Violet field · Gold unit normal · Flux '+fmt(sign*4*cos(t))}
 if(i===7){mesh((u,v)=>cyl(r*u,v*tau,0));wire(u=>cyl(r,u*tau,0));vec([0,0,sign]);vec([r,sign*.7,0],L,[r,0,0]);return 'Curl = (0,0,2) · Circulation and oriented flux both equal '+fmt(sign*2*P*r*r)}
 mesh((u,v)=>sph(r,u*tau,v*P),M,22,13,'30');for(let j=0;j<8;j++){let p=cyl(r,j*P/4,0);vec(k?p.map(x=>x*1.4):[...p.slice(0,2),.6],G,p)}return k?'Divergence 3 · Outward flux 4πr³ = '+fmt(4*P*r**3):'Divergence 0 · Net flux 0. Entry and exit cancel.'
},[i===8?pick('Field','Constant|Position'):pick('Orientation','Positive|Reverse')])
function rng(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
function normal(r){return sqrt(-2*log(1-r()))*cos(tau*r())}
function choose(n,k){let v=1;for(let i=1;i<=k;i++)v*=(n-i+1)/i;return v}
function histogram(a,lo,hi,n=22){let bins=Array(n).fill(0);for(let x of a)bins[clamp(floor(n*(x-lo)/(hi-lo)),0,n-1)]++;return bins}
function sampleOptions(){
 return {setup(s,button,render){s.seed=17;s.n=100;for(let j of [1,100,1000])button('+'+j+' trials',()=>{s.n=min(10000,s.n+j);render()});button('New seed',()=>{s.seed++;render()});button('Replay',()=>{s.n=100;render()})},reset(s){s.seed=17;s.n=100},hint:'The same seed repeats the same random sequence. Compare the observed frequencies with the model as you add trials.'}
}
function sim(keys,title,ask,fields,run){add(keys,title,ask,fields,(s,...v)=>{let r=rng(s.seed);return run(s,r,...v)+'\n'+s.n+' trials · Seed '+s.seed},sampleOptions())}
const prob=(n='Success probability',x=.45)=>field(n,0,1,x,.01),size=integer('Sample size n',1,70,12)
for(let [key,title,ask] of [['S7.1','Why averages settle','Draw samples from a skewed exponential population with mean 1. Compare individual readings with their averages.'],['S7.2','Add or average?','Each parcel has a uniform weight between 0 and 2. Follow the spread of a sum as n increases.'],['S7.4','Pockets of change','Each pocket independently holds 1, 5, 10 or 25 cents with equal probability. How does the mean change across samples?'],['S7.5','Counting chips','Each cookie has a binomial count from 12 independent opportunities. How variable are tray averages?'],['S6.4','Measure a sample','Model lengths in centimetres with a normal population of mean 6 and SD 0.5. How much do sample means differ?'],['S1.2','Who gets sampled?','Half the population has response probability 0.2 and half 0.8. What happens if you sample only the second group?'],['S1.5','Repeat a measurement','An instrument reads 10 plus noise with SD 1. Can averaging remove a fixed calibration error?'],['S8.5','Estimate a share','Sample a population where 35% were born locally. Distinguish sample fraction from population fraction.']]){
 sim(key,title,ask,[size,...(key==='S1.2'?[pick('Sampling','All groups|Second group only')]:key==='S1.5'?[field('Instrument bias',-2,2,.5)]:[])],(s,r,n,k)=>{
 let [mu,sd,draw,isSum]=({
 'S7.1':[1,1,()=>-log(1-r())],'S7.2':[1,sqrt(1/3),()=>2*r(),true],'S7.4':[10.25,sqrt(82.6875),()=>[1,5,10,25][floor(4*r())]],'S7.5':[3.6,sqrt(2.52),()=>seq(12,()=>+(r()<.3)).reduce((a,b)=>a+b)],'S6.4':[6,.5,()=>6+.5*normal(r)],'S1.2':[k?.8:.5,k?.4:.5,()=>+(r()<(k?.8:.5))],'S1.5':[10+k,1,()=>10+k+normal(r)],'S8.5':[.35,sqrt(.35*.65),()=>+(r()<.35)]})[key]
 let a=seq(s.n,()=>sum(seq(n,draw))/(isSum?1:n)),m=isSum?n*mu:mu,e=sd*(isSum?sqrt(n):1/sqrt(n)),lo=min(m-3.5*e,...a),hi=max(m+3.5*e,...a),bins=histogram(a,lo,hi,24)
 axes(lo,hi,-max(...bins)*.12,max(...bins)*1.22,false);let dx=(hi-lo)/24;bins.forEach((v,j)=>box(lo+dx*j,0,dx*.95,v,M,'99'));line(m,0,m,ymax,G,2,[5,4]);line(avg(a),0,avg(a),ymax,L,2);for(let j of [.08,.5,.92])label(lo+j*(hi-lo),ymin*.55,fmt(lo+j*(hi-lo),2),B,16)
 let avgCached=avg(a);return 'Gold theoretical centre '+fmt(m)+' · Violet observed centre '+fmt(avg(a))+'\nPredicted SD '+fmt(e)+' · Observed SD '+fmt(sqrt(avg(a.map(t=>(t-avgCached)**2))))+(key==='S1.2'?' · Full population share 0.5.':'')
 })
}
function finiteSample(r,N,n){let a=seq(N);for(let i=0;i<n;i++){let j=i+floor(r()*(N-i));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,n)}
sim('S1.6 S4.5 S4.7','What remains in the deck?','Draw from 52 numbered cards, including 13 hearts. Compare the count of hearts with and without replacement.',[integer('Cards drawn',1,10,5),pick('Return each card?','No|Yes')],(s,r,n,k)=>{
 let a=seq(s.n,()=> (k?seq(n,()=>floor(r()*52)):finiteSample(r,52,n)).filter(x=>x<13).length)
 return discrete(a,seq(n+1,j=>k?choose(n,j)*.25**j*.75**(n-j):choose(13,j)*choose(39,n-j)/choose(52,n)))+' · Expected hearts '+fmt(n/4)})
function discrete(a,ps,offset=0){
 let f=ps.map((_,j)=>a.filter(x=>x===j+offset).length/a.length),h=max(...ps,...f)
 view(-.6,ps.length-.4,-h*.15,h*1.23);ps.forEach((v,i)=>{box(i-.33,0,.66,f[i],M,'88');line(i-.35,v,i+.35,v,G,4);if(ps.length<14||i%2===0)label(i,-.07*h,i+offset,B,17)})
 return 'Mint observed proportions · Gold theoretical probabilities\nObserved mean '+fmt(avg(a))
}
sim('S3.6 S4.8','Which dice totals are likely?','Roll two fair dice repeatedly. A ticket wins when the total matches the selected number.',[integer('Target',2,12,7)],(s,r,k)=>{
 let a=seq(s.n,()=>2+floor(r()*6)+floor(r()*6));return discrete(a,seq(11,j=>(6-abs(5-j))/36),2)+'\nTarget hits '+a.filter(x=>x===k).length+' · Probability '+(6-abs(k-7))+'/36.'})
sim('S4.4','How long until success?','Each trial records the number of attempts up to and including the first success.',[field('Probability',.05,1,.3)],(s,r,p)=>{let a=seq(s.n,()=>p===1?1:1+floor(log(1-r())/log(1-p)));return discrete(a,seq(12,i=>p*(1-p)**i),1)+' · Expected '+fmt(1/p)+'\nOnly attempts 1–12 shown. Longer waits: '+a.filter(x=>x>12).length})
sim('T7.10','Repeat an experiment','How does the most likely number of successes change with p?',[integer('Trials per experiment',1,16,8),prob()],(s,r,n,p)=>{let a=seq(s.n,()=>sum(seq(n,()=>+(r()<p))));return discrete(a,seq(n+1,i=>choose(n,i)*p**i*(1-p)**(n-i)))+' · Expected '+fmt(n*p)})
sim('A13.7 T7.5 T7.11','A fair price for a spin','A gold sector wins 10 points. Each spin costs 3. Compare the running return with its long-run value.',[prob('Gold share',.3)],(s,r,p)=>{
 let a=seq(s.n,()=>+(r()<p)),h=sum(a);view(-5,5,-2.8,2.8);circle(-2,0,1.88);path([[-2,0],...seq(151,j=>[-2+1.88*cos(tau*p*j/150),1.88*sin(tau*p*j/150)]),[-2,0]],G,2,G+'99')
 box(1,-1.8,.8,3.6*p,G,'aa');box(2.5,-1.8,.8,3.6*h/s.n,M,'aa');label(1.4,-2.1,'Model');label(2.9,-2.1,'Run')
 return h+' wins · Observed '+pct(h/s.n)+' · Theoretical '+pct(p)+'\nNet mean '+fmt(10*h/s.n-3)+' · Expected net 10p − 3 = '+fmt(10*p)})
sim('S5.4','Area predicts frequency','For X uniform on [0,1], compare the shaded proportion with repeated draws.',[prob('Upper bound',.6)],(s,r,x)=>{let a=seq(s.n,r),bins=histogram(a,0,1,20);view(0,1,0,max(...bins)*1.2);bins.forEach((b,j)=>box(j/20,0,.048,b,M));box(0,0,x,ymax,G);return 'P(X ≤ '+fmt(x)+') = '+fmt(x)+' · Observed '+pct(a.filter(t=>t<=x).length/s.n)})
sim('S8.1 S8.3','Which intervals capture the truth?','Each row is one sample. Gold marks the fixed parameter. Coral intervals miss it.',[integer('Sample size',10,160,40),pick('Confidence','90%|95%|99%',1)],(s,r,n,j)=>{
 let binary=s.id==='S8.3',m=binary?.4:0,z=[1.644854,1.959964,2.575829][j],a=seq(s.n,()=>{let x=binary?sum(seq(n,()=>+(r()<m)))/n:normal(r)/sqrt(n),e=z*(binary?sqrt(x*(1-x)/n):1/sqrt(n));return [x,e,abs(x-m)<=e]})
 let last=a.slice(-35),h=max(...last.map(([x,e])=>abs(x-m)+e),.001)*1.1
 view(m-h,m+h,0,36);line(m,0,m,36,G);last.forEach(([x,e,ok],i)=>{line(x-e,i+1,x+e,i+1,ok?M:R,2);dot(x,i+1,ok?M:R,3)})
 return 'Coverage '+pct(a.filter(x=>x[2]).length/a.length)+' · Last 35 or fewer shown · Truth '+m+(binary?'\nWald interval. '+a.filter(([x])=>min(x,1-x)*n<9.999).length+' samples have fewer than ten successes or failures.':' · Known σ = 1.')})
sim('S9.6','False alarms under the null','Generate standard normal z statistics under H₀. How often does a two-sided test reject?', [pick('Significance','10%|5%|1%',1)],(s,r,j)=>{let z=[1.644854,1.959964,2.575829][j],a=seq(s.n,()=>normal(r));axes(-4,4,-.06,.5);curve(x=>exp(-x*x/2)/sqrt(tau));for(let k of [-z,z])line(k,0,k,.42,R);a.slice(-140).forEach((x,i)=>dot(x,.012*(i%7+1),abs(x)>z?R:M,3));return 'Two tails beyond ±'+fmt(z)+' · Rejection rate '+pct(a.filter(x=>abs(x)>z).length/a.length)+' · Dots show up to 140 recent results.'})
function fit(x,y){let a=avg(x),b=avg(y),u=sum(x.map(t=>(t-a)**2)),v=sum(y.map(t=>(t-b)**2)),w=sum(x.map((t,i)=>(t-a)*(y[i]-b)));return [w/u,b-a*w/u,w/sqrt(u*v)]}
function variance(a){let m=avg(a);return sum(a.map(x=>(x-m)**2))/(a.length-1)}
function anova(g){let m=avg(g.flat()),between=sum(g.map(a=>a.length*(avg(a)-m)**2))/(g.length-1),within=sum(g.map(a=>variance(a)*(a.length-1)))/(g.flat().length-g.length);return between/within}
for(let [id,title,ask] of [['S11.7','How fair is this die?','Pool six face counts into one goodness-of-fit statistic.'],['S11.8','Is club choice independent?','Shuffle four club A and four club B cards between two equal groups.'],['S12.3','Break the pairing','Shuffle response values among fixed x values. How unusual is the observed correlation?'],['S13.5','Exchange the group labels','Shuffle nine scores into three groups of three. Can chance explain the observed F ratio?']]){
sim(id,title,ask,[integer('Observed pattern',1,3,2)],(s,r,k)=>{
 let chi=id==='S11.7',corr=id==='S12.3',club=id==='S11.8',val
 if(chi)val=arr=>sum(arr.map(v=>(v-10)**2/10))
 else if(club)val=arr=>2*(sum(arr.slice(0,4))-2)**2
 else if(corr)val=a=>abs(fit(seq(a.length),a)[2])
 else val=a=>anova([a.slice(0,3),a.slice(3,6),a.slice(6)])
 let base=chi?[10-k,10+k,10-2*k,10+2*k,10,10]:club?[[0,1,0,1,1,0,1,0],[1,1,1,0,1,0,0,0],[1,1,1,1,0,0,0,0]][k-1]:[[1,7,5,8,4,2,6,3,9],[1,4,3,7,2,6,8,9,5],[1,2,3,4,5,6,7,8,9]][k-1]
 let obs=val(base),arr=seq(s.n,()=>{if(chi){let a=Array(6).fill(0);for(let i=0;i<60;i++)a[floor(r()*6)]++;return val(a)}return val(finiteSample(r,base.length,base.length).map(i=>base[i]))}),hi=max(...arr,obs,1)*1.08
 let bins=histogram(arr,0,hi,28);bars(bins);line(28*obs/hi,0,28*obs/hi,ymax,G,3)
 return 'Input: '+base.join(', ')+'\nGold observed '+(corr?'|r|':chi||club?'χ²':'F')+' = '+fmt(obs)+' · Null histogram 0 to '+fmt(hi,2)+'\nFraction at least as large: '+pct(arr.filter(x=>x>=obs-1e-8).length/s.n)
})}
for(let [keys,name,xlabel,ylabel,scale] of [['A4.3 A4.5 S12.2 S12.4 S12.5 T8.8','What changes a fitted line?','x','y',1],['S12.6','Does distance predict time?','Distance (km)','Time (min)',5],['S12.7','What does another page cost?','Hundreds of pages','Price ($)',10]]){
add(keys,name,'Drag the gold observation. Inspect the vertical residuals and try predicting beyond the observed range.',[field(xlabel,1,10,7,.1),field(ylabel,0,10*scale,6*scale,.1),field('Predict at x',0,11,4,.1),pick('Gold point','Include|Omit')],(s,x,y,p,k)=>{
 let u=[1,2,3,4,5,6],v=[1,3,2,4,6,5].map(a=>a*scale);if(!k){u.push(x);v.push(y)}
 let [m,b,r]=fit(u,v),f=x=>m*x+b;axes(-.55,11.5,-.65*scale,11*scale);curve(f)
 u.forEach((z,i)=>{line(z,f(z),z,v[i],L,3);dot(z,v[i],i===6?G:W,i===6?9:5)});dot(p,f(p),R,7,true)
 return 'ŷ = '+fmt(m,3)+'x '+(b<0?'− ':'+ ')+fmt(abs(b),3)+' · r = '+fmt(r,3)+'\n'+(k?'Point omitted':'Gold residual = '+fmt(y-f(x)))+' · Prediction '+fmt(f(p))+(p<min(...u)||p>max(...u)?' · Extrapolation':' · Within observed range')
},{drag(s,x,y){s.v[0]=clamp(round(10*x)/10,1,10);s.v[1]=clamp(round(10*y)/10,0,10*scale);s.v[3]=0}})}
add('S2.3 S2.4 S2.5 S2.6 S2.7 S8.4 T8.3 T8.4','What does one value change?','Drag the gold observation. Compare the box plot, mean and median as the distribution becomes skewed.',[field('Observation',0,50,18,.1),field('Scale',.5,2,1,.1)],(s,x,k)=>{
 let a=[2,3,4,5,6,7,9,11,x].map(t=>t*k).sort((a,b)=>a-b),l=(a[1]+a[2])/2,h=(a[6]+a[7])/2,r=1.5*(h-l),u=a.filter(t=>t>=l-r&&t<=h+r)
 view(-3*k,53*k,0,10);for(let i=0;i<=50;i+=5){line(i*k,1,i*k,9,grid);label(i*k,.56,fmt(i*k),B,16)}
 line(u[0],6,u.at(-1),6);for(let t of [u[0],u.at(-1)])line(t,5.4,t,6.6);box(l,4.8,h-l,2.4,M);line(a[4],4.8,a[4],7.2,W,4)
 a.forEach((t,j)=>{dot(t,2+(j%3)*.42,near(t,x*k)?G:M,6);if(!u.includes(t))dot(t,6,G,7,true)})
 line(avg(a),1,avg(a),8,L,3);label(24*k,9,'Violet mean  ·  White median  ·  Open outliers',W,18)
 return 'Mean '+fmt(avg(a),2)+' · Median '+fmt(a[4])+' · Sample SD '+fmt(sqrt(variance(a)),3)+'\nQ₁ '+fmt(l)+' · Q₃ '+fmt(h)+' · IQR '+fmt(h-l)+' · Whiskers '+fmt(u[0])+' to '+fmt(u.at(-1))+'\nQuartiles use the two halves excluding the median. Whiskers use the 1.5 IQR rule.'
},{drag(s,x){s.v[0]=clamp(round(x/s.v[1]*10)/10,0,50)}})
add('S1.1 S1.3 T6.1','Which group is the whole?','Count results in a sample of 40. Compare a relative frequency with the percentage it represents.',[integer('Yes responses',0,40,14)],(s,k)=>{for(let j=0;j<40;j++)dot(70+51*(j%10),260-48*floor(j/10),j<k?G:B,14);box(45,36,510,25,B);box(45,36,510*k/40,25,M,'aa');return k+' yes · '+(40-k)+' no · Relative frequency '+fmt(k/40)+' = '+pct(k/40)+'. The population percentage is still unknown.'})
add('S4.2','Balance the expected payout','Adjust the chance of winning 10 points. The entry fee is 4. When is the game fair?',[prob()],(s,p)=>{view(-6,8,-3,4);line(-4,0,6,0,B,4);dot(-4,0,R,5+30*(1-p));dot(6,0,M,5+30*p);label(-4,1.4,'Lose 4');label(6,1.4,'Gain 6');arrow(10*p-4,-2,10*p-4,-.3,G);label(1,3,'Balance point = expected net gain');return 'E(X) = '+fmt(10*p-4)+' · SD = '+fmt(10*sqrt(p*(1-p)))+' · Break-even at p = 0.4.'})
add('S13.4','Swap the two samples','Compare the ratio of sample variances. Which degrees of freedom belong with the numerator?',[field('SD of A',.1,5,2),field('SD of B',.1,5,1),pick('Ratio','A / B|B / A')],(s,a,b,k)=>{bars([a*a,b*b]);return 'Variances A and B · F = '+fmt(k?b*b/a/a:a*a/b/b)+' · df '+(k?'(14, 9)':'(9, 14)')+' for sample sizes 10 and 15.'})
function parseFunction(text){
 const t=text.replaceAll('−','-').replaceAll('²','^2').replaceAll('³','^3').replaceAll('π','pi').toLowerCase().match(/[a-z]+|\d*\.?\d+|[^\s]/g)||[]
 const ops={sin,cos,tan,exp,ln:log,sqrt,abs,atan:Math.atan};let i=0
 if(t.length>65)throw Error()
 function term(p=0){
 let token=t[i++],f
 if(token==='-'||token==='+'){let a=term(3);f=x=>token==='-'?-a(x):a(x)}
 else if(token==='x')f=x=>x
 else if(token==='pi'||token==='e'||Number.isFinite(+token)){let v=token==='pi'?P:token==='e'?Math.E:+token;f=()=>v}
 else if(token==='('||Object.hasOwn(ops,token)){if(token!=='('&&t[i++]!=='(')throw Error();let a=term();if(t[i++]!==')')throw Error();f=token==='('?a:x=>ops[token](a(x))}
 else throw Error()
 while(i<t.length&&t[i]!==')'){
 let op=t[i],q=op==='+'||op==='-'?1:op==='*'||op==='/'?2:op==='^'?4:0
 if(!q)throw Error();if(q<p)break;i++;let a=f,b=term(op==='^'?4:q+1)
 f=x=>op==='+'?a(x)+b(x):op==='-'?a(x)-b(x):op==='*'?a(x)*b(x):op==='/'?a(x)/b(x):a(x)**b(x)
 }return f}
 let f=term();if(i!==t.length)throw Error();return f
}
function editable(initial,second){
 function setup(s,button,render,q){
 let el=q('.equation');el.innerHTML='<label>f(x)<input maxlength="80"></label>'+(second?'<label>g(x)<input maxlength="80"></label>':'')+'<p role="alert"></p>'
 let [a,b]=el.querySelectorAll('input'),msg=el.querySelector('p')
 function apply(){try{let f=parseFunction(a.value),g=b?parseFunction(b.value):()=>0;s.f=f;s.g=g;msg.textContent='';render()}catch{msg.textContent='Check the expression. Use * for multiplication and parentheses for functions. The last valid graph remains.'}}
 button('Plot',apply);el.onkeydown=e=>{if(e.key==='Enter')apply()};s.restore=()=>{a.value=initial;if(b)b.value=second;apply()};s.restore()}
 return {setup,reset:s=>s.restore(),hint:'Try x^2, sin(x), exp(x), ln(x), abs(x) or sqrt(x). Use * for products and radians for angles. Numerical estimates assume smoothness on the interval.'}
}
function derivative(f,x){let h=.00001,l=(f(x)-f(x-h))/h,r=(f(x+h)-f(x))/h;return abs(l-r)<.001*(1+abs(l+r))?(r+l)/2:NaN}
function area(f,a,b,n=360){return (b-a)/n*sum(seq(n,i=>f(a+(i+.5)*(b-a)/n)))}
for(let [id,title,expr,ask] of [
 ['A3.3 C2.1 C3.1 A14.4','From chord to tangent','x^2','Let h shrink to zero. Which expression stops being defined?'],
 ['C3.2','Draw the derivative','x^3/3-x','Where is the tangent horizontal? Compare it with the violet derivative.'],
 ['C3.4','Velocity from position','x^2-2*x','Find the point at which the object reverses direction.'],
 ['C3.5','The slope of sine','sin(x)','Follow one period. Where does the derivative change sign?'],
 ['C3.9','Growth and rate','exp(x)','Compare the derivative with the original. Try exp(2*x).'],
 ['C4.2','How local is linear?','sin(x)','Compare the gold tangent prediction with the actual function at x+h.'],
 ['C4.5','Slope, curvature and turning points','x^3/3-x','Compare mint f, violet f′ and coral f″. Is a zero of f″ always an inflection?'],
 ['C4.10','A family with the same slope','cos(x)','Shift the violet accumulated integral vertically. Its derivative stays mint.'],
 ['C5.3','Watch area become a function','2*x','Move the bound x. The violet curve gives accumulated signed area from 0. Compare its slope with the mint height.'],
 ['C5.4','Motion and net change','sin(x)','Accumulate velocity from 0 to x. What happens when the graph goes below zero?']
]){
 let integ=/C4.10|C5.[34]/.test(id),chord=id.startsWith('A3.3'),local=id==='C4.2'
 add(id,title,ask,[field('Position x',-3.5,3.5,.7,.001),...(chord||local?[field('Step h',-2,2,1,.001)]:id==='C4.10'?[num('Constant C',0)]:[])],(s,x,h=0)=>{
 let f=s.f,y=f(x),m=derivative(f,x),v=f(x+h),d=(v-y)/h,offset=id==='C4.10'?h:0;axes(-5,5,-4,4)
 if(integ){
  let u=area(f,0,x);for(let i=0;i<80;i++){let a=i*x/80,b=f(a);if(Number.isFinite(b))line(a,0,a,b,b*x>=0?M+'66':R+'66',3)}
  curve(f);curve(t=>area(f,0,t,90)+offset,L,-5,5,2.5,220)
  if(Number.isFinite(y+u)){dot(x,y);dot(x,u+offset,L);curve(t=>u+offset+y*(t-x),G,x-.65,x+.65,2)}
  return 'f(x) = '+fmt(y)+' · Accumulated integral ≈ '+fmt(u)+'\nViolet height ≈ '+fmt(u+offset)+' · Tangent slope equals f(x) where f is continuous.'
 }
 curve(f);if(!chord&&!local){curve(t=>derivative(f,t),L);if(Number.isFinite(m))dot(x,m,L);if(id==='C4.5')curve(t=>derivative(z=>derivative(f,z),t),R)}
 if(Number.isFinite(m))curve(t=>y+m*(t-x),G,x-1.6,x+1.6,2)
 if(Number.isFinite(y))dot(x,y,G)
 if(chord||local){if(chord&&Number.isFinite(d))curve(t=>y+d*(t-x),L,x-2,x+2,2);if(Number.isFinite(v))dot(x+h,v,L)}
 return 'f(x) = '+fmt(y)+' · Estimated slope '+fmt(m)+(chord?'\nSecant slope '+fmt(d)+(h===0?' at h=0. Use the limit.':''):local?'\nPrediction '+fmt(y+m*h)+' · Actual '+fmt(v)+' · Error '+fmt(v-y-m*h):'')+(!Number.isFinite(m)?'\nNo stable two-sided slope detected. Check the domain or a corner.':'')
 },{...editable(expr),...drag(),play:0})
}
for(let id of ['C5.1','C5.2','C6.1','C7.6']){
 let between=id==='C6.1'
 add(id,between?'Which curve is on top?':id==='C7.6'?'Compare numerical methods':id==='C5.2'?'Orientation and signed area':'How do rectangles converge?',between?'Gold marks where g exceeds f. Compare geometric area with the signed difference.':'Adjust both bounds. Compare a coarse sum with a fine midpoint estimate. Use continuous functions on the entire interval.',[field('From a',-3,3,0),field('To b',-3,3,1),integer('Subintervals',1,90,8),pick('Method','Left|Right|Midpoint|Trapezoid|Simpson',1)],(s,a,b,n,k)=>{
 let f=x=>s.f(x)-s.g(x);if(k===4&&n%2)n++;let dx=(b-a)/n,total=0;axes(-3.4,3.4,-2,4)
 for(let i=0;i<n;i++){
 let x=a+i*dx,u=x+dx,m=(x+u)/2,h=[x,u,m][k]??m,v=f(h),l=k>=3?f(x):v,r=k>=3?f(u):v,base=s.g(h)
 total+=dx*(k===4?(l+4*v+r)/6:(l+r)/2)
 if(Number.isFinite(v+l+r+base)){
 let pts=[[x,base],[x,base+l],[u,base+r],[u,base],[x,base]]
 if(k===4){if(i%2)continue;let z=f(x+2*dx);if(!Number.isFinite(z))continue;pts=[[x,s.g(x)],...seq(17,j=>{let t=j/8;return [x+t*dx,s.g(x+t*dx)+l*(t-1)*(t-2)/2-r*t*(t-2)+z*t*(t-1)/2]}),[x+2*dx,s.g(x+2*dx)],[x,s.g(x)]]}
 path(pts,v>=0?M:G,1,v>=0?M+'30':G+'45')}
 }
 if(k===4)total=dx/3*sum(seq(n+1,j=>(j===0||j===n?1:j%2?4:2)*f(a+j*dx)))
 curve(s.f,M);if(between)curve(s.g,L)
 let ref=area(f,a,b,2048);return n+' subintervals · Signed sum '+fmt(total,6)+' · Fine estimate '+fmt(ref,6)+'\n'+(between?'Geometric area ≈ '+fmt(abs(area(x=>abs(f(x)),a,b,2048))):'Absolute difference ≈ '+fmt(abs(total-ref),6))+(k===4?' · Simpson uses an even count.':'')})
 labs[id].setup=editable(between?'x':'x^2',between?'x^2':null).setup;labs[id].reset=s=>s.restore();labs[id].hint='Use explicit products, e.g. 2*x. Finite samples cannot detect every discontinuity. Avoid singularities.'
}
add('C8.2','Follow the slope field','Choose the initial point and compare Euler steps with the exact solution. Drag to restart elsewhere.',[field('Initial x',-3,1,-2),field('Initial y',-2,2,.5),field('Step',.05,1,.5,.05),pick('Equation','y′ = y|y′ = x|y′ = x − y',2)],(s,x,y,h,k)=>{
 let f=(x,y)=>[y,x,x-y][k];axes(-4,4,-3,3);for(let i=-4;i<=4;i+=.4)for(let j=-3;j<3;j+=.4){let m=f(i,j),u=.14/hypot(1,m);line(i-u,j-u*m,i+u,j+u*m,B,1.4)}
 let sol=t=>[y*exp(t-x),y+(t*t-x*x)/2,t-1+(y-x+1)*exp(x-t)][k];curve(sol);dot(x,y)
 let p=[[x,y]];for(let i=x;i<4-h+1e-8;i+=h){y+=h*f(i,y);p.push([i+h,y]);dot(i+h,y,G,3)}
 path(p,G,2);let u=p.at(-1)[0];return 'Mint exact · Gold Euler · At x = '+fmt(u)+'\nApproximation '+fmt(y)+' · Exact '+fmt(sol(u))+' · Error '+fmt(abs(y-sol(u)))
},{drag(s,x,y){s.v[0]=clamp(x,-3,1);s.v[1]=clamp(y,-2,2)}})
add('C4.9','Newton’s staircase','Follow each tangent to the horizontal axis, then back to the curve. Change the initial guess.',[field('Start',-3,3,2),integer('Steps',0,8,2)],(s,x,n)=>{
 axes(-4,4,-3,5);curve(s.f);dot(x,s.f(x));for(let i=0;i<n;i++){let m=derivative(s.f,x);if(!Number.isFinite(m)||abs(m)<1e-8)return 'No usable slope at '+fmt(x)+'. Choose another start.'
 let t=x-s.f(x)/m;line(x,s.f(x),t,0,G);line(t,0,t,s.f(t),L,2,[4,4]);x=t}
 if(Number.isFinite(x))dot(x,0);return 'x after '+n+' steps ≈ '+fmt(x,7)+' · Residual '+fmt(s.f(x),7)+'. A small step alone does not prove convergence.'
},{...editable('x^2-2'),play:1})
const probe=field('Input x',-3,3,1),base=field('Base',.2,4,2,.05)
function graph(keys,title,ask,fields,fn,opts=drag()){
 add(keys,title,ask,fields,(s,...v)=>{axes(-5,5,-4,5);return fn(...v)},opts)
}
graph('A3.1 C1.1','How many outputs?','Move the vertical test line. One input cannot have two different outputs in a function.',[probe,pick('Relation','Parabola|Circle|Square root')],(x,k)=>{
 let a=k===0?[x*x]:k===1?abs(x)>2?[]:abs(x)===2?[0]:[sqrt(4-x*x),-sqrt(4-x*x)]:x<0?[]:[sqrt(x)]
 if(k===1)circle(0,0,2);else curve(t=>k?sqrt(t):t*t)
 line(x,-4,x,5,G);a.forEach(y=>dot(x,y));return 'At x = '+fmt(x)+': '+(a.map(t=>fmt(t)).join(', ')||'outside the domain')+'. '+(k===1?'The whole circle fails the test.':'This relation is a function.')})
graph('A3.2','Project a graph onto its axes','Move the starting point of a square-root curve. The projections show every attainable input and output.',[num('Endpoint h',0),num('Height k',1)],(h,k)=>{curve(x=>sqrt(x-h)+k,M,h,5);dot(h,k);arrow(h,0,4.8,0,G);arrow(0,k,0,4.7,L);return '√(x − h) + k · Gold domain ['+fmt(h)+', ∞) · Violet range ['+fmt(k)+', ∞)'})
graph('A3.5 A3.6 A5.1 C1.2','Translate, stretch and reflect','Drag the anchor of the mint graph. Compare it with the violet parent. Which change reverses its orientation?',[num('Horizontal h',1),num('Vertical k',-1),num('Scale a',1),pick('Parent','Square|Absolute value|Cube|Square root')],(h,k,a,j)=>{let f=x=>[x*x,abs(x),x**3,sqrt(x)][j];curve(f,L);curve(x=>a*f(x-h)+k);dot(h,k);return 'g(x) = a f(x − h) + k · Anchor ('+fmt(h)+', '+fmt(k)+')'+(a===0?' · Constant on its domain.':a<0?' · Reflected vertically.':'')},{drag(s,x,y){s.v[0]=clamp(x,-4,4);s.v[1]=clamp(y,-4,4)}})
labs['A3.6']={...labs['A3.6'],fields:[...labs['A3.6'].fields.slice(0,3),pick('Parent','Square|Absolute value|Cube|Square root',1)]}
graph('A3.7 A5.7 C1.4 C3.7','Reverse the coordinates','Choose a branch of y=x². Move the point and compare slopes after reflection in y=x.',[field('Point magnitude',0,2,1.2),pick('Branch','Right|Left')],(x,k)=>{x*=k?-1:1;curve(t=>t,B);curve(t=>t*t,M,k?-3:0,k?0:3);curve(t=>(k?-1:1)*sqrt(t),L,0,5);line(x,x*x,x*x,x,G,1,[4,5]);dot(x,x*x);dot(x*x,x,L);return 'Inverse point ('+fmt(x*x)+', '+fmt(x)+') · Original slope '+fmt(2*x)+' · Inverse slope '+(x?fmt(1/(2*x)):'undefined at the vertex')})
add('A3.4 C3.6 C14.5','Follow the dependency','Move the input. Read the rate on each arrow before combining them.',[field('Input t',-2,2,.8)],(s,x)=>{
 let k=s.id==='C14.5',j=s.id==='A3.4',a=j?2*x:x*x,b=k?a:j?a+1:sin(a)
 ;[x,a,b].forEach((v,i)=>{let u=90+210*i;box(u-67,110,134,110,i?M:L);label(u,185,[['t','2t','2t + 1'],['t','u = t²','sin u'],['x=y=t','xy','z=t²']][k?2:j?0:1][i]);label(u,143,fmt(v),G);if(i<2)arrow(u+68,165,u+141,165)})
 label(300,272,k?'Both coordinates change together':j?'Double, then add one':'Multiply the two local rates',M)
 return k?'dz/dt = y dx/dt + x dy/dt = 2t = '+fmt(2*x):j?'The output is '+fmt(b)+'. Reversing the order gives '+fmt(2*(x+1))+'.':'du/dt = '+fmt(2*x)+' · dy/du = '+fmt(cos(a))+' · dy/dt = '+fmt(2*x*cos(a))
},{play:0})
graph('A2.5 A2.11','Roots and sign intervals','Slide the vertex across the axis. Where is (x − h)² + k negative?',[num('Vertex h',0),num('Height k',-1)],(h,k)=>{curve(t=>(t-h)**2+k);dot(h,k);if(k>0)return 'No real roots. The expression is always positive.';let r=sqrt(-k);line(h-r,0,h+r,0,G,5);for(let t of [h-r,h+r])dot(t,0,G,6,true);return k?'Roots '+fmt(h-r)+' and '+fmt(h+r)+' · Negative strictly between them.':'One double root at '+fmt(h)+'. The expression is never negative.'})
graph('A5.2 A5.3 A5.5','Touch or cross?','Change the multiplicity of the movable root. What if the two roots coincide?',[num('Root r',1),integer('Multiplicity m',1,5,2)],(r,n)=>{curve(x=>(x+1)*(x-r)**n);dot(-1,0);dot(r,0);let m=n+(near(r,-1)?1:0);return '(x + 1)(x − r)ᵐ · Multiplicity at r is '+m+'. The graph '+(m%2?'crosses':'touches')+' the axis there. Degree '+(n+1)+'.'})
graph('A2.7','Where is the distance small?','Adjust the centre and radius in |x − c| < r. Why are the endpoints open?',[num('Centre c',0),field('Radius r',0,3,2)],(x,r)=>{curve(t=>abs(t-x));line(-5,r,5,r,L);line(x-r,0,x+r,0,G,5);for(let t of [x-r,x+r])dot(t,0,G,6,true);return r?'Solution ('+fmt(x-r)+', '+fmt(x+r)+')':'No number has negative distance.'})
graph('A2.10','Which side is positive?','Move the zero of (x − a)/(x − 2). The denominator always excludes 2.',[num('Zero candidate a',-1)],a=>{curve(x=>(x-a)/(x-2),M,-5,5,3,700,[2]);if(a!==2){line(2,-4,2,5,R,2,[4,4]);line(a,0,2,0,G,4);dot(a,0);dot(2,0,R,6,true)}else dot(2,1,G,7,true);return 'For values ≤ 0: '+(a<2?'['+fmt(a)+', 2)':a===2?'empty set. The graph is 1 except at 2.':'(2, '+fmt(a)+']')})
graph('A4.1 A4.2 A4.4 A2.1 S12.1','Two points determine a line','Drag the second point. What happens to rise over run as the horizontal separation vanishes?',[num('Second x',2),num('Second y',2),num('First y',-1)],(x,y,b)=>{let m=(y-b)/x;if(x)curve(t=>b+m*t);else if(y!==b)line(0,-4,0,5);line(0,b,x,b,L);line(x,b,x,y,G);dot(0,b,M);dot(x,y);return 'Rise '+fmt(y-b)+' · Run '+fmt(x)+' · '+(x?'Slope '+fmt(m)+' · Intercept '+fmt(b):y===b?'Coincident points do not determine a line.':'Vertical line, undefined slope.')},{drag(s,x,y){s.v[0]=clamp(round(x*10)/10,-4,4);s.v[1]=clamp(round(y*10)/10,-4,4)}})
graph('A2.3 A11.1 T5.9','Where are the two values equal?','Compare two linear rules. Move the slope and starting value of the mint line.',[num('Rate m',2),num('Initial b',-1)],(m,b)=>{curve(t=>t+1,L);curve(t=>m*t+b);let x=(1-b)/(m-1);if(m!==1)dot(x,x+1);return 'Compare mx + b with x + 1. '+(m===1?b===1?'Same line, infinitely many solutions.':'Parallel lines, no solution.':'Equal at ('+fmt(x)+', '+fmt(x+1)+'). Only nonnegative x makes sense for time.')},{})
graph('A11.3','Line meets circle','Drag a horizontal line from below the circle to above it. Count distinct solutions.',[num('Height',1)],h=>{param(t=>[2*cos(t),2*sin(t)]);line(-5,h,5,h,L);let u=sqrt(4-h*h);if(abs(h)<=2)for(let x of [u,-u])dot(x,h);return 'x²+y²=4, y='+fmt(h)+' · '+(abs(h)>2?'No real intersections':abs(h)===2?'Tangent at x=0':'x = ±'+fmt(u))},drag(0,1))
add('A5.8','Scale one quantity','Double x. Does the product or the quotient remain fixed?',[field('Positive x',.2,5,1),field('Constant k',.1,3,1)],(s,x,k)=>{axes(-.5,6,-1,7);curve(t=>k*t,M,0,6);curve(t=>k/t,L,.01,6);dot(x,k*x,M);dot(x,k/x,L);return 'Direct y=kx: '+fmt(k*x)+' · Inverse y=k/x: '+fmt(k/x)+'\nMint keeps y/x fixed. Violet keeps xy fixed.'},drag())
add('A6.1 A6.2 A6.3 A6.4 C1.5','Exponential and inverse','Move the input and compare exchanged coordinates. The violet graph is the reflection of the mint graph.',[field('x',-3,3,1),base,num('Vertical shift',0)],(s,x,b,h)=>{axes();curve(t=>t,B);curve(t=>b**t+h);if(b!==1)curve(t=>log(t-h)/log(b),L,max(h+.0001,-6),6);let y=b**x+h;dot(x,y);if(b!==1)dot(y,x,L);line(-6,h,6,h,G,1,[5,5]);return b===1?'The function is constant. Base 1 has no logarithm.':'y = bˣ + h = '+fmt(y)+' · Inverse logᵦ(x − h) requires x > '+fmt(h)+'. Inverse point ('+fmt(y)+', '+fmt(x)+').'},{...drag(),play:0})
graph('A6.6','Solve by intersection','Compare bˣ with a target value. When is there no solution?',[base,num('Target',2)],(b,h)=>{curve(t=>b**t);line(-5,h,5,h,G);if(h<=0)return 'Exponential values are positive.';if(b===1)return h===1?'All real x work.':'No solution.';let x=log(h)/log(b);dot(x,h);return 'x = ln(target)/ln(b) ≈ '+fmt(x)}, {})
add('A6.7 C6.8','How long until the amount halves?','Change the half-life and inspect the value at time t.',[field('Time',0,12,4),field('Half-life',1,6,2)],(s,x,h)=>{axes(-1,13,-12,115);let f=t=>100*.5**(t/h);curve(f,M,0,13);for(let t=h;t<=12;t+=h)dot(t,f(t),L,4);dot(x,f(x));return 'After '+fmt(x/h)+' half-lives, '+fmt(f(x))+'% remains.'},{...drag(),play:0})
add('A6.8','Does one growth factor fit?','Move the last observation. Compare a log-linear fit with the original data.',[field('Last y',0,90,32)],(s,y)=>{axes(-1,6,-10,100);let u=[0,1,2,3,4],v=[2,4,8,16,y];u.forEach((x,i)=>dot(x,v[i]));if(!y)return 'Cannot take log 0. A positive exponential fit requires positive observations.';let [m,b]=fit(u,v.map(Math.log));curve(t=>exp(b+m*t));return 'Log-scale least squares gives y ≈ '+fmt(exp(b))+' × '+fmt(exp(m))+'ˣ. The fit minimises squared log errors.'},drag(0,1))
const names=['sin','cos','tan','cot','sec','csc']
function ratios(t){let a=sin(t),b=cos(t),div=(x,y)=>abs(y)<1e-10?NaN:x/y;return [a,b,div(a,b),div(b,a),div(1,b),div(1,a)]}
add('A7.1 A7.3 A7.4 A8.2 C1.3','One angle, six ratios','Drag the gold point round the circle. Select a trace and compare the values just before and after a quarter turn.',[ang('Angle θ',60),pick('Trace',names.join('|'))],(s,a,k)=>{
 let t=a*rad,u=cos(t),v=sin(t),f=x=>ratios(x)[k];view(-1.6,5.55,-2,2)
 line(-1.3,0,5.3,0,B);line(0,-1.35,0,1.35,B);circle(0,0,1,L);path([[0,0],[u,v],[u,0]],G);dot(u,v)
 let X=t=>1.55+t*3.7/tau
 for(let j=0;j<5;j++){let x=X(j*P/2),pole=!Number.isFinite(f(j*P/2));line(x,-1.55,x,1.55,pole?R:grid,1.5,[4,4]);label(x,-1.78,j*90+'°',B,16)}
 let h=f(t);curve(x=>f((x-1.55)*tau/3.7),M,1.55,5.25,3,720);line(X(t),-1.55,X(t),1.55,G,1)
 if(Number.isFinite(h)){if(k===0)line(u,v,X(t),v,G,1,[4,4]);dot(X(t),h)}
 label(0,1.66,fmt(a,1)+'°',G);label(3.35,1.77,names[k]+' θ = '+fmt(h),M)
 return 'θ = '+fmt(t)+' radians · Arc length '+fmt(t)+' on the unit circle\n'+ratios(t).map((x,j)=>names[j]+' '+fmt(x)).join('   ·   ')
},{play:0,drag(s,x,y){s.v[0]=round((x>1.38?clamp((x-1.55)*360/3.7,0,360):(atan2(y,x)/rad+360)%360)*10)/10},setup(s,button,r){for(let i=0;i<=270;i+=90)button(i+'°',()=>{s.v[0]=i;r()})}})
add('A7.2 T10.8','Same angle, different size','Resize the right triangle. Which lengths change together?',[field('Angle °',5,85,40,.1),field('Hypotenuse',1,5,4)],(s,a,h)=>{view(-2,8,-.6,5);let x=h*cos(a*rad),y=h*sin(a*rad);path([[0,0],[x,0],[x,y],[0,0]],M,3,M+'20');label(x/2,-.3,fmt(x,2));label(x+.5,y/2,fmt(y,2));return 'Opposite / hypotenuse = '+fmt(y/h)+' · Adjacent / hypotenuse = '+fmt(x/h)+' · Rise / run = '+fmt(y/x)})
add('A8.1 A9.6','Build a periodic model','Fit a wave by changing amplitude, period and midline. Read one full cycle between the gold marks.',[field('Amplitude',0,3,1.5),field('Period',1,12,6),num('Midline',0),field('Phase shift',0,3,0)],(s,a,p,h,u)=>{axes(-1,16,-8,8);curve(x=>h+a*sin(tau*(x-u)/p));line(-1,h,16,h,L);for(let x of [u,u+p])dot(x,h);return 'y = '+fmt(h)+' + '+fmt(a)+' sin(2π(x − '+fmt(u)+')/'+fmt(p)+') · Range ['+fmt(h-a)+', '+fmt(h+a)+']'+(!a?' · Constant, no least period.':'')})
add('A8.3 A9.5','Which angles work?','Move the target across sin x. Compare all intersections with the principal inverse.',[field('Sine value',-1,1,.5)],(s,y)=>{axes(-P,2*P+.3,-1.6,1.6);curve(sin,L);curve(sin,M,-P/2,P/2,5);line(-P,y,tau,y,G);let a=Math.asin(y),r=[(a+tau)%tau,P-a].sort((x,y)=>x-y);if(near(...r))r.pop();r.forEach(t=>dot(t,y));return 'arcsin = '+fmt(a/rad,1)+'° · Solutions on [0°,360°): '+r.map(x=>fmt(x/rad,1)+'°').join(', ')},drag(0,1))
add('A9.2 A9.3 A10.5 A2.4','Compose rotations','Multiply the first complex number by the second. Angles add and magnitudes multiply.',[ang('First angle',30),ang('Second angle',60),field('First radius',.3,1.6,1),field('Second radius',.3,1.6,1)],(s,a,b,r,t)=>{axes();let draw=(x,u,col)=>arrow(0,0,u*cos(x*rad),u*sin(x*rad),col);draw(a,r,M);draw(b,t,L);draw(a+b,r*t,G);return 'Gold product: modulus '+fmt(r*t)+' · Argument '+fmt((a+b)%360)+'°\nReal '+fmt(r*t*cos((a+b)*rad))+' · Imaginary '+fmt(r*t*sin((a+b)*rad))+'. Set both angles equal to double an angle.'},{play:1})
add('A9.4','Where do the beats come from?','Bring the frequencies close together. The gold sum oscillates inside the envelope.',[field('Frequency a',1,8,4),field('Frequency b',1,8,5)],(s,a,b)=>{axes(0,12,-2.6,2.6);for(let h of [-1,1])curve(x=>h*2*cos((a-b)*x/2),B,0,12,1.4);curve(x=>sin(a*x)+sin(b*x),G);return 'sin(ax) + sin(bx) = 2 sin((a+b)x/2) cos((a−b)x/2). The slow factor controls the amplitude.'})
add('A10.1','Can the same measurements give two triangles?','The ray fixes angle A. Each crossing of the circle with the positive ray gives a possible vertex B.',[field('Angle A °',10,155,30,.1),field('Opposite side a',1,12,7),field('Side b',2,10,10)],(s,a,r,b)=>{let x=b*cos(a*rad),y=b*sin(a*rad),h=abs(r*r-y*y)<1e-8?0:sqrt(r*r-y*y),ts=[x-h,x+h].filter((t,j)=>t>1e-7&&(!j||h>1e-7));view(-24,24,-11,15.88);circle(x,y,r,L);arrow(0,0,23,0,B);line(0,0,x,y);dot(x,y);ts.forEach((t,j)=>{line(t,0,x,y,j?G:M);dot(t,0)});return 'Altitude '+fmt(y)+' · '+ts.length+' possible triangles. '+ts.map(t=>'AB = '+fmt(t)).join(' or ')})
add('A10.2 A15.2','How far apart are the tips?','Hold the side lengths fixed and open the angle. Set 90° for a right triangle.',[field('Angle °',1,179,90,.1),field('Side a',1,5,3),field('Side b',1,5,4)],(s,t,a,b)=>{view(-6,6,-.8,5.92);path([[a,0],[0,0],[b*cos(t*rad),b*sin(t*rad)]],M);line(a,0,b*cos(t*rad),b*sin(t*rad),G,3);return 'c² = a² + b² − 2ab cos θ · c = '+fmt(sqrt(a*a+b*b-2*a*b*cos(t*rad)))})
add('A10.3 A10.4 C11.3 C11.4 C15.3','Follow a polar radius','Trace the angle, then compare signed radii. The shaded sectors accumulate area with multiplicity.',[ang('Angle',150),pick('Curve','Circle|Rose|Cardioid|Negative radius'),integer('Sectors',3,80,24)],(s,a,k,n)=>{axes();let f=t=>[1,2*cos(3*t),1+cos(t),-1.5][k],xy=t=>[f(t)*cos(t),f(t)*sin(t)],h=a*rad/n,area=0
 for(let j=0;j<n;j++){let r=f((j+.5)*h);area+=r*r*h/2;path([[0,0],...seq(8,i=>[r*cos((j+i/7)*h),r*sin((j+i/7)*h)]),[0,0]],M+'66',1,M+'1a')}
 param(xy,0,a*rad,G);let p=xy(a*rad);arrow(0,0,...p);dot(...p);return 'r = '+['1','2 cos(3θ)','1 + cos θ','−1.5'][k]+' · Point ('+p.map(x=>fmt(x)).join(', ')+')\n½ Σ r² Δθ ≈ '+fmt(area)+(k===1?' · The three petals are traced twice over a full turn.':'')},{play:0})
add('A10.6 A10.7 C11.1 C11.2','One parameter, two coordinates','Reverse the direction of travel. Does the locus change?',[field('Time t',-3.14,3.14,0,.001),pick('Path','Parabola|Circle|Ellipse'),pick('Direction','Forward|Reverse')],(s,t,k,j)=>{axes();let a=j?-1:1,f=u=>[[u,u*u],[2*cos(u),2*sin(u)],[3*cos(u),sin(u)]][k],p=f(a*t),v=k?[-(k===1?2:3)*sin(a*t)*a,(k===1?2:1)*cos(a*t)*a]:[a,2*t];param(f,-P,P,B);param(u=>f(a*u),-P,t);arrow(...p,p[0]+v[0]*.6,p[1]+v[1]*.6,G);dot(...p);return ['(t,t²)','(2 cos t,2 sin t)','(3 cos t,sin t)'][k]+' · Position '+p.map(x=>fmt(x)).join(', ')+' · Speed '+fmt(hypot(...v))+' · dy/dx '+(abs(v[0])<.001?'near vertical':fmt(v[1]/v[0]))},{play:0})
add('A10.8 C12.1 C12.3','Resolve and combine vectors','Drag the tip of b. Compare a+b with the projection of b onto a.',[num('bₓ',1),field('bᵧ',-2,2,2)],(s,x,y)=>{axes();arrow(0,0,2,1);arrow(0,0,x,y,L);arrow(2,1,x+2,y+1,L);arrow(0,0,x+2,y+1,G);let t=(2*x+y)/5;line(x,y,2*t,t,W,2,[4,4]);dot(2*t,t,W);return 'a=(2,1) · Gold sum ('+fmt(x+2)+', '+fmt(y+1)+') · Dot product '+fmt(5*t)+' · White projection ('+fmt(2*t)+', '+fmt(t)+')'},{drag(s,x,y){s.v[0]=clamp(x,-4,4);s.v[1]=clamp(y,-2,2)}})
add('A11.5 C15.7','Watch a grid change area','Transform both basis vectors. Can you collapse the square to a line or reverse its orientation?', ['a','b','c','d'].map((n,i)=>field(n,-3,3,[2,1,0,1][i],.1)),(s,a,b,c,d)=>{
 let f=(u,v)=>[a*u+b*v,c*u+d*v],det=a*d-b*c;axes(-11,11,-6.16,6.16,false)
 for(let j=-4;j<=4;j++){line(...f(-4,j),...f(4,j),M+'70',1);line(...f(j,-4),...f(j,4),L+'80',1)}
 path([[0,0],f(1,0),f(1,1),f(0,1),[0,0]],G,2,G+'50');arrow(0,0,a,c);arrow(0,0,b,d,L)
 return 'Matrix rows ['+[a,b]+'] and ['+[c,d]+'] · det = '+fmt(det)+'\nUnit square area becomes '+fmt(abs(det))+'. '+(near(det,0)?'Singular transformation.':det<0?'Orientation reversed.':'Orientation preserved.')
})
add('A11.9','Find the best feasible corner','Slide the objective line through x ≥ 0, y ≥ 0, y ≤ 2, x + y ≤ 4. Compare its level with the maximum.',[field('Coefficient a',0,3,1,.1),field('Level k',0,12,3)],(s,a,k)=>{axes(-1,6,-.5,4.5);let v=[[0,0],[4,0],[2,2],[0,2]],z=max(...v.map(([x,y])=>a*x+y));path([...v,v[0]],M,2,M+'30');curve(x=>k-a*x,L);v.forEach(([x,y])=>dot(x,y,near(a*x+y,z)?G:W));return 'ax + y = k · Maximum '+fmt(z)+' at the gold vertices'+(a===0||a===1?' and along the joining edge.':'.')},drag(1,1))
for(let [id,name] of [['A12.1','Ellipse'],['A12.2','Hyperbola'],['A12.3','Parabola']]){
add(id,name+' from distances','Move the point. Which combination of distances stays fixed?',[field('Position',-3.14,3.14,1.3,.01),field('Focus distance',.5,2.3,1.5)],(s,t,h)=>{axes();let k=id.slice(-1),f=u=>k==1?[2.6*cos(u),sqrt(6.76-h*h)*sin(u)]:k==2?[h*.6*Math.cosh(u/2),h*.8*Math.sinh(u/2)]:[u*u/(4*h),u]
 param(f,-P,P);if(k==2)param(u=>[-f(u)[0],f(u)[1]],-P,P)
 let [x,y]=f(t),v=k==3?y:0;line(x,y,h,0,G);line(x,y,-h,v,L);if(k==3)line(-h,-4,-h,4,L)
 dot(h,0);dot(-h,v,L);dot(x,y,W);let a=hypot(x-h,y),b=hypot(x+h,y-v)
 return 'Gold '+fmt(a)+' · Violet '+fmt(b)+' · '+(k==1?'Sum '+fmt(a+b):k==2?'Absolute difference '+fmt(abs(a-b)):'Focus and directrix distances agree.')
},{play:0})}
add('A12.5 C11.5','Conics in one family','Vary eccentricity in r = 2/(1 + e cos θ). Watch the transition at 1.',[field('Eccentricity e',0,2,.7)],(s,e)=>{axes();let p=[];for(let j=0;j<=900;j++){let t=tau*j/900,r=2/(1+e*cos(t));if(abs(r)>12){path(p);p=[]}else p.push([r*cos(t),r*sin(t)])}path(p);dot(0,0);return e===0?'Circle':e<1?'Ellipse':e===1?'Parabola':'Hyperbola · Both branches include signed polar radii.'})
add('A12.4 A15.5','Rotate or reflect?','Transform the mint triangle. What stays fixed as the coordinates change?',[ang('Rotation',45),pick('Before rotation','No reflection|Reflect across y-axis')],(s,t,k)=>{axes();let p=[[1,0],[2,1],[1,2],[1,0]];path(p,M);let f=p.map(([x,y])=>{if(k)x=-x;return [x*cos(t*rad)-y*sin(t*rad),x*sin(t*rad)+y*cos(t*rad)]});path(f,G);return 'Gold image of (1,0): ('+f[0].map(x=>fmt(x)).join(', ')+'). Area 1 stays fixed. '+(k?'Orientation reverses.':'Orientation is preserved.')},{play:0})
add('A12.6 A15.3 C3.8','The diameter and the tangent','Move P around x²+y²=4. Compare the radius with the tangent and the triangle on the diameter.',[ang()],(s,t)=>{axes();circle(0,0,2);let x=2*cos(t*rad),y=2*sin(t*rad);path([[-2,0],[x,y],[2,0],[-2,0]],L);line(0,0,x,y,G);line(x-y,y+x,x+y,y-x,R);dot(x,y)
 return 'P = ('+fmt(x)+', '+fmt(y)+') · Midpoint of OP = ('+fmt(x/2)+', '+fmt(y/2)+') · OP = 2\nTangent slope −x/y is '+(abs(y)<1e-8?'undefined. P is a diameter endpoint.':fmt(-x/y)+'. The inscribed angle is 90°.')},{drag(s,x,y){s.v[0]=(atan2(y,x)/rad+360)%360}})
add('A15.1','Count the triangles','Change the number of sides. Draw all diagonals from one vertex that stay inside this convex polygon.',[integer('Sides',3,14,5)],(s,n)=>{axes(-5,5,-2.8,2.8,false);let p=seq(n,i=>[2.3*cos(tau*i/n),2.3*sin(tau*i/n)]);path([...p,p[0]]);for(let j=2;j<n-1;j++)line(...p[0],...p[j],G,2);return (n-2)+' triangles · Interior sum '+180*(n-2)+'°.'})
add('A1.1 A1.8 T7.7 T13.3','Different names for a share','Choose two counts and compare the fraction of the total with the ratio of the parts.',[integer('Gold',0,24,3),integer('Mint',1,24,5)],(s,a,b)=>{let p=a/(a+b);for(let j=0;j<a+b;j++)dot(56+44*(j%12),292-46*floor(j/12),j<a?G:M,13);box(40,45,520,42,M,'88');box(40,45,520*p,42,G,'ff');label(300,110,pct(p));return 'Ratio '+a+' : '+b+' · Share '+a+'/'+(a+b)+' = '+fmt(p)+' · '+fmt(p*1000,1)+' per thousand.'})
add('A1.2 T3.9 T9.1','Where does the decimal move?','Move between powers of ten. One kilometre corresponds to 10³ metres.',[integer('Power',-5,5,3),field('Coefficient',1,9.9,1,.1)],(s,k,a)=>{for(let i=-5;i<=5;i++){let x=300+i*49;label(x,100,i,i===k?G:B);dot(x,145,i===k?G:B,i===k?9:4)}label(300,235,a+' × 10^'+k+' = '+fmt(a*10**k,6),M,25);return 'A step to the right multiplies the value by ten. A step to the left divides by ten.'})
add('A1.4 A1.5 T5.1','Multiply by area','Drag the partition using the controls. Watch how the two middle rectangles combine.',[integer('x',1,6,3),integer('a',1,5,2),integer('b',1,5,3)],(s,x,a,b)=>{view(-2,x+a+2,-1,x+b+1);for(let [u,v,w,h,t,k] of [[0,0,x,x,'x²',M],[x,0,a,x,a+'x',L],[0,x,x,b,b+'x',L],[x,x,a,b,a*b,G]]){box(u,v,w,h,k);label(u+w/2,v+h/2,t)}return '(x+'+a+')(x+'+b+') = x² + '+(a+b)+'x + '+a*b+' = '+(x+a)*(x+b)})
add('A2.2 T5.2','Keep the balance','Solve 2x + 3 = 9. Change x until the beam balances, then subtract three from both sides.',[field('x',0,6,2,.1),integer('Subtract from both',0,3,0)],(s,x,k)=>{let d=2*x-6,l=170-d*9,r=170+d*9;path([[270,60],[300,170],[330,60],[270,60]],B);line(70,l,530,r,M,6);label(90,l+41,fmt(2*x+3-k));label(510,r+41,9-k);return 'Left − right = '+fmt(d)+'. '+(d?'Subtracting equally preserves this difference.':'Balanced at x = 3.')})
add('A2.9 T6.2 T6.7','Part, whole and change','Compare these quantities against their own reference amounts.',[integer('Percentage',0,100,20)],(s,x)=>{let p=x/100,k=s.id,a=k==='A2.9'?[10,10*p+30*(1-p),30]:k==='T6.2'?[100,100+x,100*(1-p*p)]:[100,100+x,105+x];bars(a);return k==='A2.9'?'Concentrations in %. Use '+x+'% of the first liquid and '+(100-x)+'% of the last. The middle mixture is '+fmt(a[1])+'%.':k==='T6.2'?'Start at 100, increase by '+x+'%, then reduce the new amount by '+x+'%. Final '+fmt(a[2])+'.':'Initial 100 → after capital gain → including dividend 5. Total return '+(x+5)+'%.'})
add('A13.5 T7.2 T7.3 T7.6','Does order matter?','Choose two people from n. The diagonal would select the same person twice.',[integer('People n',2,10,4),pick('Order','Assign two roles|Choose a pair')],(s,n,k)=>{view(-.2,n+.2,-.25,n+.25);for(let i=0;i<n;i++)for(let j=0;j<n;j++)dot(i+.5,j+.5,i===j?B:k&&i>j?grid:M,9);return 'Highlighted outcomes '+n*(n-1)/(1+k)+'. Each unordered pair corresponds to two assignments.'})
add('A13.6','Pascal’s triangle','Read a row as coefficients of (1 + x)ⁿ. Compare the row total with 2ⁿ.',[integer('Degree n',0,8,4)],(s,n)=>{for(let i=0;i<=n;i++)for(let j=0;j<=i;j++)label(300+(j-i/2)*60,305-i*34,choose(i,j),i===n?G:W);return 'Row total '+2**n+' · Substitute x = 1 in (1 + x)ⁿ.'},{play:0})
add('A14.1 A14.3 C2.2 C2.4','What happens near zero?','Move the two probes closer to zero. Change the value at zero separately. Can one point repair a jump?', [field('Closeness, powers of 10',0,5,.5),pick('Behaviour','Removable|Jump|Pole'),pick('Value at zero','Missing|0|1|2')],(s,p,k,v)=>{
 let h=10**(-p),f=x=>k===0?1+x:k===1?Math.sign(x):1/x;axes(-2,2,-3,3)
 curve(f,M,-2,-.0001);curve(f,M,.0001,2)
 if(k<2)dot(0,1,G,7,true);if(k===1)dot(0,-1,G,7,true);if(v)dot(0,v-1,W,5)
 for(let t of [-h,h])dot(t,f(t),L,5)
 return 'At ±'+fmt(h,6)+' · Left '+fmt(f(-h),6)+' · Right '+fmt(f(h),6)+'\n'+(k?'No common finite limit. Changing one point cannot fix this.':v===2?'Continuous. The limit and value both equal 1.':'The limit is 1. Define f(0)=1 to make it continuous.')
},{play:0})
add('C2.5','Can every input fit?','For f(x)=2x near zero, fit the mint input window inside the violet output tolerance.',[field('ε',.1,2,1),field('δ',.01,1.5,.5)],(s,e,d)=>{axes(-2,2,-3,3);box(-2,-e,4,2*e,L);box(-d,-3,2*d,6,M);curve(x=>2*x,2*d<=e?M:R);dot(0,0,W,5,true);return 'Required δ ≤ ε/2 = '+fmt(e/2)+'. '+(2*d<=e?'Every 0 < |x| < δ works.':'Some inputs miss the tolerance.')})
add('C3.3','Where does the product rule come from?','Grow a 2 by 3 rectangle by h in each direction. Compare new area divided by h with the two strips alone.',[field('Increment h',0,1.5,.7)],(s,h)=>{view(-1,6,-.45,4.95);box(0,0,2,3);box(2,0,h,3,L);box(0,3,2,h,G);box(2,3,h,h,R);label(1,1.5,'6');return 'New area 3h + 2h + h². '+(h?'Divide by h to get '+fmt(5+h)+'.':'The limiting rate is 5. Division by zero is undefined.')},{play:0})
add('C4.1','The sliding ladder','A five-metre ladder moves away from the wall at 1 m/s. Follow the top as it falls.',[field('Foot distance x',0,5,3)],(s,x)=>{view(-2,8,-.3,5.3);let y=sqrt(25-x*x);path([[0,5],[0,0],[5,0]],B);line(0,y,x,0,M,6);dot(x,0);dot(0,y);return 'Height '+fmt(y)+' m · dy/dt = −x/y = '+fmt(-x/y)+' m/s. The ideal model ends when y=0.'},{play:0,...drag()})
graph('C4.3 C4.4','Where is the tangent parallel?','On f(x)=x² over [−1,2], compare tangent and secant slopes. Check both endpoints for extrema.',[field('Contact point',-1,2,0)],x=>{curve(t=>t*t,M,-1,2);line(-1,1,2,4,L);curve(t=>2*x*t-x*x,G);dot(x,x*x);return 'Tangent slope '+fmt(2*x)+' · Chord slope 1 · '+(near(x,.5)?'Parallel at x = 0.5.':'Find the matching slope.')+' Minimum 0 at x=0 and maximum 4 at x=2.'})
add('C4.6 C6.7 C7.7 C5.6','What happens at infinity?','Compare the height of 1/x with its accumulated area from 1. Does a shrinking height force a finite area?',[field('Upper bound b',1,50,6)],(s,b)=>{axes(0,b+1,-.2,1.4);for(let i=0;i<110;i++){let x=1+(b-1)*i/110;box(x,0,(b-1)/110,1/x,M,'13')}curve(x=>1/x,G,.65,b+1);dot(b,1/b);return 'Height '+fmt(1/b)+' → 0. Area ln b = '+fmt(log(b))+' grows without bound. Doubling b adds ln 2.'})
add('C5.5','What changes with the variable?','Set u=x² on [0,2]. Compare the area under 2x with the length of the mapped interval.',[field('Right endpoint',0,2,1.4)],(s,x)=>{axes(-1,5,-1,5);path([[0,0],[x,2*x],[x,0],[0,0]],M,2,M+'50');line(0,-.5,x*x,-.5,G,5);dot(x*x,-.5);return '∫ 2x dx from 0 to '+fmt(x)+' = '+fmt(x*x)+' = ∫ 1 du from 0 to '+fmt(x*x)+'.'},{play:0})
graph('C6.5','Work to stretch a spring','Compare the force at the endpoint with the area accumulated over the stretch.',[field('Extension x',0,3,1),field('Spring constant k',.1,1.5,1)],(x,k)=>{path([[0,0],[x,k*x],[x,0],[0,0]],M,3,M+'66');return 'Force '+fmt(k*x)+' N · Work ½kx² = '+fmt(.5*k*x*x)+' J for x in metres.'})
add('C6.6','Balance two masses','Move the gold mass. Where does the support have to go for zero net moment?',[num('Position',2),field('Gold mass',.5,5,2)],(s,x,m)=>{axes();let t=(x*m-2)/(m+1);dot(-2,0,M,9);dot(x,0,G,9*sqrt(m));arrow(t,-1.6,t,-.15);return 'Unit mass at −2 · Centre ('+fmt(x*m-2)+')/'+fmt(m+1)+' = '+fmt(t)},drag())
add('C6.9','A hyperbolic orbit','Trace the point (cosh t, sinh t) and compare the difference of the squared coordinates.',[field('Parameter t',-1.8,1.8,.5)],(s,t)=>{axes();param(u=>[Math.cosh(u),Math.sinh(u)],-2,2);let x=Math.cosh(t),y=Math.sinh(t);dot(x,y);return 'cosh² t − sinh² t = '+fmt(x*x)+' − '+fmt(y*y)+' = 1.'},{play:0})
add('C8.1 C8.5','Does the curve solve the equation?','For y′ + y = 1 test y = 1 + 2 exp(−kx). Compare the actual and required slopes at x = 0.',[field('Decay rate k',0,2,.6)],(s,k)=>{axes(-1,5,-2,6);curve(x=>1+2*exp(-k*x));curve(x=>3-2*x,G,-1,1.5);curve(x=>3-2*k*x,L,-1,1.5);return 'Gold required −2 · Violet actual '+fmt(-2*k)+' · Residual at 0 = '+fmt(2-2*k)+'. With k=1, multiplying by eˣ gives (eˣy)′=eˣ.'},{play:0})
add('C8.4','Is growth always positive?','Move the starting population above or below the carrying capacity K.',[field('Capacity K',1,10,6),field('Initial value',.1,10,1)],(s,k,a)=>{axes(-1,10,-1,12);line(0,k,10,k,G);curve(t=>k/(1+(k/a-1)*exp(-t)),M,0,10);return 'P′=P(1−P/K). Initial rate '+fmt(a*(1-a/k))+' · The equilibrium is '+fmt(k)+'.'})
for(let [id,title] of [['A13.2','A constant step'],['A13.3','A constant ratio'],['A13.4 C9.2','Build a geometric sum'],['C9.1','A sequence approaches zero'],['C9.3','Does a vanishing term suffice?'],['C9.4','Compare two series'],['C9.5','Alternating bounds']]){
 let ar=id==='A13.2',geom=ar||id.startsWith('A13'),alt=id==='C9.5',partial=id.includes('13.4')||alt||id==='C9.3'||id==='C9.4'
 add(id,title,geom?'Compare individual terms with their running total. What happens as you extend the sequence?':'Change the number of terms. Compare the gold final value with the reference.',[integer('Terms',2,geom?16:60,10),...(geom?[field(ar?'Step':'Ratio',-1.5,1.5,.5,.05)]:[])],(s,n,r)=>{
 let t=seq(n,j=>geom?ar?1+j*r:r**j:alt?(-1)**j/(j+1):id==='C9.4'?1/(j+1)**2:1/(j+1)),a=t.map((_,j)=>sum(t.slice(0,j+1))),b=partial?a:t,h=seq(n,i=>i?1/(i*(i+1)):1),upper=h.map((_,j)=>sum(h.slice(0,j+1)))
 let lo=min(0,...b),hi=max(...b,partial&&id==='C9.4'?2:1),pad=(hi-lo)*.14
 axes(-.5,n+1,lo-pad,hi+pad);b.forEach((y,j)=>dot(j+1,y,j===n-1?G:M,n>24?3:6))
 if(alt)line(0,log(2),n+1,log(2),L)
 if(id==='C9.4')upper.forEach((y,j)=>dot(j+1,y,L,4))
 return 'Term '+n+' = '+fmt(t.at(-1))+' · Sum '+fmt(a.at(-1))+' · Showing '+(partial?'sums.':'terms.')+'\n'+(alt?'Error from ln 2 is at most '+fmt(1/(n+1))+'.':id==='C9.4'?'Violet comparison uses 1/[n(n−1)] from n=2. Its total is bounded by 2.':id==='C9.3'?'Harmonic terms vanish but sums exceed ln(n+1) = '+fmt(log(n+1))+'.':geom&&!ar?abs(r)<1?'Infinite sum '+fmt(1/(1-r))+'.':'The series does not converge.':ar?'Consecutive differences are constant.':'1/n eventually lies within any positive tolerance of zero.')
 },{play:0})
}
add('C10.1 C10.3 C10.4 C17.4','When is a polynomial accurate?','Raise the degree. Compare the violet partial sum with the mint function at the gold probe.',[integer('Degree',0,16,3),field('Probe x',-3,3,.8),pick('Series','exp(x)|sin(x)|1/(1−x)')],(s,n,x,k)=>{
 function f(t){return [exp(t),sin(t),1/(1-t)][k]}
 function g(t){let u=1,v=0;for(let j=0;j<=n;j++){v+=u*(k===1?[0,1,0,-1][j%4]:1);u*=k===2?t:t/(j+1)}return v}
 axes(-3.4,3.4,-3,4);curve(f,M,-3.4,3.4,3,600,k===2?[1]:[]);curve(g,L);if(Number.isFinite(f(x)))dot(x,f(x));dot(x,g(x),L)
 return 'f(x) = '+fmt(f(x))+' · Polynomial '+fmt(g(x))+' · Error '+fmt(abs(f(x)-g(x)))+'\n'+(k===2?'Geometric series converges only for |x| < 1.':k===0?'For y′=y, y(0)=1 the coefficients satisfy aₙ₊₁=aₙ/(n+1).':'Even coefficients vanish. The next nonzero term has odd degree.')
},{play:0,...drag(1)})
labs['C10.1']={...labs['C10.1'],fields:[...labs['C10.1'].fields.slice(0,2),pick('Series','exp(x)|sin(x)|1/(1−x)',2)]}
add('C14.8','Optimise on a constraint','Slide the level x+y=k against the unit circle. When does the line just touch?',[field('Level k',-2,2,1.41,.001)],(s,k)=>{axes(-3,3,-1.68,1.68);circle(0,0,1);curve(x=>k-x,G);if(abs(k)<=sqrt(2))for(let t of [-1,1]){let x=(k+t*sqrt(2-k*k))/2;dot(x,k-x)}return 'Maximum √2 at (1/√2,1/√2). The level gradient (1,1) is parallel to the radius at contact.'})
for(let i of [1,2,3,4,5])add('C16.'+i,['','Read a field','Accumulate work','Which path matters?','Boundary and interior','Expansion or rotation?'][i],i===1?'Move the probe to inspect F=(ax−by, bx+ay).':i===5?'Alter the radial and rotational components independently.':'Compare the straight path from (0,0) to (2,2) with a detour through (2,0).',[num('Radial a',i===3?1:0),num('Rotation b',i===3?0:1),field('Probe x',-2,2,1),field('Probe y',-2,2,1)],(s,a,b,x,y)=>{
 axes(-4,4,-2.24,2.24,false);for(let u=-3.5;u<=3.5;u+=.5)for(let v=-2;v<=2;v+=.5){let p=a*u-b*v,q=b*u+a*v,t=.3/(1+hypot(p,q));if(p||q)arrow(u,v,u+p*t,v+q*t,B)}
 if(i===1||i===5){dot(x,y);let p=a*x-b*y,q=b*x+a*y;arrow(x,y,x+p*.24,y+q*.24,G);return 'F = ('+fmt(p)+', '+fmt(q)+') · Divergence '+fmt(2*a)+' · Scalar curl '+fmt(2*b)+'. Grey arrows show direction with compressed lengths.'}
 arrow(0,0,2,2,M);arrow(0,0,2,0,G);arrow(2,0,2,2,G);return 'Mint work '+fmt(4*a)+' · Gold work '+fmt(4*a+4*b)+' · Difference '+fmt(4*b)+'\nCounterclockwise circulation = curl '+fmt(2*b)+' × area 2. With b=0 the field is conservative.'
},i===1||i===5?{drag(s,x,y){s.v[2]=clamp(x,-2,2);s.v[3]=clamp(y,-2,2)}}:{})
for(let i=1;i<=3;i++)add('C17.'+i,['','Damping and roots','A forced response','Drive the oscillator'][i],'Solve y″ + 2cy′ + y = A cos(ωt), starting at y=1 with zero velocity. Compare free and forced motion.',[field('Damping c',0,2,.2),field('Drive A',0,1,i===1?0:.4),field('Frequency ω',0,3,1),field('Time',0,18,12,.1)],(s,d,a,w,t)=>{
 let y=1,v=0,h=.01,p=[[0,1]];for(let j=0;j<round(t/h);j++){let u=j*h,m=a*cos(w*u)-2*d*v-y;y+=h*(v+h*m/2);v+=h*(a*cos(w*(u+h/2))-2*d*(v+h*m/2)-(y-h*h*m/2-h*v/2));p.push([u+h,y])}
 let b=max(1.3,...p.map(x=>abs(x[1])*1.2));axes(-1,19,-b,b);curve(x=>a*cos(w*x),L,0,t);path(p);dot(t,y)
 return 'Mint numerical response '+fmt(y)+' · Violet drive · '+(d<1?'Complex roots':d===1?'Repeated root −1':'Two real roots')+' · Approximate energy '+fmt((y*y+v*v)/2)
},{play:3})
add('T1.1 T1.2','Choose a subset','Toggle each object. How many different subsets are possible with four distinct objects?',[...seq(4,i=>pick('ABCD'[i],'Exclude|Include',i%2))],(s,...v)=>{for(let i=0;i<4;i++){dot(105+130*i,v[i]?225:95,v[i]?M:B,30);label(105+130*i,v[i]?225:95,'ABCD'[i],N,23)}line(30,160,570,160,B);label(300,298,'INCLUDED',M,16);label(300,36,'EXCLUDED',B,16);return 'Subset {'+v.map((x,i)=>x?'ABCD'[i]:'').filter(Boolean).join(', ')+'} · Size '+sum(v)+' · 2⁴ = 16 possible subsets.'})
add('T2.2 T2.4 T2.6','Test a truth assignment','Toggle p and q. Read across the highlighted row and compare the last two columns.',[pick('p','False|True',1),pick('q','False|True')],(s,a,b)=>{
 let rows=seq(4,i=>{let p=i>1,q=!!(i%2);return [p,q,p&&q,p||q,!p||q,p===q,!(p||q),!p&&!q]})
 ;['p','q','p∧q','p∨q','p→q','p↔q','¬(p∨q)','¬p∧¬q'].forEach((t,i)=>label(40+i*73,280,t,W,17))
 rows.forEach((r,j)=>{let y=227-j*52;if(j===a*2+b)box(6,y-22,588,44,M);r.forEach((x,i)=>label(40+73*i,y,x?'T':'F',x?M:G,19))})
 return 'Implication '+(!a||b?'true':'false')+' · Biconditional '+(a===b?'true':'false')+'. The last two columns agree on every row, illustrating De Morgan’s law.'
})
add('T3.1','Sieve the composite numbers','Remove multiples of each successive prime. Which numbers remain up to 100?',[integer('Stage',0,4,1)],(s,n)=>{let ps=[2,3,5,7].slice(0,n),count=0;for(let i=1;i<=100;i++){let yes=i>1&&!ps.some(p=>i!==p&&i%p===0);if(yes)count++;label(60+53*((i-1)%10),310-32*floor((i-1)/10),i,yes?M:'#8698a6',19)}
 return 'Factors tested: '+(ps.join(', ')||'none')+' · '+count+' candidates. '+(n===4?'Every composite up to 100 has a prime factor at most 10.':'1 is neither prime nor composite.')},{play:0})
add('T4.1 T4.3 T4.4','When do we carry?','Regroup two whole numbers into columns of powers of the selected base.',[integer('Base',2,10,2),integer('First value',0,20,3),integer('Second value',0,20,1)],(s,b,x,y)=>{for(let i=0;i<6;i++){let u=535-94*i;label(u,295,b+'^'+i,B);[x,y,x+y].forEach((n,j)=>label(u,230-75*j,floor(n/b**i)%b,j===2?G:M,29))}line(24,120,575,120,B);label(20,155,'+');return 'Decimal '+x+' + '+y+' = '+(x+y)+'. In base '+b+' the sum is '+(x+y).toString(b)+'. Each '+b+' units carry one column left.'})
add('T11.3','Seats and quotas','Divide 1,000 residents among districts of 520, 310 and 170. What does each district deserve before rounding?',[integer('Seats',3,36,12)],(s,n)=>{bars([.52*n,.31*n,.17*n]);return 'Standard divisor 1000/'+n+' = '+fmt(1000/n)+' people per seat. Exact quotas sum to '+n+'.'})
for(let [key,j] of [['A7.4',4],['A8.2',2]])labs[key].fields=[ang('Angle θ',60),pick('Trace',names.join('|'),j)]
add('S8.4','Would one expensive home move both endpoints?','Eight prices, in thousands, are 175, 195, 210, 215, 225, 235, 245 and 260. Change the ninth. Assume an independent random sample from a roughly normal population.',[integer('Ninth price',120,400,220),pick('Confidence','90%|95%|99%',1)],(s,x,j)=>{
 let data=[175,195,210,215,225,235,245,260,x],m=avg(data),sd=sqrt(sum(data.map(a=>(a-m)**2))/8),t=[1.85955,2.306,3.35539][j],e=t*sd/3
 view(85,435,0,10);for(let i=100;i<=400;i+=50){line(i,1,i,9,grid);label(i,.6,i,B)}
 data.forEach((a,i)=>dot(a,2+i*.25,i===8?G:W))
 line(m-e,6,m+e,6,M,5);for(let a of [m-e,m+e])line(a,5.6,a,6.4);dot(m,6,G);label(m,7.5,'Mean ± margin of error')
 return 'Mean '+fmt(m,2)+' · Sample SD '+fmt(sd,2)+' · df = 8\nMargin = '+fmt(t,3)+' × '+fmt(sd,2)+' / √9 = '+fmt(e,2)+'\nInterval ('+fmt(m-e,2)+', '+fmt(m+e,2)+') in thousands. Extreme prices can widen the interval and cast doubt on the normal model.'
})
for(let i=5;i<=9;i++){
 let pts=[[95,235],[288,291],[510,242],[432,56],[130,54]],edges=[[0,1],[1,2],[2,3],[3,4],[4,0],[0,2],[1,3],[1,4],[0,3],[2,4]].slice(0,i===6?6:i===9?10:5),name=x=>'ABCDE'[x],edge=(a,b)=>edges.findIndex(([u,v])=>u===a&&v===b||u===b&&v===a),cost=(a,b)=>round(hypot(...pts[a].map((v,j)=>v-pts[b][j]))/10),length=a=>sum(a.slice(1).map((v,j)=>cost(a[j],v)))
 function best(a=[0]){return a.length===5?length([...a,0]):min(...seq(5).filter(v=>!a.includes(v)).map(v=>best([...a,v])))}
 if(i===5){pts.push([290,152]);edges.push([0,5],[5,2],[2,0])}
 if(i===7||i===8)edges.push([1,4],[2,4])
 const goal=['Use each edge once and return to the start.','Use each edge once. Start and finish at the odd vertices.','Visit every vertex once, then return to the start.','Visit every vertex once without returning.','Visit every city once and return with minimum cost. Each leg costs its length divided by ten, rounded to the nearest unit.'][i-5]
 add('T12.'+i,['Close the circuit','Find the two endpoints','Close a Hamilton cycle','Build a Hamilton path','Find the cheapest tour'][i-5],goal+' Choose the letters in order. Use Undo to retrace a step.',[],s=>{
 let a=s.route,used=a.slice(1).map((v,j)=>edge(v,a[j]))
 edges.forEach(([u,v],j)=>line(...pts[u],...pts[v],used.includes(j)?M:'#54718e',used.includes(j)?5:2))
 pts.forEach(([x,y],j)=>{dot(x,y,j===a.at(-1)?G:a.includes(j)?M:W,21);label(x,y,name(j),N,22)})
 let done=i<=6?used.length===edges.length:a.length===(i===8?5:6)
 return (a.map(name).join(' → ')||'Select a starting vertex.')+'\n'+(i<=6?used.length+' of '+edges.length+' edges used. Degrees: '+pts.map((p,j)=>name(j)+' '+edges.filter(e=>e.includes(j)).length).join(' · '):new Set(a).size+' of 5 vertices visited.')+(i===9?' Cost '+length(a)+'. '+(done?'Minimum over all 24 orders from A is '+best()+'.':'Available legs: '+(a.length?pts.map((_,j)=>j===a.at(-1)?'':name(j)+' '+cost(a.at(-1),j)).filter(Boolean).join(' · '):'choose a city')):'')+'\n'+(s.msg||(done?(i===9&&length(a)>best()?'Valid tour. Try a cheaper route.':'Complete. '+goal):''))
 },{setup(s,button,render){s.route=[];pts.forEach((p,j)=>button(name(j),()=>{let a=s.route,k=edge(a.at(-1),j);s.msg=''
 if(a.length&&k<0)s.msg='Choose a neighbour connected by an edge.'
 else if(i<7&&a.slice(1).some((v,l)=>edge(v,a[l])===k))s.msg='That edge is already in the route.'
 else if(i>=7&&a.includes(j)&&!(a.length===5&&j===a[0]&&i!==8))s.msg='That vertex has already been visited.'
 else a.push(j);render()}));button('Undo',()=>{s.route.pop();s.msg='';render()})},reset(s){s.route=[];s.msg=''}})
}
for(let i of [2,3,4])labs['C16.'+i].fields=labs['C16.'+i].fields.slice(0,2)
for(let i of [2,3]){
 let dbl=i===3
 add('A9.'+i,dbl?'Why doubling an angle changes both coordinates':'Rotate the coordinate frame',dbl?'Compare the two turns. When does cos(2α) turn negative even though cos α is positive?':'Turn the mint radius through a second angle. The two violet components add to the gold vector.',dbl?[ang('Angle α',30)]:[ang('Angle α',35),field('Turn β °',-180,180,40,.1)],(s,x,y=x)=>{
 let a=x*rad,b=y*rad,u=cos(a),v=sin(a),h=u*cos(b),k=v*cos(b),p=cos(a+b),q=sin(a+b)
 axes(-2.4,2.4,-1.344,1.344,false);circle(0,0,1,B);arrow(0,0,u,v);arrow(0,0,h,k,L);arrow(h,k,p,q,L);arrow(0,0,p,q,G);param(t=>[.47*cos(t),.47*sin(t)],a,a+b,G)
 return dbl?'cos(2α) = cos²α − sin²α = '+fmt(p)+'\nsin(2α) = 2 sin α cos α = '+fmt(q)+'\nRecover cos²α = (1 + cos(2α))/2 = '+fmt(u*u)+'. Use the quadrant to choose the sign of cos α.':'cos(α + β) = cos α cos β − sin α sin β = '+fmt(h)+' − ('+fmt(v*sin(b))+') = '+fmt(p)+'\nsin(α + β) = sin α cos β + cos α sin β = '+fmt(k)+' + ('+fmt(u*sin(b))+') = '+fmt(q)
 },{play:0})
}
add('C17.4','When does a series solve an equation?','For y′ = y with y(0) = 1, compare the polynomial with its derivative. The gap is the final term of the polynomial.',[integer('Degree n',0,14,3),field('Probe x',-3,3,1)],(s,n,x)=>{
 function f(t,n){let y=0,k=1;for(let j=0;j<=n;j++){y+=k;k*=t/(j+1)}return y}
 axes(-3.5,3.5,-3,10);curve(exp,B);curve(t=>f(t,n),M);curve(t=>f(t,n-1),L);line(x,f(x,n),x,f(x,n-1),G,4)
 return 'Matching powers gives (k+1)aₖ₊₁ = aₖ, so aₖ = 1/k!.\nMint P = '+fmt(f(x,n))+' · Violet P′ = '+fmt(f(x,n-1))+'\nP − P′ = xⁿ/n! = '+fmt(f(x,n)-f(x,n-1),7)+'. Grey shows the limiting solution exp(x).'
},{...drag(1)})
add('C5.6 C6.7','Can area undo an exponential?','Move the right boundary of the integral of 1/x. A boundary below 1 reverses the orientation. Try doubling b at two different starting values.',[field('Boundary b',.15,8,2,.01)],(s,b)=>{
 axes(-.5,8.5,-2.4,4);path([[1,0],...seq(161,j=>{let x=1+(b-1)*j/160;return [x,1/x]}),[b,0],[1,0]],G,1,G+'55');curve(x=>1/x,M,.04);curve(log,L,.04);dot(b,log(b),L);dot(b,1/b)
 return 'Mint height 1/b = '+fmt(1/b)+' · Violet signed area ln b = '+fmt(log(b))+'\nExponentiating the area gives exp(ln b) = '+fmt(b)+'. Doubling b always adds ln 2 ≈ 0.6931 to the integral.'
},{...drag(),play:0})
add('T6.3 T6.4 T6.7','When does interest start earning interest?','Compare simple interest with reinvestment at a fixed nominal annual rate. Move along the timeline to compare balances on the same date.',[field('Initial amount',100,5000,1000,100),field('Rate %',0,18,6,.1),integer('Years',0,30,12),pick('Compound','Annually|Quarterly|Monthly')],(s,p,r,t,j)=>{
 let n=[1,4,12][j],f=x=>p*(1+r/(100*n))**(n*x),g=x=>p*(1+r*x/100)
 axes(-1,32,-f(30)*.12,f(30)*1.12);curve(g,L,0,30);curve(f,M,0,30);line(t,g(t),t,f(t),G,3);dot(t,g(t),L);dot(t,f(t))
 return 'Simple P(1 + rt) = '+fmt(g(t),2)+'\nCompound P(1 + r/n)ⁿᵗ = '+fmt(f(t),2)+'\nExtra interest from reinvestment = '+fmt(f(t)-g(t),2)+'. Here r is the rate written as a decimal. The curves connect year-end values. No deposits, withdrawals or fees.'
},{play:2})
add('T6.8','Where does a monthly payment go?','Follow a fixed-rate loan from the first month of repayment. The payment stays level while the split between interest and principal changes.',[integer('Amount borrowed',1000,50000,12000),field('Annual rate %',0,15,6,.1),integer('Term in years',1,15,5),integer('Month',1,60,1)],(s,p,r,t,m)=>{
 let n=12*t,i=r/1200,a=i?p*i/(1-(1+i)**(-n)):p/n,bal=p,interest=0,before=0
 view(-2,n+2,-.16,1.15);for(let j=1;j<=n;j++){let h=bal*i;if(j===m){interest=h;before=bal}box(j-1,0,.96,h/a,G,'bb');box(j-1,h/a,.96,1-h/a,M,'bb');bal-=a-h}
 line(m-.5,0,m-.5,1,W,2);label(n/2,-.08,'Payment '+m+' of '+n)
 return 'Opening balance '+fmt(before,2)+' · Payment '+fmt(a,2)+'\nGold interest '+fmt(interest,2)+' · Mint principal '+fmt(a-interest,2)+'\nTotal interest '+fmt(n*a-p,2)+' assuming no fees, deferment or early repayment.'
},{play:3,setup(s,button,render,q){s.month=q('.params').querySelectorAll('input')[3]},change(s){s.month.max=s.v[2]*12;s.v[3]=min(s.v[3],s.v[2]*12)},reset(s){s.month.max=60}})
add('S3.2 S3.3 T1.4 T7.8','Can two events overlap and still be independent?','Each dot is one equally likely outcome. A contains 40 outcomes and B contains 30. Change the overlap or highlight the operation you want to count.',[integer('In both',0,30,12),pick('Highlight','Intersection|Union|A only|Neither')],(s,x,j)=>{
 let counts=[40-x,x,30-x,30+x],chosen=[[1],[0,1,2],[0],[3]][j]
 counts.forEach((n,i)=>{let h=chosen.includes(i)?G:M;label(80+i*146,300,['A only','A ∩ B','B only','Neither'][i],h);for(let v=0;v<n;v++)dot(30+i*146+20*(v%6),260-floor(v/6)*21,h,7);label(80+i*146,28,n,h)})
 return 'Gold outcomes '+sum(chosen.map(i=>counts[i]))+' of 100. Union = 40 + 30 − '+x+' = '+(70-x)+'.\nP(A)P(B) = 0.12. P(A ∩ B) = '+fmt(x/100)+'. '+(x===12?'Independent, even though they overlap.':x===0?'Mutually exclusive. Knowing A rules out B, so they are dependent.':'The events overlap and are dependent.')
},{setup(s,button,r){button('Disjoint',()=>{s.v[0]=0;r()});button('Independent',()=>{s.v[0]=12;r()})}})
sim('S7.3','How unusual is this sample mean?','Waiting times follow an exponential distribution with mean 10 minutes. Compare the simulated proportion above a threshold with the normal approximation.',[size,field('Threshold',5,20,12,.1)],(s,r,n,x)=>{
 let a=seq(s.n,()=>sum(seq(n,()=>-10*log(1-r())))/n),e=10/sqrt(n),f=t=>exp(-.5*((t-10)/e)**2)/(e*sqrt(tau)),hi=max(...a,x+1,10+4*e),dx=hi/36,bins=histogram(a,0,hi,36)
 axes(0,hi,-.11*f(10),1.28*max(f(10),max(...bins)/s.n/dx));bins.forEach((v,j)=>box(j*dx,0,dx*.96,v/s.n/dx,M));curve(f,L);line(x,0,x,ymax,G,3)
 return 'Simulated chance above '+fmt(x)+' minutes = '+pct(a.filter(y=>y>x).length/a.length)+'\nNormal approximation = '+pct(area(f,x,max(x,10+12*e),1200))+' · Standard error '+fmt(e)+'\nMint bars show density. The violet approximation can be poor for small samples.'
})
// END LABS
window.MSV={labs,mount,rational,parseFunction}
})()
