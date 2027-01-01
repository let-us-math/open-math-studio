registerLesson(1,(()=>{let motion;
const chapters=[
['Launch','Model a basketball shot','Projectile motion','Shoot',[['Launch slope',.4,1.3,.05],['Release (m)',1,2,.25]]],
['Vertex','Translate and stretch','Vertex form','Trace',[['Scale a',-2,2,.25],['Shift h',-3,3,.5],['Height k',-3,3,.5]]],
['Algebra','Complete the square','Standard form','Trace',[['Coefficient b',-6,6,1],['Intercept c',-3,5,1]]],
['Roots','Count the intersections','Roots and symmetry','Trace',[['Centre h',-2,2,.5],['Height k',-4,3,.25]]],
['Tangency','Find the boundary','A line and a curve','Trace',[['Slope m',-4,4,.5],['Intercept n',-5,4,.25]]],
['Locus','Construct a parabola','Focus and directrix','Sweep',[['Focus p',.5,2,.25],['Position x',-3,3,.1]]],
['Optimise','Fit a rectangle','Area under an arch','Sweep',[['Half-width u',0,3,.05]]],
['Proof','Control both roots','Parameter investigation','Trace',[['Parameter k',-3,5,.25]]]
];
// Each question stores the initial model, task, answer rule, scaffold and full reasoning.

const tasks=[
[
Q([.8,1],'Can you make the shot?','The centre of a ball starts 1 m above the floor. The target is 8 m away and 2.6 m high. The horizontal speed stays at 7 m/s. We ignore air resistance and the size of the ball.','Keep the release height at 1 m. Adjust the launch slope until the curve passes through the centre of the target. Press Shoot to see the flight.','lab',([s,r])=>s===1&&r===1,'At x = 8, the height is 1 + 8s − 6.4. Set this equal to 2.6.','The launch slope is 1. At x = 8 the height is 1 + 8 − 6.4 = 2.6 m. At this point the ball is travelling downwards.'),
Q([1,1],'Where does the curve turn?','For this shot, the ball is at the same height when x = 2 and x = 8. Use the symmetry of the flight path to locate its highest point.','How far from the release point, measured horizontally in metres, does the ball reach its maximum height?','num',5,'The turning point lies halfway between any two positions at equal height.','The axis of symmetry is x = (2 + 8)/2 = 5. Substituting gives y = 3.5 m. The distance is 5 m and the height is 3.5 m.'),
Q([1,1],'A second shot','Keep the launch slope at 1. Raise the release height from 1 m to 1.5 m. Compare the two paths at the same horizontal distance.','What happens to the turning point?',['It moves 0.5 m to the right.','It moves 0.5 m upwards.','Its height doubles.'],1,'Only the constant term changes.','Every height increases by 0.5 m. The vertex moves from (5, 3.5) to (5, 4).'),
Q([1,1],'Why a square appears','Gravity gives y = 1 + 7t − 4.9t², where t is time in seconds. The horizontal distance is x = 7t.','Which expression replaces −4.9t² when we write the height in terms of x?',['−0.7x²','−4.9x²','−0.1x²'],2,'Square the entire expression t = x/7.','We have −4.9(x/7)² = −4.9x²/49 = −0.1x². Constant vertical acceleration produces the quadratic term.'),
Q([1,1],'Where does the model end?','The mathematical curve y = 1 + x − 0.1x² continues below the floor. The physical flight ends when the ball reaches the floor.','How far does the ball travel horizontally before landing? Give the distance in metres to two decimal places.','num',10.92,'Set y = 0. Multiply through by −10 and solve x² − 10x − 10 = 0.','Completing the square gives (x − 5)² = 35. Only 5 + √35 ≈ 10.92 m is in the direction of flight. The other root is negative.')
],
[
Q([1,0,0],'Move the turning point','The new model is y = a(x − h)² + k. The lowest or highest point of a parabola is its vertex. Move the controls and watch the vertex follow.','Build an upward curve with vertex (2, −1) that passes through (3, 1).','lab',([a,h,k])=>a===2&&h===2&&k===-1,'First set h and k. At x = 3, the squared bracket is 1.','Substituting (3, 1) gives 1 = a(3 − 2)² − 1. Therefore a = 2. The vertex and one other point determine this vertical parabola.'),
Q([1,-2,1],'Read the sign inside','For y = (x + 2)² + 1, the squared expression has its smallest possible value when the bracket is zero.','What is the x-coordinate of the vertex?','num',-2,'Solve x + 2 = 0.','The square vanishes at x = −2. The graph moves two units to the left and one unit up.'),
Q([-.5,1,3],'Which values are possible?','Consider y = −0.5(x − 1)² + 3 for every real x. The graph only shows part of this infinite curve.','What is the complete range of y?',['y ≥ 3','y ≤ 3','−4 ≤ y ≤ 3'],1,'A real square is non-negative. Multiplying by a negative number reverses the inequality.','The maximum is 3 at x = 1. As the distance from 1 grows, y decreases without bound.'),
Q([1,0,0],'Make a fair comparison','Keep h = k = 0. Compare a = 1 and a = 0.25 at a fixed height of 1.','What happens to the distance between the two points at that height?',['It doubles.','It quadruples.','It halves.'],0,'Solve x² = 1 first. Then solve 0.25x² = 1.','The two x-values change from ±1 to ±2. The width changes from 2 to 4. Horizontal distances scale with the reciprocal square root of a.'),
Q([1,1,1],'When a parabola disappears','Set a = 0. Try changing h while keeping k fixed. The vertex marker disappears.','Why does h stop affecting the graph?',['The curve has two equal roots.','The axis moves to x = 0.','The entire squared term is multiplied by zero.'],2,'Simplify 0(x − h)² + k.','Only y = k remains. This is a horizontal line. A quadratic function must have a non-zero leading coefficient.')
],
[
Q([-4,1],'Follow the moving vertex','This time the leading coefficient is fixed at 1. The curve is y = x² + bx + c. Change b and watch both coordinates of the vertex.','Choose b and c so that the vertex is (−2, −1).','lab',([b,c])=>b===4&&c===3,'Expand (x + 2)² − 1.','The expansion is x² + 4x + 4 − 1 = x² + 4x + 3. So b = 4 and c = 3.'),
Q([-6,5],'Complete the square','Return to y = x² − 6x + 5. To obtain a perfect square, halve the coefficient of x and square the result.','Which expression is equivalent for every real x?',['(x − 3)² + 5','(x − 3)² − 4','(x + 3)² − 4'],1,'Expanding (x − 3)² introduces a constant of 9.','We write x² − 6x + 9 − 9 + 5 = (x − 3)² − 4. Its minimum is −4.'),
Q([2,2],'Generalise the method','In x² + bx + c, adding and subtracting the same number keeps the expression unchanged.','Which number completes the square in x² + bx?',['b²/2','b/2','b²/4'],2,'Expand (x + b/2)².','The middle term is 2x(b/2) = bx. The constant required is (b/2)² = b²/4.'),
Q([-2,2],'A hidden path','Set c = 2 and vary b. Imagine tracing the vertex (h, k) as b takes every real value. The slider shows a sample of these values.','Which equation describes all these vertices?',['k = 2 − h²','k = 2 + h²','k = 2 − 2h'],0,'Use h = −b/2 and k = 2 − b²/4.','Since h² = b²/4, we have k = 2 − h². The vertices of upward parabolas trace a downward parabola.'),
Q([4,3],'Build the general proof','Now allow any non-zero leading coefficient a. Arrange the steps to find the vertex of y = ax² + bx + c.','Move the steps into a logical order using the arrows.','order',['Factor a from the first two terms.','Inside the bracket, add and subtract (b/(2a))².','Rewrite as a(x + b/(2a))² + c − b²/(4a).','Read off h = −b/(2a) and k = c − b²/(4a).'],'First make the coefficient of x² inside the bracket equal to 1.','After factoring, the linear term inside is (b/a)x. Its half-coefficient is b/(2a). Multiplying the correction by a subtracts b²/(4a).')
],
[
Q([0,-1],'Design the roots','In y = (x − h)² + k, the real roots are the x-coordinates where the curve meets the horizontal axis.','Adjust the controls so that the roots are −1 and 3.','lab',([h,k])=>h===1&&k===-4,'The axis is halfway between the roots. Each root is two units from the axis.','Their midpoint is 1. At x = 3 the squared term is 4, so k = −4. This gives y = (x − 1)² − 4.'),
Q([1,-4],'Bring two roots together','Keep h = 1. Raise k from −4 until the two roots meet. Continue raising it and observe what happens.','At which value of k does the equation have exactly one distinct real root?','num',0,'Solve (x − 1)² = −k.','When k = 0, both solutions coincide at x = 1. If k is positive, the equation asks a real square to be negative.'),
Q([1,-2],'Measure the gap','For y = (x − 1)² − 2, the roots are equally spaced around x = 1.','What is the exact distance between them?',['√2','2√2','4'],1,'A root is √2 units from the axis on either side.','Subtract 1 − √2 from 1 + √2. The centre cancels, leaving 2√2.'),
Q([-1,2],'Connect two descriptions','For y = ax² + bx + c, let Δ = b² − 4ac. Completing the square gives vertex height k = −Δ/(4a).','If a is negative and Δ is positive, what must happen?',['The curve lies below the axis.','The curve touches the axis once.','The vertex lies above the axis and the curve crosses twice.'],2,'Check the sign of −Δ/(4a), then consider the opening direction.','Here k is positive and the arms point downwards. Both cross the axis. The model shows this case with a = −1.'),
Q([1,-2.25],'Find the missing constant','Consider x² − 2x + c = 0. The two roots differ by exactly 3. The controls use vertex form.','What is c? Give your answer as a decimal.','num',-1.25,'The roots are 1 ± 1.5. Expand (x − 1)² − 1.5².','The vertex height is −2.25. Expanding gives x² − 2x + 1 − 2.25, so c = −1.25.')
],
[
Q([2,1],'Touch the curve once','The green line is y = mx + n. The purple curve is y = x². A tangent to this parabola meets it at one point.','Keep m = 2. Change n until the two intersections merge.','lab',([m,n])=>m===2&&n===-1,'Rearrange x² = 2x + n as (x − 1)² = 1 + n.','The right side must be zero, so n = −1. The point of contact is (1, 1).'),
Q([-2,-1],'Locate the contact point','The line y = −2x − 1 touches the parabola. At the point of contact, both equations give the same y-value.','What is the x-coordinate of this point?','num',-1,'Bring the terms together to make a perfect square.','The equation is x² + 2x + 1 = 0. Its repeated root is x = −1.'),
Q([3,-2.25],'A rule for every slope','For any line y = mx + n, the intersection equation is x² − mx − n = 0.','Which condition makes the line tangent?',['n = −m²/4','n = m²/4','n = −m/2'],0,'A repeated root requires a zero discriminant.','The discriminant is m² + 4n. Setting it to zero gives n = −m²/4 and contact at x = m/2.'),
Q([0,-4],'Two tangents from one point','Every line through (0, −4) has intercept −4 unless it is vertical. A vertical line cannot be tangent to y = x². Try varying m with n fixed.','Which two slopes give tangents through that point?',['−2 and 2','−4 and 4','0 and 4'],1,'Use m² + 4(−4) = 0.','The equation m² = 16 has solutions m = ±4. They touch at (−2, 4) and (2, 4).'),
Q([2,-1],'Can a tangent cross?','At x = t the tangent is y = 2tx − t². To compare the two heights, subtract the height of the tangent from the height of the curve.','Which identity proves that the curve never falls below its tangent?',['x² − 2tx − t² = (x − t)²','x² + 2tx + t² = (x + t)²','x² − (2tx − t²) = (x − t)²'],2,'Use brackets when subtracting the line.','The difference is a square, so it is non-negative. Equality holds only at x = t. This proves the claim for all real t without relying on the size of a graph.')
],
[
Q([1,1.2],'A different definition','A parabola consists of all points equally far from a fixed point F, the focus, and a fixed line, the directrix. The dashed segment from P to the line is perpendicular to it.','Keep p = 1. Move P to the right of the axis until its distance from F is 2 units.','lab',([p,x])=>p===1&&x===2,'The directrix is y = −1. A point two units above it has y = 1.','At P = (2, 1) the focus is two units to the left and the directrix is two units below. A second point (−2, 1) has the same distances.'),
Q([1,0],'Find the vertex','For p > 0 the focus is (0, p) and the directrix is y = −p. The vertex lies on their axis of symmetry.','Where is the vertex for every positive p?',['(0, 0)','(0, p)','(0, −p)'],0,'Look halfway between the focus and the nearest point on the directrix.','Along x = 0, the midpoint between y = p and y = −p is 0. Both distances are p.'),
Q([1.5,2],'Translate distance into algebra','Take P = (x, y) on the curve. Its distance to the line is y + p. Use Pythagoras to express the distance to F.','Which equation sets the squared distances equal?',['x² + (y + p)² = (y − p)²','x² + (y − p)² = (y + p)²','x² + y² = p²'],1,'The vertical difference between P and F is y − p.','Expanding both sides cancels y² and p². What remains is x² − 2py = 2py, so x² = 4py.'),
Q([.5,2],'Move the focus','Keep x = 2. Change p from 0.5 to 2. Observe the height of P as the focus moves away from the vertex.','What fraction of its original height remains?',['One half','Twice the height','One quarter'],2,'For fixed x, use y = x²/(4p).','The focus distance is multiplied by four. Since y is inversely proportional to p, the height falls from 2 to 0.5.'),
Q([1.5,3],'A chord through the focus','A horizontal chord through the focus meets the parabola twice. This chord is called the latus rectum.','For p = 1.5, what is the length of this chord?','num',6,'Put y = p into x² = 4py. Find both x-values.','The endpoints have x = ±2p. The chord has length 4p = 6. This relationship gives a geometric measure of the width.')
],
[
Q([1],'Build a window','A window sits under the arch y = 9 − x². Its base lies on the horizontal axis and its upper corners lie on the curve. Let u be half its width.','Make a window that is 4 units wide and 5 units high.','lab',([u])=>u===2,'The full width is twice the slider value.','With u = 2 the upper corners are (−2, 5) and (2, 5). The area is 4 × 5 = 20 square units.'),
Q([1.5],'Express the area','Moving the upper corners outwards increases the width but decreases the height. The model only permits 0 ≤ u ≤ 3.','Which function gives the area?',['A = u(9 − u²)','A = 2u(9 − u²)','A = 2u(9 − 2u²)'],1,'The top right corner is (u, 9 − u²).','The width is 2u and the height is 9 − u². Therefore A = 18u − 2u³.'),
Q([1.5],'Search for the best fit','Sweep through the allowed widths. Watch the area increase and then decrease. The slider moves in steps of 0.05.','Find the slider position with the largest displayed area.','lab',([u])=>u===1.75,'Inspect the readings at 1.70, 1.75 and 1.80.','At u = 1.75 the area is 20.78125, slightly above 20.774 at 1.70. The slider locates a good estimate. We still need the exact maximum.'),
Q([1.75],'Prove the maximum','For A(u) = 18u − 2u³ we have A′(u) = 18 − 6u². Find where this derivative changes from positive to negative in the interval [0, 3].','Which value gives the maximum area over all real choices of u in the interval?',['u = √3','u = 1.75','u = 3'],0,'Set 18 − 6u² equal to zero. Only one root is in the domain.','At u = √3 the area changes from increasing to decreasing. Both endpoints give zero. The exact maximum is 2√3(9 − 3) = 12√3.'),
Q([1.75],'A proof without calculus','Let r = √3. The exact difference between 12√3 and the area is 2(u − r)²(u + 2r). Consider all u from 0 to 3.','What proves that the largest area occurs only at u = r?',['Both factors are always strictly positive.','The square is non-negative and the other factor is positive.','The two endpoints have equal areas.'],1,'When does the squared factor become zero?','The difference cannot be negative and vanishes only at u = r. Expanding with r² = 3 verifies the identity. This establishes a unique maximum.')
],
[
Q([0],'Two roots, both positive','Explore x² − 2kx + k + 2 = 0. A root at zero does not count as positive. The curve must cross the horizontal axis twice to the right of the origin.','Find the smallest value on the slider that gives two distinct positive roots. The step size is 0.25.','lab',([k])=>k===2.25,'At k = 2 the curve only touches the axis. Try the next step.','At k = 2.25 the sum is 4.5, the product is 4.25 and the discriminant is positive. Now prove which real values of k work.'),
Q([-1.5],'First demand distinct roots','The discriminant is 4k² − 4(k + 2). Factor it before solving the strict inequality Δ > 0.','When are the roots real and distinct?',['−1 < k < 2','k ≤ −1 or k ≥ 2','k < −1 or k > 2'],2,'Factor k² − k − 2 as (k − 2)(k + 1).','The factors have the same sign outside the interval between the roots. At either endpoint Δ = 0, so both endpoints are excluded.'),
Q([-1.5],'Test a tempting shortcut','A student claims that two distinct real roots must both be positive if their product is positive. Take k = −1.5.','Why is this a counterexample?',['Both roots are negative.','One root is zero.','The roots have opposite signs.'],0,'Their product is 0.5 and their sum is −3.','A positive product means equal signs. The negative sum forces both roots to be negative. For positivity we must also check the sum.'),
Q([3],'Assemble the argument','For two distinct real roots, a positive product and positive sum together guarantee that both roots are positive.','Arrange the proof from the intersection condition to the final answer.','order',['Require Δ > 0 for two distinct real roots.','Factor Δ to obtain k < −1 or k > 2.','Restrict these intervals using 2k > 0 and k + 2 > 0.','Conclude that exactly k > 2 works.'],'First establish that the roots exist. Then use their sum and product.','The sum requires k > 0 and the product requires k > −2. Their intersection with the discriminant condition is k > 2. Conversely every such k satisfies all three tests.'),
Q([3],'Push the boundary further','Suppose both distinct roots must now be greater than 1. Shift the origin by writing x = z + 1. The new equation is z² + (2 − 2k)z + 3 − k = 0.','For which real values of k are both original roots greater than 1?',['k > 2','2 < k < 3','2 ≤ k ≤ 3'],1,'Require Δ > 0, 2k − 2 > 0 and 3 − k > 0. Check both endpoints.','The shift preserves the discriminant. The sum of the new roots requires k > 1 and the product requires k < 3. Together with Δ > 0 this gives 2 < k < 3. At 2 the roots coincide and at 3 one root equals 1.')
]];
// Scene coordinates are mathematical units. Use equal scales for the focal construction.
const purple='var(--p)',teal='var(--t)',red='var(--red)',gold='var(--sun)',axis='var(--axis)';
function renderScene(i,j,v,phase=null){
motion=null;let flightEnd=null;let [a,b,c]=v,range=[[-.8,15,-.9,7],[-6,6,-5,7],[-7,7,-14,10],[-6,6,-6,7],[-6,6,-6,10],[-6,6,-2.7,5.3],[-4,4,-1,11],[-6,11,-20,13]][i].slice();
if(i===2&&j===3)range[2]=-10;
if(i===4){let maxX=(Math.abs(a)+Math.sqrt(Math.max(0,a*a+4*b)))/2;range[3]=Math.max(10,Math.ceil(maxX*maxX)+1)}
let [l,r,lo,hi]=range,w=522,H=i===5?348:290,X=x=>48+w*(x-l)/(r-l),Y=y=>22+H*(hi-y)/(hi-lo),front='',g='',eq='',cap='',legend=[],f,h,k,coef=1;
let line=(x,y,u,z,col=axis,size=1,d='')=>'<path d="M'+X(x)+' '+Y(y)+'L'+X(u)+' '+Y(z)+'" fill="none" stroke="'+col+'" stroke-width="'+size+'" stroke-dasharray="'+d+'"/>',
txt=(x,y,t,anc='middle',cl='')=>'<text class="'+cl+'" x="'+x+'" y="'+y+'" text-anchor="'+anc+'">'+t+'</text>',
dot=(x,y,color=purple,R=5)=>'<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="'+R+'" fill="'+color+'" stroke="var(--paper)" stroke-width="2"/>',
par=(x)=>x?'(x'+sign(-x)+')²':'x²',
term=x=>x===1?'':x===-1?'−':fmt(x),
lin=x=>x===0?'':(x<0?' − ':' + ')+(Math.abs(x)===1?'':fmt(Math.abs(x)))+'x',
pair=(x,y)=>'('+fmt(x)+', '+fmt(y)+')',
curve=(fn,col,start=l,end=r,size=3.6,dash='')=>{
const mid=(start+end)/2;
 const p='M'+X(start)+' '+Y(fn(start))+'Q'+X(mid)+' '+Y(2*fn(mid)-(fn(start)+fn(end))/2)+' '+X(end)+' '+Y(fn(end));
return '<path d="'+p+'" fill="none" stroke="'+col+'" stroke-width="'+size+'" stroke-linecap="round" stroke-dasharray="'+dash+'"/>'};
let sx=i===0||i===7?2:1,sy=[1,2,4,2,2,1,2,5][i];
if(i===4&&hi>14)sy=4;if(i===7)sy=5;
for(let x=Math.ceil(l);x<=r;x++){g+=line(x,lo,x,hi,x===0?axis:'var(--grid)',x===0?1.6:1);if(x%sx===0&&x!==0&&x<r)front+=txt(X(x),Y(0)+19,fmt(x))}
for(let y=Math.ceil(lo);y<=hi;y++){g+=line(l,y,r,y,y===0?axis:'var(--grid)',y===0?1.6:1);if(y%sy===0&&y!==0&&y<hi)front+=txt(X(0)-9,Y(y)+5,fmt(y),'end')}
front+=txt(X(0)-9,Y(0)+18,'0','end')+txt(580,Y(0)+5,i?'x':'m','start','label')+txt(X(0),16,i?'y':'m','middle','label');
if(i===0){
 f=x=>b+a*x-.1*x*x;eq='y = '+fmt(b)+' + '+term(a)+'x − 0.1x²';
 let end=(a+Math.sqrt(a*a+.4*b))/.2,x=phase===null?0:end*phase,y=f(x),diff=f(8)-2.6;
 flightEnd=end;motion=t=>{let z=t*end;$('ball').setAttribute('transform','translate('+X(z)+' '+Y(f(z))+') rotate('+(-z*80)+')')};g+=line(0,0,15,0,axis,3)+line(8.55,0,8.55,3.6,axis,4)+line(8.55,2.45,8.55,3.75,teal,7);
 for(let z=-2;z<=2;z++)g+=line(8+z*.23,2.6,8+z*.155,1.96,axis,1.3);
 g+=line(7.54,2.6,8.46,2.6,red,5)+line(8,0,8,2.6,teal,1.6,'4 4')+curve(f,purple,0,end,3.5,'7 6')+dot(8,2.6,teal,5);
 
 let bx=X(x),by=Y(y);
 front+=txt(X(8.8),Y(3.35),'(8, 2.6)','start','label')+'<g id="ball" transform="translate('+bx+' '+by+') rotate('+(-x*80)+')"><circle r="10" fill="#ff9b46" stroke="#763d23" stroke-width="1.5"/><path d="M-10 0H10M0 -10Q9 0 0 10M0 -10Q-9 0 0 10" fill="none" stroke="#763d23" stroke-width="1.2"/></g>';
 cap='At 8 m: '+fmt(f(8))+' m high · '+(Math.abs(diff)<.000001?'On target':fmt(Math.abs(diff))+' m too '+(diff>0?'high':'low'));
 if(end<8)cap='The ball lands at '+end.toFixed(2)+' m, before it reaches the target.';
 legend=[[purple,'Flight path'],[teal,'Target centre'],[gold,'Ball']];
}else{
 if(i===1&&j===0){front+=dot(3,1,red,6)+txt(X(3)+10,Y(1)-9,'(3, 1)','start','label');legend.push([red,'Target'])}
 if(i===1){coef=a;h=b;k=c;eq='y = '+(a?term(a)+par(h)+sign(k):fmt(k))}
 if(i===2){h=-a/2;k=b-h*h;eq='y = x²'+lin(a)+sign(b);if(j===3){g+=curve(x=>b-x*x,teal,l,r,2,'6 5');legend.push([teal,'Vertex path'])}}
 if(i===3){h=a;k=b;coef=j===3?-1:1;eq='y = '+term(coef)+par(h)+sign(k)}
 if(i===4){h=k=0;eq='y = x²  &nbsp; · &nbsp; y = '+(a?term(a)+'x'+sign(b):fmt(b));g+=line(l,a*l+b,r,a*r+b,teal,3);legend.push([teal,'Line'])}
 if(i===5){h=k=0;coef=1/(4*a);eq='x² = '+fmt(4*a)+'y';let y=coef*b*b;
 if(j===4){g+=line(-2*a,a,2*a,a,purple,3);front+=dot(-2*a,a,purple)+dot(2*a,a,purple);legend.push([purple,'Focal chord'])}
 g+=line(l,-a,r,-a,teal,2.6,'8 4')+line(0,a,b,y,red,2.5)+line(b,y,b,-a,red,2.5,'5 4');
 front+=dot(0,a,teal)+dot(b,y,red)+dot(b,-a,teal,4)+txt(X(0)-12,Y(a)-10,'F','end','label')+txt(X(b)+12,Y(y)-8,'P','start','label')+txt(X(5.6),Y(-a)-8,'y = −'+fmt(a),'end','label');
 cap='PF = '+(y+a).toFixed(3)+' · Distance to line = '+(y+a).toFixed(3)+' · Equal axis scales';
 legend.push([teal,'Focus and directrix'],[red,'Equal lengths'])}
 if(i===6){h=0;k=9;coef=-1;eq='y = 9 − x²';let y=9-a*a;
 g+='<rect x="'+X(-a)+'" y="'+Y(y)+'" width="'+(X(a)-X(-a))+'" height="'+(Y(0)-Y(y))+'" fill="'+teal+'" fill-opacity=".18" stroke="'+teal+'" stroke-width="2.5"/>';front+=dot(a,y,teal)+dot(-a,y,teal);
 cap='Width '+fmt(2*a)+' · Height '+fmt(y)+' · Area '+(2*a*y).toFixed(5)+' square units';legend.push([teal,'Window'])}
 if(i===7){h=a;k=a+2-a*a;eq='y = x²'+lin(-2*a)+sign(a+2)}
 f=x=>coef*sq(x-h)+k;g+=curve(f,purple);legend.unshift([purple,coef?'Parabola':'Constant']);
 if([1,2,3,7].includes(i)&&coef){
 g+=line(h,lo,h,hi,teal,1.7,'6 5');front+=dot(h,k,teal,6);
 let tx=X(h),ty=Y(k);
 if(i!==7)front+=txt(tx+(h<0?-12:12),ty+(coef>0&&k>lo+1.5&&Math.abs(k)>1.4?23:-13),'V '+pair(h,k),h<0?'end':'start','label');
 legend.push([teal,'Axis and vertex']);cap='Vertex '+pair(h,k)+' · Axis x = '+fmt(h)+' · '+(coef>0?'Minimum':'Maximum')+' value '+fmt(k)
 }else if(i===1&&!coef)cap='Constant function · No unique turning point';
 if([3,4,7].includes(i)){
 let D=i===4?a*a+4*b:-4*coef*k,mid=i===4?a/2:h,roots=D<0?[]:D===0?[mid]:[mid-Math.sqrt(D)/2,mid+Math.sqrt(D)/2];
 roots.forEach(x=>front+=dot(x,i===4?x*x:0,red,5.5));legend.push([red,i===4?'Intersection':'Real root']);
 cap=(i===7?'Vertex '+pair(h,k)+' · ':'')+'Δ = '+fmt(D)+' · '+(roots.length?'x '+(roots.every(x=>round(x)===x)?'= ':'≈ ')+roots.map(x=>fmt(+x.toFixed(3))).join(' and '):i===4?'No intersection':'No real roots')
 }
 if(i!==5&&i!==6){front+='<g id="tracer" visibility="hidden">'+dot(0,0,gold,7)+'</g>';motion=t=>{let m=$('tracer'),rad=coef?Math.sqrt(Math.max(0,(coef>0?hi-k:k-lo)/Math.abs(coef))):0,L=coef?Math.max(l,h-rad):l,R=coef?Math.min(r,h+rad):r,z=L+(R-L)*t;m.setAttribute('visibility','visible');m.setAttribute('transform','translate('+(X(z)-X(0))+' '+(Y(f(z))-Y(0))+')')}}
}
$('eq').innerHTML=eq.replace(/x/g,'𝑥').replace(/y/g,'𝑦');
 $('probe').textContent='Tap the graph or use ← → to read a point on the curve.';
 let pos=i===0?0:(h||0);
 function probeAt(x){
 let svg=$('plot').querySelector('svg');if(!svg||raf)return;
 pos=round(Math.max(flightEnd===null?l:0,Math.min(flightEnd??r,x)));let y=f(pos);
 let msg=pair(+pos.toFixed(2),+y.toFixed(3));
 $('probe').innerHTML='On the curve &nbsp; <strong>'+msg+'</strong>'+(y<lo||y>hi?' · outside the window':'')+' &nbsp;·&nbsp; rounded';
 let marker=svg.querySelector('#marker');
 marker.innerHTML=y<lo||y>hi?'':line(pos,0,pos,y,axis,1.4,'4 4')+line(0,y,pos,y,axis,1.4,'4 4')+dot(pos,y,gold,7)
 }
 function point(e){let box=$('plot').querySelector('svg').getBoundingClientRect();probeAt(Math.round((l+((e.clientX-box.left)*600/box.width-48)*(r-l)/522)*20)/20)}
 $('plot').onpointerdown=point;$('plot').onpointermove=e=>{if(e.buttons===1)point(e)};
 $('plot').onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();probeAt(pos+(e.key==='ArrowRight'?.1:-.1))}};
 $('legend').innerHTML=legend.map(([color,t])=>'<span><i class="dot" style="background:'+color+'"></i>'+t+'</span>').join('');
$('caption').textContent=cap;$('plot').innerHTML='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 '+(H+55)+'" role="img" aria-label="'+chapters[i][2]+'. '+cap+'"><defs><clipPath id="bounds"><rect x="48" y="22" width="522" height="'+H+'"/></clipPath></defs><g clip-path="url(#bounds)">'+g+'</g>'+front+'<g id="marker"></g></svg>';
}

 const deeper=[
 ['Change the release point','If the ball starts at 1.8 m, what slope reaches the same target?','At x = 8, solve 1.8 + 8s − 6.4 = 2.6. The answer is s = 0.9.'],
 ['One point or many?','Could a vertex and one extra point fail to specify a unique vertical parabola?','If the extra point has x = h and y differs from k, there is no solution. If it is the vertex again, every non-zero a works. Otherwise a = (y − k)/(x − h)² must be non-zero.'],
 ['A family of curves','For y = ax² + bx + c, let b vary while a and c stay fixed. What path do the vertices follow?','Eliminating b gives k = c − ah². The vertex path opens in the opposite direction to each member of the family.'],
 ['An integer puzzle','Can a quadratic with integer coefficients have two irrational roots that differ by exactly 2?','No. The sum is rational by the coefficient formula. Combining a rational sum with a rational difference gives two rational roots.'],
 ['Tangents through any point','How many tangents to y = x² pass through (u, v)?','The contact value t satisfies t² − 2ut + v = 0. There are two tangents below the curve, one on it and none above it, according to the sign of u² − v.'],
 ['Shift the construction','If the focus is (2, 4) and the directrix is y = 0, what is the equation?','The vertex is (2, 2) and p = 2. Translation gives (x − 2)² = 8(y − 2).'],
 ['Change the arch','Replace 9 − x² with H − x² for positive H. What fraction of H is the optimal window height?','A′ = 2H − 6u² vanishes at u² = H/3. The height H − H/3 is always two thirds of H.'],
 ['Keep both roots below 5','For which k are the two distinct roots both less than 5?','Set z = 5 − x. Require 10 − 2k > 0, 27 − 9k > 0 and Δ > 0. This gives k < −1 or 2 < k < 3.']
 ];
function feedbackFor(code,answer,v,i,j,reason){
 const mistakes={
 '0-2':['A horizontal shift would change the squared bracket. Here the same amount is added to every height.',null,'The new height is the old height plus 0.5. Doubling would multiply every term by 2.'],
 '0-3':['You divided by 7 once. The whole time expression is squared.','This would be correct only if x and t had the same numerical value. Here x = 7t.',null],
 '1-2':['The negative coefficient makes the vertex a maximum.',null,'The lower edge of the screen is a viewing limit. The curve continues below it.'],
 '1-3':[null,'The factor of four applies to x². How does it affect x?','Reducing the coefficient makes the curve wider. Try comparing the x-values at y = 1.'],
 '2-1':['Expand the bracket. Your constant becomes 14 instead of 5.',null,'Check the sign of the middle term when you expand this expression.'],
 '3-2':['That is the distance from one root to the axis. Account for both sides.',null,'The square root of 2 is smaller than 2. Each root is less than 2 units from the centre.'],
 '4-2':[null,'A positive intercept would give two crossings for a nonzero slope. Check the sign of the constant in the intersection equation.','The slope enters the discriminant as a square. A linear condition cannot work for every m.'],
 '5-2':['Check which side of the origin contains the focus. Its y-coordinate is positive.',null,'That equation fixes the distance to the origin and describes a circle.'],
 '6-1':['The distance u covers only the right half of the base.',null,'Use the x-coordinate of one corner, rather than the full width, to calculate its height.'],
 '6-3':[null,'This is the best slider setting. Substitute it into the derivative to see whether the exact rate of change is zero.','At this endpoint the window has zero height.'],
 '7-1':['Between the two critical values the factors have opposite signs.','Check whether a repeated root is allowed at an endpoint.',null],
 '7-4':['Try k = 4. The smaller root then lies below 1.',null,'Check k = 2 and k = 3 separately. Does each produce two distinct roots strictly above 1?']
 };
 if(mistakes[code]?.[answer])reason=mistakes[code][answer];
 if(i===0&&j===0)reason=v[1]!==1?'Return the release height to 1 m so that only the slope changes.':v[0]<1?'The ball is too low at the target. Increase the slope while keeping the release height fixed.':'The ball passes above the target. Reduce the slope a little.';
 if(i===1&&j===0&&v[1]===2&&v[2]===-1)reason='The vertex is correct. Your curve gives y = '+fmt(v[0]-1)+' at x = 3. Adjust a to reach y = 1.';
 if(i===7&&j===0&&v[0]>2.25)reason='Those roots do work. Can you find a smaller slider value that also works?';
 if(i===0&&j===1&&answer===3.5)reason='You found the height. The question asks for the horizontal position.';
 if(i===6&&j===2)reason='Your area is '+(2*v[0]*(9-v[0]**2)).toFixed(5)+'. Compare it with a position one step '+(v[0]<1.75?'to the right.':'to the left.');
return reason}
function playModel(i,v){return {duration:i===0?1000*(v[0]+Math.sqrt(v[0]*v[0]+.4*v[1]))/1.4:3800,frame(t){if(motion){motion(t);return}let u=v.slice();if(i===5)u[1]=round(Math.round(60*t)/10-3);if(i===6)u[0]=Math.round(60*t)/20;if(u.join()!==this.last){this.last=u.join();draw(t,u)}},finish(){if(!motion)draw()}}}
const extra='<details class="box"><summary>Extension · Generalise the last proof</summary><p>For a real number d, find the conditions on k that make both distinct roots greater than d.</p><details><summary>Check your reasoning</summary>Put x = z + d. Require k &lt; −1 or k &gt; 2, together with k &gt; d and d² − 2kd + k + 2 &gt; 0. These are precisely the discriminant, sum and product tests for two positive roots in z.</details></details>';
return {notes:"The graphs use independent axis scales except for the focus construction. The shot models a point under gravity of 9.8 m/s². The marker continues along the ideal path after passing the target.",chapters,tasks,renderScene,feedbackFor,deeper,playModel,extra}})());
// Interactive deck
if(typeof deck==="function")deck(1,`J Shoot through the red hoop at (2, 3). Gravity bends the path down by x²/2.|2;3|At x = 2 the height is 2m − 1, so m = 2.
G Translate y = x² until its minimum is two units right and one down.|2;-1;q|The vertex is (2, −1). The horizontal shift changes the sign inside the square.
O Complete the square for x² + 6x + 5. Order the equivalent expressions starting with the original.|x² + 6x + 5;x² + 6x + 9 − 9 + 5;(x + 3)² − 9 + 5;(x + 3)² − 4|Half the linear coefficient is 3. Add and subtract its square.
X Construct the monic quadratic with axis x = 1 and roots three units from it.|-2;4|The roots are 1 ± 3.
P Mark the contact point of y = x² and y = 2x − 1.|1,1|The difference is (x − 1)², so the curves meet only at (1, 1).
M Focus (0, 1), directrix y = −1. Match each horizontal distance from the axis to the height on the parabola.|0:0;1:1/4;2:1;4:4|Equal distances give x² = 4y.
A Under y = 9 − x², fit the largest integer-sided centred rectangle with even width. Its base lies on the x-axis.|4;5|Widths 2, 4 and 6 allow heights 8, 5 and 0. The best area is 20.
I Mark the k values giving two distinct positive roots of x² − 2kx + k + 2.|-3,-2,-1,0,1,2,3,4;6,7|A positive sum and product plus a positive discriminant require k above 2.`,["Shoot for the hoop", "Move the vertex", "Complete the square", "Build symmetric roots", "A single contact", "Focus and directrix", "Fit the window", "Two positive roots"]);
