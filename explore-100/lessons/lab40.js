course(40,'Update a population fraction by xₙ₊₁ = r xₙ(1 − xₙ). A stationary population is different from a repeating cycle.',(i,{alt})=>{
let r=[.5,1,1.5,2,2.5,3,3.2,4][i],tag=`r = ${r}`,F=x=>r*x*(1-x),target=i%2?.25:.5;
return [`Use ${tag}. Follow twenty updates from your chosen start.`,['Initial fraction',0,1,.0625],target,`For ${tag}, set the smallest starting fraction that gives x₁ = ${fmt(F(target))}.`,'The graph of the update is symmetric about 1/2.',`The smaller root is ${target}. The two roots coincide at the peak when x₁ = r/4.`,x=>{let u=[x];for(let j=0;j<20;j++)u.push(F(u[j]));termsPlot('Population fraction by generation',[u],1,`x₀ = ${x}   ·   x₁ = ${fmt(u[1])}   ·   x₂ = ${fmt(u[2])}`,['Population'])},
[`For ${tag}, what is the largest possible first output on [0, 1]?`,r/4,'Complete the square in the population fraction.',`The peak occurs at 1/2, giving ${r}/4 = ${r/4}.`],
[`For ${tag}, how many distinct fixed points are in [0, 1]?`,alt(r>1?'Two':'One',r>1?'One':'Two','None'),'Factor x = rx(1 − x).',r>1?'Zero and 1 − 1/r are distinct and in range.':'Only zero works. The other algebraic candidate is nonpositive.'],
[`With ${tag}, what is x₁ from x₀ = 3/4?`,round(F(.75)),'Both 1/4 and 3/4 give the same output.',`Multiply ${r} by 3/16 to get ${fmt(F(.75))}.`]]},
`Decay|For r = 1/2 and x₀ = 1/2, find x₂.|0.0546875|First x₁ = 1/8. → Then (1/2)(1/8)(7/8) = 7/128.|Why does every orbit approach zero?|Every next fraction is at most half the preceding one.
Threshold|For r = 1, find x₀ − x₁ at x₀ = 1/4.|0.0625|Subtract x(1 − x) from x. → The difference is x² = 1/16.|Can positive terms converge to zero slowly?|Yes. Their successive ratio approaches 1.
Equilibrium|For r = 1.5, find three times the nonzero equilibrium.|1|Use 1 − 1/r. → It is 1/3, giving 1 after scaling.|What is the derivative there?|It equals 2 − r = 1/2.
Attraction|For r = 2 and x₀ = 1/2, find x₂₀.|0.5|Check one update. → This fraction stays fixed.|How does a small error e change?|The next signed error is −2e².
Alternation|For r = 2.5 find the nonzero fixed point.|0.6|Solve r(1 − x) = 1. → 1 − 1/2.5 = 0.6.|Why might an orbit oscillate while converging?|The local derivative is −0.5, so small errors alternate and shrink.
Boundary|Find the multiplier 2 − r at r = 3.|-1|Substitute the parameter. → 2 − 3 = −1.|Does magnitude 1 settle stability?|No. Higher-order terms matter.
Cycle|At r = 3.2 and x₀ = 0.5, find x₂.|0.512|First get 0.8. → 3.2 × 0.8 × 0.2 = 0.512.|Does a nearly repeated display prove an exact cycle?|No. Rounding hides changes. Test f(f(x)) = x and exclude fixed points.
Safe interval|Prove the unit interval stays invariant when 0 ≤ r ≤ 4.|!For x in [0, 1], x(1 − x) is nonnegative.;Complete the square to get 1/4 − (x − 1/2)² ≤ 1/4.;Multiply by r to bound the output between 0 and r/4.;Since r/4 ≤ 1, every update remains in [0, 1].|Bound the maximum first. → Induction keeps all generations in range.|What goes wrong for r above 4?|An initial fraction 1/2 gives an output above 1.`);
// Interactive deck
if(typeof deck==="function")deck(40,`Y Starting at x = 1/2 with r = 1/2, shade the next population fraction rx(1 − x).|32;4|The next fraction is 1/8.
P For x ↦ x(1 − x), mark the fixed point on the diagonal.|0,0|Solving x = x − x² gives x = 0.
M Match growth factor to its nonzero equilibrium 1 − 1/r.|1.5:1/3;2:1/2;2.5:3/5;4:3/4|Cancel the nonzero x before solving.
H For x measured in tenths, split 10 into x and its complement to maximise the product.|10;5|The peak occurs at x = 1/2.
C For r = 2.5 choose true statements.|*0 is fixed;*0.6 is fixed;*The local multiplier at 0.6 is −0.5;Every start reaches zero;1 is fixed|Use f(x) = 2.5x(1 − x) and f′(x) = 2.5(1 − 2x).
I For which listed r above 1 does the nonzero fixed point have multiplier strictly between −1 and 1?|1,1.5,2,2.5,3,3.5,4;1,2,3|The multiplier is 2 − r, giving 1 below r below 3.
T A rounded orbit for r = 3.2 is shown. Select the terms above 0.7.|0.5,0.8,0.512,0.8,0.513,0.799;1,3,5;0|The high values are separated by lower values near 0.51.
O Prove that [0, 1] stays invariant for 0 ≤ r ≤ 4.|Start with x(1 − x) ≥ 0;Complete the square to bound the product by 1/4;Multiply the bounds by r;Use r/4 ≤ 1|The output remains an admissible next input.`,["First generation", "At the threshold", "Surviving populations", "Maximum growth", "Near equilibrium", "Local stability", "Two alternating bands", "A safe interval"]);
