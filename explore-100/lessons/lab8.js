workshop(8,'Count distinct roots by moving a horizontal line through a turning point.',(i,{graph,alt})=>{
let a=i-4,b=i%3-1,s=i%2?-1:1,F=x=>s*(x-a)**2+b,eq=`${s<0?'−':''}(x${sign(-a)})²${sign(b)}`;
return [`Vertex at ${a}`,`Solve ${eq} = k. A repeated root counts once.`,['Level k',-10,10,.25],b,`Set k so ${eq} = k has one real solution.`,'Look for contact at the vertex.',`The square vanishes at ${a}. The height is ${b}.`,x=>graph(eq,[a-4,a+4,-12,12],[F,()=>x],[[a,b,0],...((x-b)*s>=0?[-1,1].map(z=>[a+z*Math.sqrt((x-b)*s),x]):[])],`k = ${x}   ·   ${x===b?'Tangency':s*(x-b)>0?'Two roots':'No real roots'}`,['Quadratic','Level','Intersection']),[
[`Find the larger solution of ${eq} = ${b+4*s}.`,a+2,'The squared distance is 4.',`The two solutions are ${a-2} and ${a+2}.`],
[`For which k does ${eq} = k have no real solution?`,alt(`k ${s>0?'below':'above'} ${b}`,`k ${s>0?'above':'below'} ${b}`,`k = ${b}`),'Check which way the arms point.',`The vertex is a ${s>0?'minimum':'maximum'} at height ${b}.`],
[`The roots of ${eq} = k are 6 units apart. Find k.`,b+9*s,'Each is 3 units from the axis.',`The squared distance is 9. Substitution gives ${b+9*s}.`],
[`For ${eq} = k, the product of two distinct roots is ${a*a-1}. Find k.`,b+s,'Write the roots as centre plus or minus a distance.',`The product is ${a*a} minus the squared distance. This distance must be 1, giving k = ${b+s}.`]]]},
`How does translating the curve horizontally affect the critical level?|The turning input changes but the height remains −1.
Can a maximum occur at a double root?|Yes. The downward parabola touches its maximum line without crossing.
How does doubling the squared term affect the root separation at fixed height above the vertex?|The separation is multiplied by 1/√2 because the squared distance halves.
How many roots can remain after restricting to the right branch?|At most one. That branch is strictly decreasing.
When do the two roots sum to zero?|For this centred graph every pair of distinct roots is symmetric about zero.
Does a repeated root change the sign of the difference from the level?|No. The difference is a negative square at the critical level.
How does a vertical shift of 5 affect the critical level?|It increases by exactly 5, from −1 to 4.
When are both distinct roots positive?|Their midpoint is 3. Their distance from 3 must lie strictly between 0 and 3, so −9 is below k and k is below 0.`,["Prove the exact range of k giving two distinct positive roots of −(x − 3)² = k.", "!Rewrite as (x − 3)² = −k.;Two distinct roots require k negative and give 3 ± √(−k).;The smaller root is positive exactly when √(−k) is below 3.;Combining conditions puts k strictly between −9 and 0.", "Check the smaller root after requiring two distinct roots.", "At one endpoint a root vanishes. At the other the roots coincide."]);
// Interactive deck
if(typeof deck==="function")deck(8,`G Build a monic parabola with a repeated root at −4.|-4;0;q|The vertex lies at (−4, 0).
I Choose the levels k giving two real roots of −(x + 3)² = k.|-3,-2,-1,0,1,2;0,1,2|Only levels below the maximum cut twice.
P Plot the two intersections of y = (x + 2)² + 1 and y = 2.|-3,2;-1,2|Each input is one unit from −2.
E Find the curve where y = k gives no solution for k positive and two for k negative.|down;square;cube|A downward parabola with vertex at zero fits.
X Build a monic quadratic with roots symmetric about zero and six units apart.|-3;3|The roots are ±3.
M Match k to the number of distinct roots of (x − 1)² = k.|−2:0;0:1;9:2|Negative, zero and positive levels behave differently.
H Split a root separation of 6 at the axis of symmetry.|6;3|The distance from the axis to either root is 3.
C Select all k giving two distinct positive solutions of −(x − 3)² = k.|*−8;*−4;*−1;0;−9;1|The distance from 3 must lie strictly between 0 and 3.`,["A double root", "Below the peak", "Two intersections", "Which direction?", "A six-unit gap", "Count the solutions", "Root separation", "Positive and distinct"]);
