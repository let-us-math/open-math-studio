course(30,'Travel from A to B via a point P on the floor. Reflect B in the floor to turn a broken path into a straight one.',(i,{alt})=>{
let a=i%4+1,b=i<4?5-a:6-a,d=a+b,tag=`A(0, ${a}), B(${d}, ${b})`;
return [tag,['Floor position',0,d,.25],a,`For ${tag}, choose the shortest route via P = (x, 0).`,'Draw a straight line to the reflected B.',`The unfolded line has slope −1, so it reaches the floor at x = ${a}.`,v=>{
let {seg,pt,P,T,R,A,end}=polarPlot(24,210,177),U=[0,a],V=[d,b],W=[d,-b],X=[v,0];
seg([-3,0],[11,0],A);seg(U,W,T,2,'5 4');seg(X,W,R,2,'3 4');seg(U,X);seg(X,V);pt(U,'A');pt(V,'B');pt(W,'B′',R,18,4);pt(X,'P',T,0,20);end('AP + PB = AP + PB′',`Length ≈ ${(Math.hypot(v,a)+Math.hypot(d-v,b)).toFixed(3)}`,['Route','Straight bound','Reflection'])},
[`For ${tag}, find the square of the minimum path length.`,2*d*d,'Use the two legs of the unfolded triangle.',`Both legs have length ${d}, so the squared length is ${2*d*d}.`],
[`For ${tag}, which equality holds for every floor point P?`,alt('PB = PB′','AP = PB','AB = AB′'),'Use the mirror line.','Every point on the reflecting line is equidistant from B and B′.'],
[`For ${tag}, double the horizontal separation while keeping heights fixed. Find the new optimal x.`,2*a,'The intercept divides the width in the ratio of heights.',`${2*d} × ${a}/${d} = ${2*a}.`]]},
`Mirror|B is 4 above the floor. Find the vertical separation from its reflection.|8|Double the height. → 2 × 4 = 8.|Why reflect only one endpoint?|Reflecting both preserves the bend.
Angles|At the optimum for A(0, 2) and B(5, 3), find the angle with the floor in degrees.|45|The slope has magnitude 1. → The legs are equal, giving 45°.|Which angle equals it?|The outgoing angle with the floor.
Constraint|If the free optimum is x = 3 but P must lie in [0, 2], find the optimal x.|2|Length decreases up to 3. → The nearest allowed endpoint is 2.|Why is there a unique optimum?|Each leg length is strictly convex for positive height.
Symmetry|With equal heights and separation 14, find the optimal distance along the floor from the first vertical projection.|7|Use symmetry. → The midpoint is optimal.|Does the common height matter?|It changes the length but not the midpoint.
Scaling|Triple all distances. What is the multiplier for squared minimum length?|9|Lengths triple. → Their squares multiply by 9.|Do the angles change?|Uniform scaling preserves angles.
Ratio|For heights 2 and 4 and separation 15, find optimal x from A’s projection.|5|Use similar triangles. → 15 × 2/6 = 5.|What happens if the heights swap?|The position reflects to x = 10.
Reverse|If the optimum is halfway across and A has height 3, find B’s height.|3|Use the ratio of heights. → Equal widths force equal heights.|What if separation is zero?|Both projections coincide. Equal heights are no longer necessary.
Optimality|Prove the reflected path is shortest.|!Reflect B across the floor to B′.;For every floor point P, replace PB by PB′.;Use AP + PB′ ≥ AB′ by the triangle inequality.;Equality occurs where the segment AB′ crosses the floor.|Check equality as well as the bound. → The opposite sides guarantee a crossing.|Would a finite mirror always work?|Only if it contains the crossing. Otherwise a boundary point minimises the path.`);
// Interactive deck
if(typeof deck==="function")deck(30,`P Reflect A(−2, 3) and B(3, 2) across the horizontal floor.|-2,-3;3,-2|Reverse the vertical coordinate only.
R An incoming ray travels 45° below the positive horizontal. Turn it to the outgoing reflected direction.|45;315;15|Reflection in a horizontal mirror negates the signed direction angle.
I Choose all permitted floor positions if the mirror spans [0, 2] and the free optimum is 3.|-1,0,1,2,3,4;1,2,3|The constrained optimum is the right endpoint.
H Two objects at equal height have projections 14 apart. Divide the width at the optimal bounce.|14;7|Equal heights produce equal horizontal distances.
A A path is enlarged by factor 3. Build the square representing the multiplier on its squared length.|3;3|Its squared length grows by 9.
G Fit the unfolded path from (0, 2) to the image (3, −4).|-2;2;l|The slope is −6/3. It crosses the floor at x = 1.
V Walk the two displacements from the origin corresponding to a path 2 right and 2 down, then 2 right and 2 up.|4,0;2,-2;2,2;-1,0|The vertical components cancel.
O Prove a bounce is shortest by unfolding it.|Reflect B into B′;Replace PB with PB′;Use AP + PB′ ≥ AB′;Choose P on the straight segment AB′|Equality occurs where the segment meets the floor.`,["Mirror the endpoints", "Bounce angle", "A short mirror", "Equal heights", "Scale the path", "Unfold the line", "Two displacements", "Prove optimality"]);
