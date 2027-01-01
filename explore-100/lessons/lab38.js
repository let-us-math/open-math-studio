course(38,'Build a proof by induction. Sₙ adds the first n terms of a progression starting at a with common difference d.',(i,{alt})=>{
let a=i+1,d=i%3+1,S=n=>a*n+d*n*(n-1)/2,tag=`a = ${a}, d = ${d}`,u=Array.from({length:11},(_,n)=>S(n)),v=u.map((s,n)=>s+(n?a+(n-1)*d:0));
return [`${tag}. Compare the true sum with a proposed rule that counts the last term twice.`,['Terms n',1,10],i+2,`For ${tag}, make the error in the proposed rule equal to ${a+(i+1)*d}.`,'The extra term is a + (n − 1)d.',`Solve ${a} + (n − 1) × ${d} = ${a+(i+1)*d} to obtain n = ${i+2}.`,x=>termsPlot('Test a proposed formula',[u,v],x,`n = ${x}   ·   sum = ${u[x]}   ·   proposal = ${v[x]}`,['Actual','Overcount']),
[`For ${tag}, what should the base case S₁ equal?`,a,'Add only the first term.',`S₁ is ${a}.`],
[`For ${tag}, which term must be added to Sₖ for Sₖ₊₁?`,alt(`${a} + ${d}k`,`${a} + ${d}(k − 1)`,`${a} + ${d}(k + 1)`),'The first term has index 1.',`The term in position k + 1 is ${a} + k × ${d}.`],
[`For ${tag}, evaluate S₅ − S₃.`,S(5)-S(3),'Add the fourth and fifth terms.',`${a+3*d} + ${a+4*d} = ${S(5)-S(3)}.`]]},
`Base|For 1 + 2 + … + n, what value does n(n + 1)/2 predict at n = 1?|1|Insert n = 1. → 1 × 2/2 = 1.|Why is checking the base necessary?|A valid implication alone does not establish any starting truth.
Increment|For the even numbers starting at 2, what term comes after 2k when k = 6?|14|Use 2(k + 1). → Twice 7 is 14.|Why not add 2 alone to the sum?|The difference between terms is 2. The new contribution is the full next term.
Counterexample|For multiples of 3, give the smallest positive n where Sₙ = 3n fails.|2|Compare n = 1 and n = 2. → At n = 2 the sum is 9 rather than 6.|Does one counterexample suffice?|Yes. A universal claim fails at any exception.
Step size|Starting at n = 1 and proving P(k) implies P(k + 2), how many integers from 1 through 10 are covered?|5|Follow the odd chain. → It reaches 1, 3, 5, 7 and 9.|How do you reach the evens?|Add the base case P(2).
Odd sums|What must be added to 8² to obtain 9²?|17|Use the difference of squares. → 9² − 8² = 17.|What general identity follows?|The sum of the first n odd positive integers equals n².
Factor|If 3ⁿ − 1 is even, what constant completes 3ⁿ⁺¹ − 1 = 3(3ⁿ − 1) + c?|2|Expand the right side. → −3 + c = −1.|Why is the result even?|A multiple of an even number plus 2 remains even.
False start|For n ≥ 1, find the smallest n with 2ⁿ greater than n² after the equality at n = 4.|5|Test the next integer. → 32 exceeds 25.|What supports induction from there?|For k ≥ 5, twice k² exceeds (k + 1)².
Proof|Prove Sₙ = 8n + n(n − 1) for the progression 8, 10, 12, …|!For n = 1 both sides are 8.;Assume Sₖ = 8k + k(k − 1) for arbitrary k ≥ 1.;Add 8 + 2k to obtain 8(k + 1) + k(k + 1).;This is the formula at k + 1, so induction proves the result.|Separate the base, hypothesis and implication. → The argument covers every positive integer.|How can pairing verify it?|The first and last average to 8 + n − 1. Multiply by n.`);
// Interactive deck
if(typeof deck==="function")deck(38,`A Build the square whose area is the sum of the first five positive odd numbers.|5;5|Adding the fifth odd number completes a 5 by 5 square.
B Add the last two even terms to move from the sum through 10 to the sum through 14.|26;12;14;8;20|The next terms are 12 and 14.
T Bars show Sₙ for multiples of 3. Select every counterexample to Sₙ = 3n.|3,9,18,30,45;1,2,3,4;1|Only the first term matches 3n.
I Start with P(1) and use only the step P(k) implies P(k + 2). Mark all covered inputs.|1,2,3,4,5,6,7,8;0,2,4,6|The even chain needs its own base case.
H Split the 17 new tiles needed to extend an 8 by 8 square to 9 by 9. Put the full nine-tile row on the left.|17;9|The remaining column has 8 tiles. Do not count the corner twice.
F From 3ᵏ − 1 = 8, construct 3^(k + 1) − 1.|8;26;×3;+2|Tripling the old expression leaves two to add.
C Which ingredients prove P(n) for all positive integers by ordinary induction?|*Check P(1);*Prove P(k) implies P(k + 1) for arbitrary k ≥ 1;Verify ten examples only;Assume the conclusion without implication|A true start and a general step cover the entire chain.
O Prove Sₙ = 8n + n(n − 1) for 8, 10, 12, …|Check S₁ = 8;Assume the formula at k;Add 8 + 2k;Obtain 8(k + 1) + k(k + 1)|This proves the next case from the current one.`,["A square grows", "Extend the sum", "Find the failure", "Two chains", "A new border", "Divisibility", "A valid proof", "Close the induction"]);
