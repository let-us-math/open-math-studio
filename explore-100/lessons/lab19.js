workshop(19,'Start at x₀ on the lower edge and follow the staircase. Move vertically to the function, then horizontally to the diagonal.',(i,{graph,alt,abs})=>{
let a=i-4,m=[.5,-.5,1.5,-1,0,-1.5,.25,-.25][i],F=x=>a+m*(x-a),eq=`f(x) = ${a} + (${m})(x${sign(-a)})`;
return [`Multiplier ${m}`,`${eq}. Each output becomes the next input.`,['Starting x₀',a-4,a+4,.25],a,`Set the initial value so ${eq} never moves.`,'Set f(x) equal to x.',`At x = ${a} the displacement term vanishes.`,x=>{let L=[],u=x;for(let n=0;n<9;n++){let y=F(u);L.push([u,n?u:a-6,u,y,2,''],[u,y,y,y,2,'']);u=y}graph(eq,[a-6,a+6,a-6,a+6],[F,t=>t],[[a,a,1]],`x₀ = ${x}   ·   x₁ = ${F(x)}   ·   x₂ = ${F(F(x))}`,['Update','Diagonal','Iterations'],L)},[
[`Starting at ${a+4} with ${eq}, find x₁.`,F(a+4),'Multiply the initial displacement of 4 by the multiplier.',`${a} + (${m}) × 4 = ${F(a+4)}.`],
[`For ${eq}, what happens to a nonzero initial distance from the fixed point?`,alt(abs(m)<1?'Shrinks to zero':abs(m)>1?'Grows without bound':'Remains constant',abs(m)<1?'Remains constant':'Shrinks to zero',abs(m)>1?'Remains constant':'Grows without bound'),'Use the absolute value of the multiplier.',`Every step multiplies the distance by ${abs(m)}.`],
[`For ${eq}, start at ${a-2}. Find x₂.`,F(F(a-2)),'Apply the multiplier twice to the displacement.',`${a} − 2 × (${m})² = ${F(F(a-2))}.`],
[`For ${eq}, find the distance after four steps if the initial distance is 4.`,4*m**4,'Distance uses the absolute multiplier.',`4 × ${abs(m)}⁴ = ${4*m**4}.`]]]},
`How many steps take distance 4 below 1/8?|After five halvings it equals 1/8. The sixth makes it strictly smaller.
Does alternating across a fixed point mean divergence?|No. Here each move reverses direction but halves the distance.
Why can an unstable fixed point look stationary?|Starting exactly at the fixed point leaves no initial displacement to magnify.
What is the mean of two successive iterates?|It is always −1 because the multiplier is −1.
Is this map invertible?|No. Every input reaches zero after one update.
Can a point that leaves the graph window return?|Not here. The distance grows by a factor of 1.5 every step.
Find the sum of all successive distances starting at distance 3.|Including the initial 3 gives the geometric series 3/(1 − 1/4) = 4.
Why does rounding risk suggesting convergence in finitely many steps?|Exact nonzero displacement is multiplied by −1/4 and never becomes zero. Rounded values can display zero.`,["Show why xₙ₊₁ = 3 − (xₙ − 3)/4 converges to 3 without landing there when x₀ differs from 3.", "!Define the signed error eₙ = xₙ − 3.;Subtraction gives eₙ₊₁ = −eₙ/4.;Repeating gives eₙ = (−1/4)ⁿ e₀.;The factor tends to zero but never vanishes, so the error approaches zero without reaching it.", "Follow the signed distance from the fixed point.", "Rounding the display can hide a small nonzero error."]);
// Interactive deck
if(typeof deck==="function")deck(19,`T The bars give distances from equilibrium. Select the first index with distance below 1.|8,4,2,1,0.5,0.25;4;0|Strict inequality excludes 1.
F Starting at 4, apply the map x ↦ −x/2 twice.|4;1;×-0.5;÷-2|Each application reverses sign and halves magnitude.
I Select starting errors for which multiplying by 1.5 leaves absolute error strictly below 3.|-3,-2,-1,0,1,2,3;2,3,4|The starting magnitude must be below 2.
M Match each start to its next point for f(x) = −2 − x.|−4:2;−2:0;−1:−1;1:−3|Every pair has midpoint −1.
G Build the update rule that sends every input to the fixed point 2.|0;2;l|The slope is zero. Every orbit reaches 2 immediately.
C Select multipliers causing alternating nonzero errors that grow in magnitude.|*−1.5;*−2;−1;−0.5;2|Both a negative sign and magnitude above one are required.
Y Shade the fraction of the starting error left after one update with multiplier 1/4.|16;4|One quarter of 16 cells is 4.
O Show why x ↦ 3 − (x − 3)/4 converges to 3.|Subtract 3;Name the displacement e;Update by e ↦ −e/4;Bound the magnitude by repeated quartering|The sign alternates but the distance tends to zero.`,["Approach the target", "Alternating errors", "Inside a tolerance", "An exact cycle", "One-step capture", "Unstable oscillations", "A quarter remains", "A convergence argument"]);
