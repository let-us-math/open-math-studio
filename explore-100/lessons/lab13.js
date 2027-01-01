workshop(13,'A full parabola fails the horizontal line test. Keep one branch to make its inverse a function.',(i,{graph,alt})=>{
let a=i-4,b=i%3-1,s=i%2?-1:1,F=x=>s*(x-a)>=0?(x-a)**2+b:NaN,G=x=>x>=b?a+s*Math.sqrt(x-b):NaN,eq=`f(x) = (x${sign(-a)})²${sign(b)}`,branch=s>0?'right':'left';
return [`${branch} of ${a}`,`${eq}. Keep the ${branch} branch including the vertex.`,['Output y',b,b+9,.25],b+4,`Move y until its inverse image for ${eq} is ${a+2*s}.`,'Apply f to that input.',`A displacement of 2 squares to 4. Add ${b} to get ${b+4}.`,y=>graph(eq,[-10,10,-10,10],[F,G],[[G(y),y,0],[y,G(y),1]],`y = ${y}   ·   inverse = ${fmt(G(y))}`,['Restricted f','Inverse','Mirror'],[[-10,-10,10,10],[G(y),y,y,G(y),2,'2 4']]),[
[`For ${eq}, find the lower endpoint of the inverse domain.`,b,'Use the range of the retained branch.',`The vertex gives the minimum output ${b}.`],
[`Which sign goes before the square root in the inverse of ${eq}?`,alt(s===1?'Positive':'Negative',s===1?'Negative':'Positive','Both signs'),'Decide the sign of x minus the vertex input.',`The ${branch} branch requires x − (${a}) to be ${s>0?'nonnegative':'nonpositive'}.`],
[`For ${eq}, what is f⁻¹(${b+9})?`,a+3*s,'Take a signed square root of 9.',`Move 3 units to the ${branch} of ${a} to obtain ${a+3*s}.`],
[`Extend ${eq} to both branches as F. Find f⁻¹(F(${a-s})).`,a+s,'The inverse must return to the retained branch.',`F gives ${b+1}. Its selected preimage is ${a+s}, the reflection of the original input.`]]]},
`Why is the reflected curve still a function?|Each admissible height meets the chosen branch once, so each inverse input has one output.
Can f⁻¹(f(x)) differ from x on the restricted domain?|No. Injectivity gives exactly one preimage, x itself.
Does f(f⁻¹(y)) require a sign choice after squaring?|No. Both algebraic signs yield y after squaring, but only one satisfies the specified domain.
What if the vertex is excluded?|The inverse loses its smallest input, so the lower endpoint becomes open.
Is the inverse a reciprocal?|No. The inverse undoes the mapping, while the reciprocal divides 1 by the output.
Does reflecting twice restore the curve?|Yes. Swapping coordinates twice returns every original point.
Why does the inverse become steep at the endpoint?|A change of h in output changes the inverse by √h in magnitude. Their ratio grows without bound as h decreases to zero.
Could another domain work besides a whole branch?|Yes. Choose one member of each symmetric pair and retain the vertex. This still gives exactly one input per output.`,["Derive the inverse of (x − 3)² on the left branch x ≤ 3.", "!Set y = (x − 3)², so y ≥ 0.;Taking square roots gives ∣x − 3∣ = √y.;On the left branch this is 3 − x = √y.;Solve for x to obtain the inverse y ↦ 3 − √y.", "Taking a square root of a square gives an absolute value.", "The positive sign would send most outputs to the discarded branch."]);
// Interactive deck
if(typeof deck==="function")deck(13,`P Reflect (−2, 4) and (−1, 1) across y = x.|4,-2;1,-1|Reflection interchanges input and output.
E Find the inverse of x² restricted to x ≥ 0.|root;square;log|The nonnegative square root undoes this branch.
I For f(x) = (x + 2)² + 1 on its right branch, select all allowed inverse inputs.|-2,-1,0,1,2,3;3,4,5|The inverse domain is the original range, starting at 1.
F Undo y = (x + 1)² on x ≥ −1, starting from y = 16.|16;3;√;-1|Take the positive square root then subtract 1.
M Match each output of x² on x ≤ 0 to its preimage.|0:0;1:−1;4:−2;9:−3|Choose the nonpositive square root.
G Build the inverse line of y = (x − 3)/2.|2;3;l|Swap coordinates and solve to get y = 2x + 3.
C Which functions are one-to-one on the whole real line?|*x³;*2ˣ;*−3x + 7;x²;∣x∣;sin x|A strictly monotone function is injective. The other rules repeat outputs.
O Reverse y = (x − 3)² on x ≤ 3.|Require y ≥ 0;Take the square root to get ∣x − 3∣;Use 3 − x on this branch;Solve x = 3 − √y|The chosen domain fixes the sign.`,["Reflect the branch", "Choose the inverse", "The new domain", "Reverse the operations", "The left branch", "Exchange x and y", "One-to-one rules", "Recover the sign"]);
