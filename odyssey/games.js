const grid=()=>join(13,i=>line(i*50,0,i*50,390,'#19394f',1))+join(8,i=>line(0,i*50,600,i*50,'#19394f',1))
function sky(seed){
 let r=rng(seed)
 return '<defs><linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#10294b"/><stop offset=".75" stop-color="#407589"/><stop offset="1" stop-color="#f1ae85"/></linearGradient></defs>'+box(0,0,600,390,'url(#dusk)')+join(45,()=>dot(r(0,600),r(0,210),r(1,2),'#c9efff77'))+dot(498,89,36,'#ffdaaa22')+dot(498,89,26,'#ffe8be')+path([[0,320],...seq(13,i=>[i*50,r(195,285)]),[600,320]],'#234a65',1,'#234a65')+path([[0,320],...seq(16,i=>[i*40,r(245,304)]),[600,320]],'#143750',1,'#143750')+box(0,310,600,80,'#106274',0)+join(38,()=>{let x=r(0,600),y=r(315,390);return line(x,y,x+r(4,60),y,'#80e7dc55')})
}
const curve=(f,n=100,c=M)=>path(seq(n+1,i=>f(i/n)),c,3)
function wheel(x,y,r){return dot(x,y,r,'#174057')+dot(x,y,r-4,N)+join(24,i=>{let a=i*pi/12;return line(x+(r-12)*Math.cos(a),y+(r-12)*Math.sin(a),x+r*Math.cos(a),y+r*Math.sin(a),i%3?B:Y)})}
function bars(a,hi,mark=-1,base=0){let w=520/a.length;return grid()+line(30,314,570,314)+a.map((v,i)=>{let x=40+w*i,h=220*v/hi;return box(x+6,314-h,w-12,h,i===mark?Y:M)+txt(x+w/2,300-h,fmt(v),W,22)+txt(x+w/2,348,i+base,B)}).join('')}
function generate(id,seed,wins){
 const r=rng(seed),level=Math.min(4,Math.floor(wins/3)),rand=()=>r(2,6+level),sign=()=>r(0,1)?1:-1,between=(a,b)=>[a,b],abc='ABCDEFGH',x0=300,y0=195
 let g={fields:[],init:[],action:'Check'},bg=sky(seed)
 function build(title,ask,fields,solution,display,test,hint,why,action='Check'){
 return {...g,title,ask,fields,solution,display,test,hint,why,action,init:fields.length?fields.map(f=>f[3]??f[1]):[]}}
 const same=(v,a)=>v.length===a.length&&a.every((x,i)=>x===v[i]),list=(n,max,init=0)=>[n,0,max,init]
 if(id===1){
 let h=r(4,9+level),d=r(4,8+level),a=2*d
 return build('Clear the pass','Launch from (0, 0). Reach the beacon at ('+d+', '+h+') at the highest point, then land at x = '+a+'.',[['Peak position',1,13,2],['Peak height',1,14,3]],[d,h],([u,v])=>{
 let X=x=>38+20*x,H=y=>310-18*y,track=seq(81,i=>{let t=i/40;return [X(t*u),H(v*t*(2-t))]})
 return [bg+line(X(d),H(h),X(d),310,B,2,'5 5')+box(X(a)-21,309,42,10,Y)+path(track,M,4)+star(X(d),H(h))+dot(X(u),H(v),5,W)+txt(X(a),350,a)+txt(X(d),H(h)-20,'('+d+', '+h+')')+(done?'<circle r="7" fill="white"><animateMotion dur="1.5s" fill="freeze" path="M'+track.map(p=>p.join(' ')).join('L')+'"/></circle>':''),'y = '+v+'[1 − ((x − '+u+') / '+u+')²] · Landing x = '+(2*u)]},
 v=>same(v,[d,h])||'Your peak must coincide with the star. The two ground crossings are equally far from the peak.','The vertex is halfway between the ground crossings.','The axis of symmetry is x = '+a+'/2 = '+d+'. At the vertex the squared term vanishes, so its height must be '+h+'.','Launch')
 }
 if(id===2||id===11){
 let a=rand()*sign(),b=rand()*sign(),u=r(-4,4),v=r(-4,4),mirror=id===11
 if(!u&&!v)u=2
 if(mirror&&u===a)u=0;if(mirror&&v===b)v=0;let p=mirror?u*2-a:a+u,q=mirror?v*2-b:b+v,z=mirror?[p,q]:[a,b],X=t=>300+10*t,H=t=>190-10*t
 return build(mirror?'Find the reflected light':'Sail against the current',mirror?'Reflect ('+a+', '+b+') first across x = '+u+' and then across y = '+v+'.':'The sea pushes you by ('+u+', '+v+'). Choose a steering vector that ends at ('+p+', '+q+'). East and north are positive.',[['East / x',-19,19,z[0]===0&&z[1]===0?1:0],['North / y',-19,19,0]],z,([x,y])=>{
 let i=mirror?x:x+u,j=mirror?y:y+v
 return [grid()+line(0,190,600,190)+line(300,0,300,390)+(mirror?line(X(u),0,X(u),390,V,2,'5 4')+line(0,H(v),600,H(v),V,2,'5 4')+dot(X(a),H(b),8,Y)+path([[X(a),H(b)],[X(x),H(b)],[X(x),H(y)]],M):star(X(p),H(q))+line(300,190,X(x),H(y),M,4)+line(X(x),H(y),X(i),H(j),Y,4))+dot(X(i),H(j),6,W), 'White marker ('+i+', '+j+') · '+(mirror?'Gold marks the original point.':'Gold segment = drift.') ]},t=>same(t,z)||'Check the horizontal and vertical distances independently.',mirror?'A mirror lies at the midpoint of a point and its image.':'Subtract the drift from the destination.',mirror?'The reflected coordinates are 2 × '+u+' − ('+a+') = '+p+' and 2 × '+v+' − ('+b+') = '+q+'.':'Steer ('+a+', '+b+'). Adding ('+u+', '+v+') gives ('+p+', '+q+').',mirror?'Reflect':'Sail')
 }
 if(id===3||id===15){
 let geo=id===15,a=rand(),b=geo?r(2,4):rand(),n=r(4,6),terms=seq(n,i=>geo?a*b**i:a+b*i),ans=terms[n-1],options=[ans,ans+b,ans-b,ans+(geo?a:1)]
 for(let j=3;j;j--){let k=r(0,j);[options[j],options[k]]=[options[k],options[j]]}
 g.choices=options
 return build(geo?'Follow the echoes':'Light the next lantern',geo?'Each chamber multiplies the last signal by the same number. Choose the next intensity.':'These evenly spaced lanterns increase in brightness by a constant amount. Choose the next reading.',[],[options.indexOf(ans)],v=>[bg+join(n,i=>{let x=45+i*510/(n-1),y=230-120*i/(n-1);return line(x,y, x,310,B,3)+dot(x,y,26,'#ffdf8b27')+dot(x,y,13,i<n-1?Y:M)+txt(x,y-37,i<n-1?terms[i]:options[v[0]]??'?',W,21)}),'First reading '+a+' · Find term '+n],v=>options[v[0]]===ans||'Look at the change from the first reading to the second.',geo?'Divide consecutive terms.':'Subtract consecutive terms.',(geo?'Common ratio ':'Common difference ')+b+'. Term '+n+' = '+a+(geo?' × '+b+'^':' + '+b+' × ')+(n-1)+' = '+ans+'.','Activate')
 }
 if(id===4){
 let x=rand(),y=rand(),a=r(2,4),b=r(5,9),n=x+y,m=a*x+b*y
 return build('Balance the hold','Pack '+n+' crates weighing '+m+' kg in total. Blue crates weigh '+a+' kg and gold crates weigh '+b+' kg.',[list('Blue crates',n),list('Gold crates',n)],[x,y],([u,v])=>[bg+path([[25,274],[575,274],[526,319],[75,319]],N,4,N)+join(u+v,i=>box(56+i%14*35,239-35*Math.floor(i/14),31,31,i<u?M:Y)),'Crates '+(u+v)+' / '+n+' · Weight '+(u*a+v*b)+' / '+m+' kg'],v=>same(v,[x,y])||'Meet both targets. Swap a blue crate for a gold one to increase the mass by '+(b-a)+' kg.','First imagine that all crates are blue.','All blue gives '+(n*a)+' kg. The extra '+(m-n*a)+' kg requires '+y+' swaps of '+(b-a)+' kg. That leaves '+x+' blue crates.','Load ship')
 }
 if(id===5){
 let k=rand(),t=r(2,7)*2,f=(x,a,b)=>12+a*Math.cos(2*pi*x/b)
 return build('Match the tide','The water oscillates around 12 m. High tide reaches '+(12+k)+' m at hour zero. The next high tide is at hour '+t+'.',[['Amplitude (m)',1,10,1],['Period (h)',2,16,3]],[k,t],([a,b])=>[grid()+line(30,190,570,190)+curve(u=>[30+540*u,190-14*(f(16*u,a,b)-12)])+star(30,190-14*k)+star(30+t*540/16,190-14*k)+join(9,i=>txt(30+67.5*i,365,i*2,B)),'h(t) = 12 + '+a+' cos(2πt / '+b+')'],v=>same(v,[k,t])||'Check for an earlier peak between the two stars.','Amplitude measures the distance from the centre to a peak.','Amplitude = '+(12+k)+' − 12 = '+k+' m. Consecutive peaks are '+t+' hours apart, so the period is '+t+' hours.','Set gates')
 }
 if(id===6){
 let n=r(4,7),a=seq(n,rand),x=r(1,18),m=sum(a)+x
 return build('Restore the log','The mean of '+(n+1)+' wind speeds is exactly '+m+'/'+(n+1)+' knots. Recover the last reading.',[list('Missing speed',20)],[x],([u])=>[bars([...a,u],20,n,1)+line(25,314-11*m/(n+1),575,314-11*m/(n+1),V,3,'6 5'),'Current mean = '+(sum(a)+u)+'/'+(n+1)+' · Violet = target mean'],([u])=>x===u||'Your total is '+(sum(a)+u)+'. Multiply the target mean by the count.','Mean × count = total.','The total must be '+m+'. Known readings sum to '+sum(a)+', so the missing reading is '+x+' knots.','Restore')
 }
 if(id===7||id===19){
 let arc=id===19,a=r(1,23)*15,radius=r(2,10),X=u=>300+140*Math.cos(u*pi/180),H=u=>193-140*Math.sin(u*pi/180)
 return build(arc?'Calibrate the arc':'Read the night sky',arc?'The radius is '+radius+' m. Set a counterclockwise turn giving arc length '+(a*radius)+'π/180 m.':'Aim at the star with coordinates ('+fmt(Math.cos(a*pi/180))+', '+fmt(Math.sin(a*pi/180))+'), rounded to three decimal places. Start at the right and turn anticlockwise.',[['Degrees',0,360,0]],[a],([u])=>[wheel(300,193,140)+line(125,193,475,193)+line(300,32,300,354)+curve(t=>[X(t*u),H(t*u)],80,Y)+line(300,193,X(u),H(u),M,4)+dot(X(u),H(u),6,M)+(arc?'':star(X(a),H(a)))+txt(495,200,'0°')+txt(300,24,'90°')+txt(80,200,'180°')+txt(300,380,'270°'),arc?'Arc = '+(u*radius)+'π/180 m':'(cos θ, sin θ) = ('+fmt(Math.cos(u*pi/180))+', '+fmt(Math.sin(u*pi/180))+')'],([u])=>u===a||'Check your direction and the size of the turn.',arc?'Use s = rθ with θ in radians.':'The horizontal coordinate is cosine. Sine gives the vertical coordinate.',arc?'Divide the arc length by '+radius+' to get '+a+'π/180 radians. This is '+a+'°.':'The turn is '+a+'°. The horizontal and vertical projections are '+fmt(Math.cos(a*pi/180))+' and '+fmt(Math.sin(a*pi/180))+'.','Align')
 }
 if(id===8){
 let a=sign()*r(1,3),b=sign()*rand(),x=sign()*r(1,3),d=2*a*x+b,f=t=>a*t*t+b*t,X=t=>300+54*t,H=t=>200-1.7*t
 return build('Lay the tangent','A hillside follows f(x) = '+a+'x² '+(b<0?'− ':'+ ')+Math.abs(b)+'x. Set the rail gradient at x = '+x+'.',[['Rail gradient',-30,30,d===0?2:0]],[d],([u])=>[grid()+line(30,200,570,200)+line(300,0,300,390)+curve(t=>[X(10*t-5),H(f(10*t-5))])+curve(t=>[X(10*t-5),H(f(x)+u*(10*t-5-x))],2,Y)+dot(X(x),H(f(x)),7,W),'Contact ('+x+', '+f(x)+') · Gold rail slope '+u+' · Axes scaled separately'],([u])=>u===d||'The line passes through the point at every setting. Match the local slope too.','Differentiate ax² + bx to obtain 2ax + b.','f′('+x+') = '+(2*a)+' × ('+x+') + ('+b+') = '+d+'.','Fix rail')
 }
 if(id===9){
 let n=r(7,17+level)
 return build('Grow the reef','Use all '+(4*n)+' m of rope to enclose the largest possible rectangle. Choose a whole-number width.',[['Width (m)',1,2*n-1,2]],[n],([u])=>{let v=2*n-u,k=145/n;return [grid()+box(300-u*k/2,195-v*k/2,u*k,v*k,'#297874')+txt(300,30,u+' m',Y)+txt(510,202,v+' m',M),'Area = '+u+' × '+v+' = '+u*v+' m²']},([u])=>u===n||'Try moving the two side lengths closer together.','For width x the area is x('+2*n+' − x). Where does its derivative vanish?','A′(x) = '+2*n+' − 2x. At x = '+n+' the derivative is zero. A″ = −2, so this gives the maximum '+n*n+' m².','Build reef')
 }
 if(id===10||id===20){
 let tour=id===20,n=tour?5:5+(level>=2?1:0),a=seq(n)
 for(let j=n-1;j>0;j--){let k=r(0,j);[a[j],a[k]]=[a[k],a[j]]}
 let pos=seq(n,i=>[300+220*Math.sin(i*2*pi/n),193-148*Math.cos(i*2*pi/n)]),name=x=>abc[x],show=v=>v.map(name).join(' → '),edges=[],key=(a,b)=>Math.min(a,b)*10+Math.max(a,b)
 function edge(x,y){edges.push([x,y,r(1,9)])}
 if(tour){for(let i=0;i<n;i++)for(let j=0;j<i;j++)edge(i,j)}
 else{a.forEach((x,i)=>edge(x,a[(i+1)%n]));edge(a[0],a[2])}
 let find=(x,y)=>edges.find(([u,v])=>key(u,v)===key(x,y)),cost=v=>sum(v.slice(1).map((x,i)=>find(x,v[i])?.[2]||0)),best=Infinity,sol=[...a,a[0],a[2]]
 function search(v){if(v.length===n){let z=v.concat(0);if(cost(z)<best){best=cost(z);sol=z}return}for(let j=1;j<n;j++)if(!v.includes(j))search(v.concat(j))}
 if(tour)search([0])
 g.choices=seq(n,name);g.route=true;g.limit=sol.length
 const valid=v=>v.slice(1).every((x,i)=>find(v[i],x)),used=v=>new Set(v.slice(1).map((x,i)=>key(v[i],x)))
 return build(tour?'Beat the ferry chart':'Trace every crossing',tour?'Visit all five islands exactly once, then return to your start. Minimise the sum of the fares.':'Tap islands or choose their letters in order. Cross every bridge exactly once. Revisiting an island is allowed.',[],sol,v=>{
 let visited=used(v)
 return [grid()+edges.map(([x,y])=>line(...pos[x],...pos[y],visited.has(key(x,y))?M:B,visited.has(key(x,y))?5:2)).join('')+(tour?edges.map(([x,y,w])=>{let u=(pos[x][0]+pos[y][0])/2,h=(pos[x][1]+pos[y][1])/2;return dot(u,h,15,N)+txt(u,h+6,w,Y)}).join(''):'')+pos.map(([x,y],i)=>'<g data-pick="'+i+'">'+dot(x,y,26,i===v.at(-1)?Y:v.includes(i)?M:W)+txt(x,y+7,name(i),N,22)+dot(x,y,34,'transparent')+'</g>').join(''),(show(v)||'Choose your first island')+(valid(v)?tour?' · Fare '+cost(v):' · '+visited.size+' / '+edges.length+' bridges':' · No bridge for this step')]},
 v=>!valid(v)?'That route includes a missing connection. Use Undo.':v.length!==sol.length?'Choose '+sol.length+' letters including both endpoints.':tour?new Set(v.slice(0,n)).size!==n||v[0]!==v[n]?'Visit each island once and close the loop.':cost(v)===best||'This tour costs '+cost(v)+'. A cheaper loop exists.':used(v).size===edges.length||'One of the bridges was used twice.',tour?'Try the lowest fares without closing a smaller loop too early.':'Count edges at each island. Start at one of the two islands with odd degree.',show(sol)+(tour?' costs '+best+'. Comparing all 24 orders with A fixed confirms the minimum.':' uses each of the '+edges.length+' bridges once. Its endpoints each have three bridges.'),'Sail route')
 }
 if(id===12){
 let roots=seq(3,i=>r(0,2)+3*i-4);g.choices=seq(9,i=>i-4);g.toggle=true
 return build('Mark the three zeros','Select every value of x for which the curve meets the waterline y = 0. Tap again to remove a marker.',[],roots.map(t=>t+4),v=>{let f=x=>roots.reduce((m,u)=>m*(x-u),1),X=x=>300+54*x
 return [grid()+line(30,195,570,195,W)+curve(t=>[X(10*t-5),195-4*f(10*t-5)])+join(9,i=>txt(X(i-4),232,i-4,Y))+v.map(i=>dot(X(i-4),195,7,Y)).join(''),'f(x) = '+roots.map(k=>k?'(x '+(k>0?'−':'+')+' '+Math.abs(k)+')':'x').join('')]},v=>v.length===3&&roots.every(t=>v.includes(t+4))||'Select one zero for each factor.','A product is zero whenever any factor is zero.','Solve the three linear factors separately. The roots are '+roots.join(', ')+'.','Mark reef')
 }
 if(id===13){
 let a=rand(),b=r(2,4)
 return build('Culture the algae','Your culture must contain '+a*b+' cells on day 1 and '+a*b*b*b+' on day 3. Rebuild the daily growth rule.',[['Day 0 cells',1,12,1],['Daily multiplier',1,5,2]],[a,b],([x,y])=>[bars(seq(4,i=>x*y**i),Math.max(x*y**3,a*b**3)), 'N(t) = '+x+' × '+y+'ᵗ'],v=>same(v,[a,b])||'Compare days 1 and 3. Two growth steps separate them.','Divide day 3 by day 1 and take the positive square root.','The ratio is '+b*b+', so each day multiplies by '+b+'. Dividing day 1 by '+b+' gives '+a+' at day 0.','Grow')
 }
 if(id===14){
 let a=rand(),b=rand(),c=rand(),d=rand(),j=r(0,3),sol=[[1],[0,1,2],[0],[3]][j];g.toggle=true;g.choices=['A only','Both','B only','Neither']
 return build('Flag the right zones','Select the regions in '+['A ∩ B','A ∪ B','A \\ B','the complement of A ∪ B'][j]+'. The numbers count specimens.',[],sol,v=>[box(24,20,552,350,v.includes(3)?'#58625c':'#154159',15)+dot(220,180,125,v.includes(0)?Y:'#358b8a')+dot(380,180,125,v.includes(2)?Y:'#8c88ce')+'<path d="M300 83.95A125 125 0 0 1 300 276.05A125 125 0 0 1 300 83.95" fill="'+(v.includes(1)?Y:'#a6dad5')+'"/>'+txt(149,77,'A')+txt(450,77,'B')+txt(181,190,a,N,28)+txt(300,190,c,N,28)+txt(415,190,b,N,28)+txt(522,334,d,v.includes(3)?Y:W,25),'Selected specimens '+sum(v.map(i=>[a,c,b,d][i]))+' of '+(a+b+c+d)],v=>v.length===sol.length&&sol.every(i=>v.includes(i))||'Check the shared region and the area outside both circles.','Intersection means both. Union means at least one. A difference removes the second set.',sol.map(i=>g.choices[i]).join(' + ')+' gives '+sum(sol.map(i=>[a,c,b,d][i]))+' specimens.','Flag zones')
 }
 if(id===16){
 let n=r(6,15+level),a=r(1,n-1),k=2*n
 return build('Stock the pearl bag','Use exactly '+k+' pearls. Set the chance of drawing gold to '+a+'/'+n+'. Each pearl is equally likely.',[list('Gold pearls',k),list('Mint pearls',k)],[2*a,2*(n-a)],([u,v])=>[grid()+join(u+v,i=>dot(53+45*(i%12),52+45*Math.floor(i/12),16,i<u?Y:M)),'P(gold) = '+(u+v?u+'/'+(u+v):'undefined')+' · Total '+(u+v)],([u,v])=>u+v===k&&u===2*a||'Check the total first. Then scale the numerator by the same factor as the denominator.','The new total is twice the original denominator.','Gold = '+k+' × '+a+'/'+n+' = '+2*a+'. The remaining '+2*(n-a)+' pearls are mint.','Seal bag')
 }
 if(id===17){
 let n=r(4,9),a=r(1,n-1),p=rand(),q=rand()+10,m=a*p+(n-a)*q
 return build('Price the wheel','The wheel has '+n+' equal sectors. Mint pays '+n*p+' coins, gold pays '+n*q+'. Set a ticket price that makes expected net gain zero.',[list('Ticket price',n*q)],[m],([u])=>[join(n,i=>path([[300,185],...seq(25,j=>[300+146*Math.cos((i+j/24)*2*pi/n),185+146*Math.sin((i+j/24)*2*pi/n)]),[300,185]],N,3,i<a?M:Y))+dot(300,185,38,N)+txt(300,193,u,W,25)+txt(300,369,a+' mint · '+(n-a)+' gold'),'Net outcomes '+(n*p-u)+' and '+(n*q-u)+' coins'],([u])=>u===m||'The long-run average gain is '+(m>u?'positive. Raise the price.':'negative. Lower the price.'),'Weight each payout by its share of the sectors.','The expected payout is ('+a+' × '+n*p+' + '+(n-a)+' × '+n*q+') / '+n+' = '+m+' coins. Charging this amount makes the expected net change zero.','Set price')
 }
 if(id===18){
 let a=rand(),b=rand(),c=rand(),d=r(1,4),e=r(1,4),total=a*d-b*e+c*2
 return build('Manage the waterline','Inflow is positive and drainage is negative. Each interval lasts '+d+', '+e+' and 2 minutes respectively. Reach a net change of '+total+' litres by adjusting the final flow.',[list('Final L/min',12)],[c],([u])=>{let dx=530/(d+e+2),x=35
 return [grid()+line(25,201,575,201)+[a,-b,u].map((y,i)=>{let w=[d,e,2][i]*dx,o=box(x,Math.min(201,201-y*12),w-2,Math.abs(y*12),y<0?R:M,1)+txt(x+w/2,201-y*12+(y<0?24:-10),y)+txt(x+w/2,367,[d,e,2][i]+'m',B);x+=w;return o}).join(''),'Signed area = '+a+' × '+d+' − '+b+' × '+e+' + '+u+' × 2']},([u])=>u===c||'The red rectangle removes water. Multiply every rate by its duration.','Subtract the signed area of the first two intervals from the target.','The first two intervals contribute '+(a*d-b*e)+' L. The final interval needs '+2*c+' L over two minutes, giving '+c+' L/min.','Run pumps')
 }
 throw Error('Unknown island')
}
load();addEventListener('hashchange',route);route()
