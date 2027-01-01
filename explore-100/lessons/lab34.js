course(34,'Iterate xₙ₊₁ = a + b/xₙ from a positive start. A fixed point is only a candidate limit until convergence is justified.',(i,{alt})=>{
let L=i+2,b=L,a=L-1,x=[1];for(let j=0;j<10;j++)x.push(a+b/x[j]);let goal=x.findIndex(z=>Math.abs(z-L)<.01),tag=`${a} + ${b}/x`;
return [`The update is ${tag}, with x₀ = 1.`,['Depth n',0,10],goal,`For ${tag}, find the first index where the distance from ${L} is strictly below 0.01.`,'Check both sides of the target as the values alternate.',`At index ${goal-1} the distance is ${fmt(Math.abs(x[goal-1]-L))}. At index ${goal} it falls to ${fmt(Math.abs(x[goal]-L))}.`,v=>termsPlot(tag,[x],v,`Depth ${v}   ·   x ≈ ${fmt(x[v])}`,['Iterates'],L),
[`For ${tag}, find the first iterate from 1.`,a+b,'Substitute x = 1.',`${a} + ${b} = ${a+b}.`],
[`Which equation must a positive limit of ${tag} satisfy?`,alt(`x² − ${a}x − ${b} = 0`,`x² + ${a}x − ${b} = 0`,`x² − ${a}x + ${b} = 0`),'Set the next value equal to the current one.',`Multiply by x to get x² = ${a}x + ${b}.`],
[`Find the positive fixed point of ${tag}.`,L,'One root is −1.',`The quadratic factors as (x + 1)(x − ${L}), so positivity gives ${L}.`]]},
`Alternating sides|For the update 1 + 2/x, how many of the first three iterates from 1 exceed 2?|2|Compare each iterate with 2. → 3, 5/3 and 11/5 alternate sides.|Why switch sides?|The update is decreasing and fixes 2.
Forbidden value|Which input must be excluded from 2 + 3/x?|0|Check the denominator. → Division by zero is undefined.|Can a positive start reach it?|No. Each positive input gives a positive output.
Other root|Find the negative fixed point of 3 + 4/x.|-1|Test the factor x + 1. → 3 − 4 = −1.|Can it be the limit from positive terms?|No. A limit of positive terms cannot be negative.
Sensitivity|For 4 + 5/x, what is the absolute derivative at x = 5?|0.2|Differentiate the reciprocal. → 5/25 = 1/5.|What does a derivative magnitude below one suggest?|Small errors shrink locally.
Error|For 5 + 6/x, find the absolute error relative to 6 after one update from 3.|1|Find the output first. → 7 differs from 6 by 1.|Why is the error ratio variable?|The exact new signed error is minus the old error divided by x.
Stationary|Start at 7 for the update 6 + 7/x. What is x₁₀₀?|7|Check a single update. → The fixed value stays 7.|Is a constant sequence convergent?|Yes. Every term equals its limit.
Counterexample|For x ↦ 4/x starting at 1, how many distinct values occur?|2|Apply the map twice. → The values alternate between 1 and 4.|Why is solving the fixed point equation insufficient?|The positive fixed point 2 exists but the orbit never approaches it.
Convergence|Prove convergence to 9 for xₙ₊₁ = 8 + 9/xₙ from a positive start.|!After one update every term exceeds 8.;Subtract 9 to get xₙ₊₁ − 9 = −(xₙ − 9)/xₙ.;From n = 1 the absolute error contracts by a factor at most 1/8.;A geometric bound forces the error to zero.|Use positivity before bounding the denominator. → The exact error equation proves convergence.|Can the sequence approach 9 from only one side?|Except at the fixed point, the error changes sign at each step.`);
// Interactive deck
if(typeof deck==="function")deck(34,`F Apply x ↦ 1 + 2/x to the initial value 1.|1;3;1/x;×2;+1|Invert, double and add 1.
I Which starting values permit at least one update of 2 + 3/x?|-3,-2,-1,0,1,2,3;0,1,2,4,5,6|Only zero makes the first update undefined.
X Build the fixed-point polynomial for x ↦ 3 + 4/x.|-1;4|x² − 3x − 4 factors as (x + 1)(x − 4).
Y At the fixed point 5 for 4 + 5/x, shade the magnitude of the local slope.|25;5|The magnitude is 5/25 = 1/5.
T These are iterates of 5 + 6/x from 3, rounded to two decimals. Select those strictly above 6.|3,7,5.86,6.02;1,3;0|The map is decreasing and crosses the fixed point with every update.
M For x ↦ 6 + 7/x, match each starting value to its next iterate.|1:13;7:7;−1:−1;−7:5|Two listed values are fixed.
C Which statements hold for x ↦ 4/x from 1?|*The orbit repeats;*The positive fixed point is 2;*The orbit visits 4;The orbit converges to 2;Every term exceeds 1|The iterates alternate between 1 and 4.
O Prove convergence for x ↦ 8 + 9/x from any positive start.|Show every updated term exceeds 8;Subtract the fixed value 9;Divide the old error magnitude by x;Use a geometric bound with ratio 1/8|After the first step every denominator exceeds 8.`,["One substitution", "The forbidden start", "Candidate limits", "Local sensitivity", "Around the limit", "Fixed inputs", "A two-cycle", "Control the error"]);
