workshop(9,'Write Sₙ = aⁿ + bⁿ. Use the sum s and product p to avoid expanding high powers.',(i,{graph,alt})=>{
let a=[2,3,2,3,2,1,3,2][i],b=[1,1,-1,-1,2,-2,0,-2][i],s=a+b,p=a*b,F=n=>a**n+b**n,eq=`s = ${s}, p = ${p}`;
return [`Pair ${i+1}`,`${eq}. Start at S₀ = 2, counting both roots even for zero.`,['Index n',0,6],[1,2,3].find(n=>F(n)===F(3)),`For ${eq}, select the smallest positive index n for which Sₙ = ${F(3)}.`,'Compare S₁, S₂ and S₃.',`S₁ = ${s}, S₂ = ${F(2)}, S₃ = ${F(3)}. The earliest match is n = ${[1,2,3].find(n=>F(n)===F(3))}.`,x=>{let z=Math.max(4,...Array.from({length:7},(_,j)=>Math.abs(F(j))));graph(eq,[-1,7,-z,z],[],Array.from({length:7},(_,n)=>[n,F(n),n===x?2:0]),`n = ${x}   ·   Sₙ = ${F(x)}`,['Power sums','Stems','Current term'],Array.from({length:7},(_,n)=>[n,0,n,F(n),n===x?2:1,'']))},[
[`For ${eq}, calculate S₂.`,F(2),'Expand the square of the sum.',`s² − 2p = ${s*s} − (${2*p}) = ${F(2)}.`],
[`Which general identity works for every pair, including ${eq}?`,alt(`x² − sx + p = 0`,`x² + sx + p = 0`,`x² − sx − p = 0`),'Use the general identity, valid for all pairs.',`Expanding (x − a)(x − b) gives x² − sx + p.`],
[`For ${eq}, calculate S₄ without solving for the roots.`,F(4),'Use the sum and product of the squared roots.',`S₄ = S₂² − 2p² = ${F(2)**2} − ${2*p*p} = ${F(4)}.`],
[`For ${eq}, use a recurrence to find S₅.`,F(5),'Multiply each root equation by the cube of that root.',`S₅ = sS₄ − pS₃ = (${s})(${F(4)}) − (${p})(${F(3)}) = ${F(5)}.`]]]},
`How does the recurrence follow for every n ≥ 2?|Multiply r² = sr − p by r^(n−2) and add over both roots.
Find the sum of the reciprocal roots.|It is s/p = 4/3, since neither root is zero.
Why is the product negative?|The two real roots have opposite signs. Their sum is positive, so the positive one is larger in magnitude.
Find (a − b)² without the individual roots.|It is s² − 4p = 4 + 12 = 16.
What makes these roots coincide?|The discriminant s² − 4p is zero. Both roots are 2, so Sₙ = 2·2ⁿ.
What is the sign of every odd power sum?|It is negative. The negative root −2 dominates 1 for every positive odd exponent.
Why is the zeroth term defined separately?|The recurrence counts two constant terms at n = 0. One root is zero so a direct numerical zero-to-zero power needs a convention.
Which power sums vanish?|Every odd one, because the two roots are opposites. Even powers add.`,["Prove the power-sum recurrence for n at least 2, with S₀ defined as 2.", "!Each root r satisfies r² = sr − p.;Multiply this identity by r^(n−2), using the constant polynomial 1 when n = 2.;Add the identities for the two roots counted with multiplicity.;Collect like powers to obtain Sₙ = sSₙ₋₁ − pSₙ₋₂.", "Start with the quadratic shared by the roots.", "The recurrence uses only the sum and product, even when the roots coincide."]);
// Interactive deck
if(typeof deck==="function")deck(9,`X Build the monic quadratic whose roots sum to 3 and multiply to 2.|1;2|The factors are x − 1 and x − 2.
B For roots 1 and 3 choose the two positive square contributions to S₂.|10;1;9;3;4|1² + 3² = 10.
P The sum is 1 and product is −2. Plot both ordered root pairs.|-1,2;2,-1|The roots are 2 and −1.
F Calculate S₂ from s = 2 and p = −3. Use the identity s² − 2p.|2;10;²;+6|Square the sum then subtract twice the product.
T For roots 2 and 2, mark the sums Sₙ that exceed 10.|2,4,8,16,32,64;3,4,5;0|Each sum is twice 2ⁿ.
M For roots 1 and −2, match the index to the power sum.|1:−1;2:5;3:−7;4:17|Odd powers preserve the negative sign.
C For roots 3 and 0 select every true statement.|*S₁ = 3;*S₂ = 9;*S₃ = 27;S₀ = 1;S₄ = 12|Positive powers of zero vanish. S₀ counts two roots.
O Derive the power-sum recurrence for n ≥ 2.|Use r² = sr − p;Multiply by r^(n−2);Sum over both roots;Get Sₙ = sSₙ₋₁ − pSₙ₋₂|Higher powers reduce to the preceding two sums.`,["Recover the pair", "Sum of squares", "Interchange the roots", "Use the cross term", "Coincident roots", "Odd and even powers", "The zero root", "Build a recurrence"]);
