workshop(18,'Fixed points lie on y = x. An intersection with the inverse can also be part of a two-step cycle.',(i,{graph,alt})=>{
let a=i-4,m=[2,-1,-2,.5,-1,2,-.5,-1][i],b=a*(1-m),F=x=>m*x+b,G=x=>(x-b)/m,eq=`f(x) = ${m}x${sign(b)}`;
return [`Centre ${a}`,eq,['Input x',a-4,a+4,.25],a,`Find the fixed point of ${eq}.`,'Set the output equal to the input.',`(1 − (${m}))x = ${b}, giving x = ${a}.`,x=>graph(eq,[a-4,a+4,a-4,a+4],[F,G,u=>u],[[x,F(x),0],[F(x),x,1]],`x = ${x}   ·   f(x) = ${F(x)}`,['Function','Inverse','Diagonal']),[
[`For ${eq}, find f⁻¹(${a+1}).`,G(a+1),'Subtract the intercept, then divide by the slope.',`(${a+1} − (${b})) / (${m}) = ${G(a+1)}.`],
[`How many points do the graphs of ${eq} and its inverse share?`,alt(m===-1?'Infinitely many':'One',m===-1?'One':'Infinitely many','Two'),'Compare the line slopes m and 1/m.',m===-1?'The map is its own inverse. Both graphs coincide.':'The slopes differ. The unique meeting point is the fixed point.'],
[`Apply ${eq} twice to ${a+2}. What is the result?`,F(F(a+2)),'Each application multiplies displacement from the fixed point by the slope.',`${a} + 2 × (${m})² = ${F(F(a+2))}.`],
[`For ${eq}, how many integers in [${a-4}, ${a+4}] return after two applications but move after one?`,m===-1?8:0,'A nonzero displacement returns only if the slope squared is 1.',m===-1?'All nine except the fixed point return after exactly two steps.':'Only the fixed point returns after two steps and it does not move.']]]},
`Why must an increasing function have no cycle of length two?|If f(x) exceeds x, applying an increasing f gives f(f(x)) above f(x). The reverse argument handles smaller values.
Is every point fixed when f equals its inverse?|No. Reflection about a centre fixes only the centre and swaps every other pair.
Can a decreasing line have more than one fixed point?|No. Its difference from the diagonal is strictly decreasing.
What happens after many applications?|Each step halves the distance to −1. The iterates approach −1.
Describe the midpoint of every exchanged pair.|For this reflection the midpoint is zero, the fixed point.
Does the inverse share the same fixed points?|Yes. Apply the inverse to f(x) = x. The converse follows by applying f.
Why do iterates alternate sides?|The slope is negative. Each displacement reverses sign and halves in size.
Characterise all real affine maps equal to their inverse.|Writing f(x) = mx + b gives m² = 1 and (m + 1)b = 0. Either the map is the identity or m = −1 with any intercept.`,["Classify all affine functions f(x) = mx + b satisfying f(f(x)) = x for every real x.", "!Expand f(f(x)) as m²x + (m + 1)b.;Match coefficients to get m² = 1 and (m + 1)b = 0.;The first condition forces m = 1 or m = −1.;The second permits only the identity for m = 1, and every b for m = −1.", "Compare the coefficient of x and the constant separately.", "The possibilities are the identity and reflections about a fixed point."]);
// Interactive deck
if(typeof deck==="function")deck(18,`P Mark where y = 2x + 3 meets its inverse.|-3,-3|The lines have distinct slopes and share their fixed point.
F Apply f(x) = 6 − x to 2 by negating and translating.|2;4;−x;+6|Another application maps 4 back to 2.
G Draw the inverse of y = (3 − x)/2.|-2;3;l|Solve 2y = 3 − x for x.
V Swap the coordinates of (3, −1). Build the displacement from that point to its reflection.|-4,4;-4,0;0,4;1,-1;1,0|The new point is (−1, 3). Subtract the start.
M Pair points exchanged by f(x) = −x.|−4:4;−2:2;0:0;3:−3|The origin alone stays fixed.
E Which function is its own inverse and strictly increasing?|line;neg;exp|An increasing involution must be the identity.
T Iterates of a map are shown. Mark every return to the initial value after time 0.|1,3,1,3,1,3,1;2,4,6;0|The orbit has period two.
C Which rules are their own inverses on the reals?|*x;*6 − x;*−x;x + 1;2x|Applying a reflection twice gives the identity.`,["A fixed point", "Two reflections", "Recover the inverse", "Across the diagonal", "A two-cycle", "Increasing involutions", "Count the returns", "Self-inverse maps"]);
