course(33,'The first difference is Δuₙ = uₙ₊₁ − uₙ. A constant second difference reveals a quadratic sequence.',(i,{alt})=>{
let a=[1,2,-1,3,-2,1,-1,2][i],b=i-4,c=2*i+1,f=n=>a*n*n+b*n+c,u=Array.from({length:10},(_,k)=>f(k)),v=u.slice(1).map((x,k)=>x-u[k]),tag=`${u.slice(0,3).join(', ')}`;
return [`Starting at n = 0, the first terms are ${tag}.`,['Index n',0,8],i+1,`For ${tag}, find the index n for which Δuₙ = ${v[i+1]}.`,'The first differences form an arithmetic sequence.',`Start at ${v[0]} and add ${2*a} each step. After ${i+1} steps the difference is ${v[i+1]}.`,x=>termsPlot('First and second differences',[v,v.map(()=>2*a)],x,`uₙ = ${u[x]}   ·   Δuₙ = ${v[x]}   ·   Δ²uₙ = ${2*a}`,['First','Second']),
[`For ${tag}, calculate the second difference.`,2*a,'Subtract the two consecutive changes.',`${v[1]} − (${v[0]}) = ${2*a}.`],
[`Which coefficient of n² generates ${tag}?`,alt(a,2*a,-a),'The second difference of n² is 2.',`Half of ${2*a} is ${a}.`],
[`If second differences stay constant, what follows ${tag}?`,f(3),'Add the next first difference.',`The next change is ${v[2]}, giving ${f(3)}.`]]},
`Constant term|The first term at index zero is 1. Find c in an² + bn + c.|1|Substitute zero. → Only c remains.|How does changing c affect differences?|Every term shifts equally. Differences stay fixed.
Linear term|For 2n² + bn + 3 the first change is −1. Find b.|-3|The first change equals 2 + b. → b = −3.|Can a positive leading coefficient give a negative first change?|Yes. The linear part can dominate at first.
Curvature|If every first difference drops by 2, find the quadratic coefficient.|-1|Halve the second change. → −2/2 = −1.|What does this imply for large n?|Terms eventually decrease without bound.
Stride|For 3n², find the second difference when sampling every second term.|24|Replace n by 2k. → 12k² has second difference 24.|How does general stride h act?|The second difference scales by h².
Reversal|For −2n² + 9, find u₋₁.|7|Square the negative input. → 9 − 2 = 7.|Does reversing index direction change the leading coefficient?|No. Squaring removes the sign.
Third change|Find the third difference of n² + n + 11.|0|Take one more difference. → The second difference is constant.|What if third differences are constant and nonzero?|A cubic sequence is consistent with that pattern.
Underdetermined|How many initial terms are needed to determine a general quadratic uniquely at consecutive indices?|3|Count the coefficients. → Three distinct inputs determine them.|What if the sequence need not be quadratic?|Infinitely many continuations fit any finite list.
Reconstruction|Reconstruct uₙ from u₀, initial change d and constant second change k.|!The change at index j is d + jk.;Add changes from j = 0 through n − 1.;Use the index sum n(n − 1)/2.;Obtain uₙ = u₀ + nd + kn(n − 1)/2.|Telescope the increments. → The leading coefficient is k/2.|Why is the index sum triangular?|Pairing first and last gives a constant sum n − 1.`);
// Interactive deck
if(typeof deck==="function")deck(33,`T Select every minimum in the sequence n² − 4n + 1 shown below.|1,-2,-3,-2,1,6;2;0|The first differences change from negative to positive at 2.
G Fit the first-difference rule for uₙ = 2n² − 3n + 3.|4;-1;l|Subtract uₙ from uₙ₊₁ to obtain 4n − 1.
P Plot (n, uₙ) for n = 0, 1, 2 with uₙ = 3 − n².|0,3;1,2;2,-1|The changes are −1 then −3.
F Starting with stride 2, calculate 6 times its square to find the new second difference.|2;24;²;×6|Doubling stride multiplies curvature by four.
E Choose the smooth shape of uₙ = −n² if the inputs are extended to real numbers.|down;neg;v|The negative square opens downwards.
B Combine consecutive changes 2, 4 and 6 to build the increase in n² + n from 0 to 3.|12;2;4;6;9|Adjacent changes telescope to the overall increase.
X Use the constant second difference 2 and zeros at indices 1 and 4 to build the quadratic.|1;4|The leading coefficient is 1. The rule is (n − 1)(n − 4).
O Reconstruct the term from initial value u₀, initial difference d and second difference k.|Write Δuⱼ = d + jk;Sum from j = 0 to n − 1;Use the triangular index sum;Add u₀ to nd + kn(n − 1)/2|The increments accumulate into a quadratic.`,["Lowest term", "First differences", "Plot the terms", "Change the stride", "Extend the sequence", "Accumulate changes", "Zeros of a sequence", "Rebuild the formula"]);
