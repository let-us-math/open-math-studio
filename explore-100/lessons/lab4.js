workshop(4,'Read absolute value as distance on a line.',(i,{graph,alt,abs})=>{
let a=i-4,r=[2,3,1,4,3,2,4,1][i],l=a-r,h=a+r,eq=`∣x${sign(-a)}∣`,F=x=>abs(x-a);
return [`Centre ${a}`,`The centre is ${a}. The allowed radius is ${r}.`,['Position x',-8,8,.5],h,`Set x to the right endpoint of ${eq} ≤ ${r}.`,'Move one radius right.',`${a} + ${r} = ${h}.`,x=>graph(eq,[-8,8,-2,10],[F,()=>r],[[x,F(x)],[l,r,1],[h,r,1]],`Distance = ${F(x)}   ·   ${F(x)<=r?'Inside or on boundary':'Outside'}`,['Distance','Radius','Position'],[[x,0,x,F(x)]],[[l,h,0,1]]),[
[`Find the other endpoint of ${eq} ≤ ${r}.`,l,'Move left from the centre.',`${a} − ${r} = ${l}.`],
[`Which interval gives ${eq} strictly less than ${r}?`,alt(`(${l}, ${h})`,`[${l}, ${h}]`,`(${l}, ∞)`),'Both equalities must be excluded.',`The distance is smaller only between ${l} and ${h}.`],
[`How many integers in [−8, 8] satisfy ${eq} ≥ ${r}?`,18-2*r,'Remove only the integers strictly inside.',`17 − ${2*r-1} = ${18-2*r}.`],
[`What is the minimum sum of distances to ${l} and ${h}?`,2*r,'Consider points between the endpoints.',`The triangle inequality gives at least ${h} − (${l}) = ${2*r}. Every point between them attains it.`]]]},
`What point minimises the larger of the two endpoint distances?|The midpoint −4. Both distances are 2 and no smaller radius spans both endpoints.
When is the distance sum exactly 6?|Throughout [−6, 0]. Moving outside adds twice the distance to the nearer endpoint.
How many solutions does a distance of −1 give?|None. An absolute value cannot be negative.
How does doubling the expression inside the bars change the interval?|It halves the radius to 2, giving [−3, 1].
Solve ∣x∣ = ∣x − 6∣.|The point must be halfway between 0 and 6, so x = 3.
Can two equal-radius intervals meet at one point?|Yes. Their centres must be two radii apart, here 4 units.
What is the largest possible absolute difference of the endpoint distances?|It is 8 by the reverse triangle inequality, attained on either exterior ray.
Which points have a distance sum of 6 from 2 and 4?|The base distance is 2. Add two units outside either end to get x = 0 or 6.`,["Prove that the sum of distances to 2 and 4 is at most 4 precisely on [1, 5].", "!Call the distance from x to the interval [2, 4] d.;The journey from 2 to x to 4 has length 2 + 2d.;Thus the bound 4 is equivalent to d ≤ 1.;Extend [2, 4] by one unit at each end to obtain [1, 5].", "Measure the detour outside the interval.", "Every extra unit outside the segment is travelled twice."]);
// Interactive deck
if(typeof deck==="function")deck(4,`I Mark the integers in ∣x + 4∣ ≤ 2.|-7,-6,-5,-4,-3,-2,-1;1,2,3,4,5|Move two units either side of −4.
H Split the six-unit interval [−6, 0] at its centre.|6;3|The point −3 is three units from either end.
P Mark the vertex and both zeros of y = ∣x + 2∣ − 1.|-2,-1;-3,0;-1,0|The distance is zero at the vertex and one at each root.
E Find the graph of distance from the origin as a function of signed position.|abs;square;v|Distance is nonnegative with constant slope magnitude one on each side.
T The bars show distances from 0. Mark those outside the closed radius-3 interval.|2,5,3,4,0,1;1,3;1|The boundary belongs to the interval, so select only distances above 3.
M Match the radius about 1 to its left endpoint.|1:0;2:−1;3:−2;5:−4|Subtract the radius from the centre.
C Select distances d from 2 that allow both x = 2 ± d to lie in [−2, 6].|*0;*1;*4;5;6|The endpoints are four units from 2.
B Move from x = 2 to the point three units right of 4. Combine signed displacements.|5;2;3;-4;6|You finish at 7. The net displacement is 5.`,["A closed interval", "Find the midpoint", "A shifted V", "Distance from zero", "Beyond the boundary", "The left edge", "A symmetric pair", "A signed journey"]);
