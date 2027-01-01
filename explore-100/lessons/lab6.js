workshop(6,'Both logarithms must have positive arguments. Use base 2.',(i,{graph,alt,log2})=>{
let a=i-4,d=i%2?3:1,p=a+1,r=a-d-1,t=d+1,L=log2(t),eq=`log₂(x${sign(-a)}) + log₂(x${sign(d-a)}) = ${L}`,F=x=>x>a?log2((x-a)*(x-a+d)):NaN;
return [`Domain above ${a}`,eq,['Input x',a-5,a+3,.25],p,`Move x to the valid solution of ${eq}.`,'Multiply the arguments only on the common domain.',`At ${p} the arguments are 1 and ${t}. Both are positive.`,x=>graph(eq,[a-5,a+3,-4,4],[F,()=>L],[[x,F(x)]],x<=a?'Outside the log domain':`Sum = ${fmt(F(x))}`,['Log sum','Target','Domain edge'],[[a,-4,a,4]]),[
[`What is the lower boundary of the domain for ${eq}?`,a,'Take the stricter lower bound.',`x must exceed both ${a} and ${a-d}.`],
[`Why does x = ${r} fail in ${eq}?`,alt('Both arguments are negative','The product is zero','The base is negative'),'Substitute before combining.',`The arguments are −${d+1} and −1. Their product is allowed but the individual logs are undefined.`],
[`For ${eq}, what product is required if the right side increases by 1?`,2*t,'Raise 2 to the new exponent.',`2^${L+1} = ${2*t}.`],
[`Replace both arguments in ${eq} by their absolute values. How many real solutions are there?`,2,'The product may now be positive or negative. Check its minimum.',`For u = x${sign(-a)}, u(u + ${d}) has minimum −${d*d/4}. It hits ${t} twice and cannot reach −${t}.`]]]},
`Why does a positive product alone fail?|Two negative arguments have a positive product but neither has a real logarithm.
What happens at the lower endpoint?|One argument tends to zero from above and the sum falls without bound.
Does switching to base 1/2 preserve the domain?|Yes. Only the positive arguments matter. The sign of each log changes.
Can the original curve have two valid solutions at one height?|No. Both terms strictly increase throughout the common domain.
Solve log₂(x²) = 2.|Both 2 and −2 work. Replacing the left side with 2 log₂ x would lose −2.
Is log₂ u + log₂ v always log₂(u + v)?|No. Take u = v = 1. The sum is zero but the log of their sum is 1.
When is log₂ u = log₂(1/u) for positive u?|Injectivity gives u² = 1, hence u = 1.
If the sum is zero, must each term be zero?|No. The arguments can be any reciprocal positive pair such as 2 and 1/2.`,["Show that log₂(x − 3) + log₂ x = 2 has exactly one real solution.", "!Require x above 3 so both arguments are positive.;Combine the logs and exponentiate to obtain x(x − 3) = 4.;Factor (x − 4)(x + 1) = 0 to get 4 and −1.;Reject −1 by the domain condition and retain 4.", "Write the domain before combining the terms.", "The product alone would also allow two negative arguments. The logarithms forbid them."]);
// Interactive deck
if(typeof deck==="function")deck(6,`I Mark the common domain samples of log₂(x + 4) + log₂(x + 5).|-6,-5,-4,-3,-2,0;3,4,5|Both arguments must be positive.
C Which pairs can be arguments of two real logarithms with sum 2 in base 2?|*1 and 4;*2 and 2;−1 and −4;0 and 4;*8 and 1/2|Positive arguments must multiply to 4.
E Find the curve of ln x.|log;exp;recip|It crosses at 1 and has no portion at negative inputs.
M Match each input to log₂(x + 1).|−1:undefined;0:0;1:1;3:2|Raise 2 to each proposed result to check.
P Plot (x, log₂ x) for each integer x from 1 to 4 giving an integer height.|1,0;2,1;4,2|3 is not a power of 2.
B Combine logarithms to make log₂ 32. Weights are their base-2 values.|5;-1;2;4;7|Use −1, 2 and 4. Their arguments multiply to 32.
X Before screening the domain, build the quadratic for log₂(x − 2) + log₂(x − 1) = 1.|0;3|Multiplication gives x² − 3x. Only 3 survives the domain check.
O Solve log₂(x − 3) + log₂ x = 2.|Require x above 3;Convert to x(x − 3) = 4;Factor (x − 4)(x + 1);Keep 4 alone|Combining logs must preserve both original restrictions.`,["The common domain", "Positive factors", "The natural log", "A shifted input", "Powers on the grid", "Products become sums", "The extra root", "Reject the false solution"]);
