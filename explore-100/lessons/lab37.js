course(37,'Look for cancellation before adding fractions. Let Sₙ be the sum of a/[k(k + 1)] for k from 1 through n.',(i,{alt})=>{
let a=i+1,u=Array.from({length:13},(_,n)=>a*n/(n+1)),v=u.map((s,n)=>n?s-u[n-1]:0);
return [`Set a = ${a}. Start with S₀ = 0.`,['Terms n',0,12],a,`For a = ${a}, leave exactly ${a}/${a+1} between Sₙ and its limiting value.`,'The uncancelled tail is a/(n + 1).',`${a}/(n + 1) = ${a}/${a+1}, so n = ${a}.`,x=>termsPlot(`Sₙ = ${a}(1 − 1/(n + 1))`,[u,v],x,`Sₙ ≈ ${fmt(u[x])}   ·   remaining ≈ ${fmt(a-u[x])}`,['Sum','Increment'],a),
[`For a = ${a}, calculate S₃.`,3*a/4,'Cancel matching reciprocals.',`${a}(1 − 1/4) = ${3*a/4}.`],
[`Which expression equals ${a}/[k(k + 1)]?`,alt(`${a}/k − ${a}/(k + 1)`,`${a}/k + ${a}/(k + 1)`,`${a}/(k + 1) − ${a}/k`),'Combine over a common denominator.',`The numerator must be ${a}(k + 1) − ${a}k = ${a}.`],
[`For a = ${a}, find the least n leaving a tail strictly below 1/4.`,4*a,'Solve a/(n + 1) below 1/4 using integer n.',`n + 1 must exceed ${4*a}. The first possible n is ${4*a}.`]]},
`First pair|For a = 1, evaluate S₇.|0.875|Only two terms survive. → 1 − 1/8 = 7/8.|Why is the limiting sum exactly 1?|The subtracted tail tends to zero.
Offset|For a = 2, sum from k = 2 through 7.|0.75|Cancel the interior terms. → 2(1/2 − 1/8) = 3/4.|How does changing the starting index affect the infinite sum?|Starting at m leaves a/m.
Remainder|For a = 3, how many terms give exactly 90% of the limit?|9|Set the remaining fraction to 1/10. → n + 1 = 10.|Does this depend on a?|No. The relative tail is 1/(n + 1).
Long gap|Find the infinite sum of 4/[k(k + 2)] starting at 1.|3|Use twice the difference of terms two apart. → 2(1 + 1/2) = 3.|Why do two initial terms survive?|Cancellation begins only after a shift of two.
Tail ratio|For a = 5, find the tail after 19 terms divided by the tail after 9.|0.5|Divide the remainders. → (5/20)/(5/10) = 1/2.|Can doubling the number of terms halve the tail exactly?|No. Double n + 1 instead.
Reverse|For a = 6, Sₙ = 5. Find n.|5|The missing amount is 1. → 6/(n + 1) = 1 gives n = 5.|Is the solution unique?|Yes. All increments are positive.
Squares|Sum 7(1/k² − 1/(k + 1)²) from k = 1 through 3.|6.5625|Cancel the middle squares. → 7(1 − 1/16) = 105/16.|How fast does this tail decay?|As the inverse square of n + 1.
Limit|Justify the infinite sum for a = 8 without subtracting divergent series.|!Start with a finite sum through n.;Rewrite each term as 8/k − 8/(k + 1).;Cancel within the finite expression to obtain 8 − 8/(n + 1).;Take the limit to obtain 8.|Cancel before taking any limit. → The two separate harmonic series would diverge.|Can two divergent sequences have a convergent difference?|Yes. The sequences n + 8 and n differ by 8.`);
// Interactive deck
if(typeof deck==="function")deck(37,`H Split the first unit of total mass between the sum through k = 3 and its tail for 1/[k(k + 1)]. Use eighths, sum on the left.|8;6|The sum is 3/4 and the tail is 1/4.
M Match each difference to its simplified value.|1 − 1/2:1/2;1/2 − 1/3:1/6;1/3 − 1/4:1/12|Consecutive reciprocals differ by 1/[k(k + 1)].
Y Shade the fraction of the limiting sum reached after nine terms of 3/[k(k + 1)].|20;18|The remaining fraction is one tenth.
B The first two uncancelled terms of 4/[k(k + 2)] sum to 3. Select them.|3;2;1;4;6|Splitting gives 2/k − 2/(k + 2), leaving 2 and 1.
T Bars show tails of the unit series. Select the first one strictly below 0.25.|0.5,0.333,0.25,0.2,0.167;3;1|The tail after four terms is 1/5.
F For a = 6 and Sₙ = 5, start at the ratio 6/(6 − 5) and recover n, then compute n².|6;25;-1;²|The ratio equals n + 1. Thus n = 5.
I Mark positive integer indices n for which 1/(n + 1)² is below 1/9.|1,2,3,4,5,6;2,3,4,5|At n = 2 there is equality, not a strict inequality.
O Find the infinite total of 8/[k(k + 1)] safely.|Fix a finite upper limit n;Rewrite as 8/k − 8/(k + 1);Cancel to get 8 − 8/(n + 1);Take the limit 8|Cancellation happens before the limit.`,["Sum and tail", "Pair the fractions", "A relative remainder", "A two-term gap", "Below a threshold", "Recover the index", "Squared tails", "Cancel before taking limits"]);
