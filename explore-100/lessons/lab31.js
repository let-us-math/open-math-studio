course(31,'Start at n = 0. Compare a term with the running total through that index.',(i,{alt})=>{
let r=[.5,-.5,.75,-.75,1,-1,2,-2][i],a=2,vals=Array.from({length:9},(_,j)=>a*r**j),s=vals.map((_,j)=>vals.slice(0,j+1).reduce((x,y)=>x+y)),tag=`ratio ${r}`,k=i+1;
return [`aₙ = 2(${r})ⁿ. Sₙ includes a₀.`,['Index n',0,8],k,`For ${tag}, show a total containing ${k+1} terms.`,'Include the term at index zero.',`The last index is ${k}.`,v=>termsPlot('Term and partial sum',[vals,s],v,`n = ${v}   ·   term ≈ ${fmt(vals[v])}   ·   sum ≈ ${fmt(s[v])}`,['Term','Sum']),
[`With ${tag}, find the exact term at index 3.`,vals[3],'Multiply the initial 2 by the ratio three times.',`2 × (${r})³ = ${vals[3]}.`],
[`For ${tag}, what happens to the partial sums?`,alt(Math.abs(r)<1?'Converge':r===-1?'Cycle between two values':'Unbounded',Math.abs(r)<1?'Unbounded':'Converge',r===-1?'Unbounded':'Cycle between two values'),'Check the magnitude of the ratio.',Math.abs(r)<1?`The limit is 2/(1 − (${r})) ≈ ${fmt(2/(1-r))}.`:r===-1?'The totals alternate between 2 and 0.':'The totals grow without bound in magnitude.'],
[`For ${tag}, find S₄ − S₂.`,vals[3]+vals[4],'Remove the first three terms.',`Only a₃ + a₄ remains, giving ${vals[3]+vals[4]}.`]]},
`Halving|For ratio 1/2, find the infinite total.|4|Subtract half the sum. → S/2 = 2, so S = 4.|What remains after n = 3?|The tail is 1/4.
Overshoot|For ratio −1/2, how many of S₀ through S₃ exceed the limit?|2|Compare to 4/3. → S₀ and S₂ are above it.|Why alternate?|The remainder changes sign at each step.
Slow decay|For ratio 3/4, how many times the first term is the full sum?|4|Use the reciprocal of 1 − r. → 1/(1/4) = 4.|Does a smaller positive ratio speed convergence?|Yes. The relative tail is r to the number of terms.
Alternation|For ratio −3/4, what is the absolute change from S₀ to S₁?|1.5|Take the magnitude of a₁. → It is 2 × 3/4.|Can a positive first term yield a negative total here?|No. Every pair has positive sum.
No decay|Find S₉₉ for constant terms of 2.|200|Include a₀. → 100 × 2 = 200.|Can a convergent series have terms tending to 2?|No. Successive partial sums would stay two apart.
Two limits|For ratio −1, find S₁₀₀₁.|0|Group adjacent terms. → All 501 pairs cancel.|Is boundedness enough?|No. The even totals remain 2.
Growth|For ratio 2, find S₅.|126|Subtract two shifted copies. → 2(64 − 1) = 126.|What does the last term contribute?|64, slightly more than half the total.
Necessary test|Prove that convergence of partial sums forces terms to approach zero.|!Assume Sₙ approaches a finite L.;The shifted sequence Sₙ₋₁ also approaches L.;Write aₙ as Sₙ − Sₙ₋₁.;Its limit is L − L = 0.|Subtract neighbouring partial sums. → Their difference must vanish.|Is the converse true?|No. The harmonic series diverges even though 1/n tends to zero. Grouping by powers of two gives blocks of at least 1/2.`);
// Interactive deck
if(typeof deck==="function")deck(31,`Y Shade the fraction of the infinite geometric total captured by its first three terms when r = 1/2.|16;14|The omitted fraction is (1/2)³.
T Partial sums for ratio −1/2 are shown. Mark those above the limit 4/3.|2,1,1.5,1.25,1.375;0,2,4;0|The signed remainder alternates.
F Start with the remaining fraction 1 − r = 0.25. Recover the infinite sum with first term 2.|0.25;8;1/x;×2|The sum is 2 divided by 0.25.
M Match a geometric ratio to its behaviour for first term 1.|0.75:finite increasing totals;−0.75:alternating convergence;1:constant positive increments;−1:two alternating totals|Absolute ratio below one guarantees convergence.
G Draw the line through partial sums of constant terms 2, starting at index 0 with S₀ = 2.|2;2;l|Sₙ = 2n + 2.
B An alternating total starts at 1. Build the net change needed to return it to zero.|-1;-2;1;4;6|The remaining net change is −1.
I Which ratios give a convergent infinite geometric series with nonzero first term?|-2,-1,-0.5,0,0.5,1,2;2,3,4|The criterion is ∣r∣ below 1.
O Show why convergent partial sums imply terms approach zero.|Assume Sₙ tends to L;Shift to Sₙ₋₁ tending to L;Write aₙ as the difference;Take the limit L − L|The converse fails for the harmonic series.`,["A shrinking tail", "Alternating totals", "The limiting factor", "Classify behaviour", "Steady increments", "A cancelling pair", "Which series settle?", "A necessary condition"]);
