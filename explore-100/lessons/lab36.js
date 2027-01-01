course(36,'Approximate (1 + x)ᵖ near zero with T₂ = 1 + px + p(p − 1)x²/2. Work strictly inside −1 and 1.',(i,{graph,alt})=>{
let p=[.5,-.5,1.5,-1.5,2.5,-2.5,3.5,-3.5][i],c=p*(p-1)/2,F=x=>(1+x)**p,G=x=>1+p*x+c*x*x,k=i%2?.5:-.5,eq=`(1 + x)^(${p})`;
return [`Use p = ${p}. The two graphs share the same first three coefficients.`,['Input x',-.875,.875,.125],k,`For ${eq}, make the linear contribution px equal to ${p*k}.`,'Divide by the nonzero exponent.',`x = ${p*k}/(${p}) = ${k}.`,v=>graph(eq,[-1,1,-2,6],[x=>x>-1&&x<1?F(x):NaN,x=>Math.abs(x)<1?G(x):NaN],[[v,F(v),0],[v,G(v),1]],`Exact ≈ ${fmt(+F(v).toFixed(4))}   ·   T₂ = ${fmt(G(v))}`,['Function','Quadratic']),
[`What is the coefficient of x² for ${eq}?`,c,'Use p(p − 1)/2.',`${p} × (${p-1})/2 = ${c}.`],
[`At x = 0, what does T₂ match for ${eq}?`,alt('Value and first two derivatives','Only the value','All derivatives'),'Compare powers up to degree two.','The first missing power is cubic, so the first two derivatives and the value agree.'],
[`For ${eq}, evaluate T₂ at x = 1/2.`,G(.5),'Replace x² by 1/4.',`1 + (${p})/2 + (${c})/4 = ${G(.5)}.`]]},
`Square root|For √(1 + x), find the coefficient of x³.|0.0625|Use p(p−1)(p−2)/6. → The coefficient is 1/16.|Why is the quadratic coefficient negative?|The square root bends downward, so its second derivative is negative.
Reciprocal root|For p = −1/2, find the value of the exact function at x = −3/4.|2|Take the reciprocal square root. → 1/√(1/4) = 2.|Does convergence mean two terms suffice?|No. Accuracy depends on x and the order retained.
Slope|For p = 3/2, find the derivative of T₂ at 0.|1.5|Only the linear term contributes. → T₂′(0) = p.|What about the second derivative?|It equals p(p − 1), here 3/4.
Curvature|Find the second derivative at zero for p = −3/2.|3.75|Double the quadratic coefficient. → (−3/2)(−5/2) = 15/4.|Why is the curve convex?|Its second derivative is positive on the stated interval.
Rescale|For (1 + 2x)^(5/2), what is the radius of convergence?|0.5|Require absolute value of 2x below 1. → The radius is 1/2.|Are endpoints always excluded?|The ratio test does not decide endpoints. Check each separately.
Sign|For p = −5/2, how many of the first four coefficients, including the constant, are negative?|2|Count negative factors. → Odd powers 1 and 3 have negative coefficients.|What if x is negative too?|The two alternating signs cancel term by term.
Termination|How many nonzero terms occur in the full expansion when p is changed to 4?|5|Include the constant. → Powers 0 through 4 give five terms.|Why does p = 7/2 not terminate?|None of the successive factors p − k vanish for integer k.
Error|Why does halving a small nonzero x approximately divide the quadratic truncation error by eight here?|!The omitted series begins at degree three.;For p = −7/2 its cubic coefficient is nonzero.;As x approaches zero the cubic term dominates higher powers.;Replacing x by x/2 multiplies this leading term by 1/8.|Track the first omitted power. → The factor is asymptotic, not exact at finite x.|What if the approximation includes the cubic term?|The next term is quartic, giving an asymptotic factor of 1/16.`);
// Interactive deck
if(typeof deck==="function")deck(36,`E Find the curve of √x, the function shifted left by 1 to model √(1 + x).|root;log;square|The square root begins at zero and is concave down.
F Evaluate (1 + x)^(−1/2) starting at x = −0.75.|-0.75;2;+1;√;1/x|The argument becomes 1/4, with square root 1/2.
G Draw the tangent at zero to (1 + x)². This checks the first two expansion coefficients.|2;1;l|The constant and linear terms are 1 and 2x.
M Match p to p(p − 1)/2.|1/2:−1/8;−1/2:3/8;−3/2:15/8;3:3|The quadratic coefficient comes from the second derivative divided by 2.
I Mark inputs strictly inside the convergence interval for (1 + 2x)^(5/2).|-1,-0.5,-0.25,0,0.25,0.5,1;2,3,4|Require ∣2x∣ below 1. Endpoints need separate tests.
C For p = −5/2, choose all true statements about the expansion at zero.|*Constant term 1;*Negative linear coefficient;*Positive quadratic coefficient;Ends at degree 5;Converges for every x|The signs alternate. No factor in the coefficient product becomes zero.
X Construct (1 + x)⁴ using its repeated zero.|-1;-1;-1;-1|The root −1 occurs four times. The expansion terminates.
Y For a nonzero leading cubic error, shade its approximate fraction left after halving x near zero.|32;4|A cubic term scales by (1/2)³.`,["Shift the radical", "Reciprocal square root", "First approximation", "The quadratic term", "Inside the interval", "Signs of coefficients", "A terminating series", "The leading error"]);
