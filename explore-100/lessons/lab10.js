workshop(10,'An inequality must hold at every real input. Search for the input that breaks a proposed bound.',(i,{graph,alt})=>{
let a=i-4,m=i%2+1,b=i%4+1,c=m*a*a+b,eq=`${m===1?'':m}x²${sign(-2*a*m)}${a?'x':''}${sign(c)}`,F=x=>m*(x-a)**2+b;
return [`Bound ${i+1}`,`Find the largest K for which ${eq} ≥ K.`,['Proposed K',0,8,.25],b,`Move K to the sharp lower bound of ${eq}.`,'Complete the square.',`Rewrite as ${m}(x${sign(-a)})² + ${b}. The square can be zero.`,k=>graph(eq,[a-4,a+4,0,16],[F,()=>k],[[a,b]],`K = ${k}   ·   ${k>b?'Counterexample at vertex':k===b?'Sharp bound':'Valid with room to spare'}`,['Expression','Bound','Minimum']),[
[`Where is equality attained for the sharp bound on ${eq}?`,a,'Set the completed square to zero.',`x${sign(-a)} = 0 gives x = ${a}.`],
[`What happens if K = ${b+1} for ${eq} ≥ K?`,alt(`Fails at x = ${a}`,'True everywhere','True only at the vertex'),'Test the vertex.',`The value ${b} is smaller than ${b+1}, so this K fails.`],
[`Restrict x to x ≥ ${a+2}. What is the sharp lower bound on ${eq}?`,4*m+b,'Choose the allowed input nearest the vertex.',`The smallest squared distance is 4, giving ${4*m+b}.`],
[`What is the discriminant of ${eq} − K = 0 when K = ${b-1}?`,-4*m,'Use the completed square after subtracting K.',`In the shifted variable the equation is ${m}u² + 1 = 0, with discriminant −${4*m}. Shifting leaves the discriminant unchanged.`]]]},
`Does a strict inequality have a greatest lower constant here?|No. Every K below 1 works, yet 1 itself fails at equality.
Can there be a finite universal upper bound?|No. The positive quadratic term grows without bound.
What changes if x is restricted to integers?|Nothing here. The vertex input −2 is already an integer.
If only positive inputs are allowed, what is the greatest lower bound?|As x approaches zero from above the value approaches 6. It stays above 6 for every positive x.
What if the leading coefficient is negative?|The quadratic falls without bound. No real universal lower bound exists.
How does adding a constant to the quadratic change the optimal K?|It translates every value by the same amount, so K changes by exactly that amount.
Does excluding the vertex increase the greatest lower bound over real x?|No. Inputs arbitrarily close to 2 give values arbitrarily close to 3.
For general m positive, bound mx² + nx + c.|Completing the square gives the sharp value c − n²/(4m) at x = −n/(2m).`,["Derive the sharp lower bound for mx² + nx + c when m is positive.", "!Factor m from the first two terms.;Complete the square to get m(x + n/(2m))² + c − n²/(4m).;The squared term contributes at least zero because m is positive.;At x = −n/(2m) it vanishes, proving c − n²/(4m) is sharp.", "A valid lower bound becomes sharp when equality is possible.", "A larger constant fails at the vertex."]);
// Interactive deck
if(typeof deck==="function")deck(10,`G Rebuild y = x² + 8x + 17 in vertex form.|-4;1;q|Complete the square to obtain (x + 4)² + 1.
P Plot the point where 2(x + 3)² + 2 reaches its sharp lower bound.|-3,2|The square vanishes at −3.
I Mark all valid lower constants K for (x + 2)² + 3 ≥ K for every x.|-1,0,1,2,3,4;0,1,2,3,4|Every K at most 3 works.
X Build the monic polynomial left when the sharp bound is subtracted from x² + 2x + 5.|-1;-1|Subtracting 4 leaves the perfect square (x + 1)².
E Which graph has a finite upper bound and no lower bound?|down;abs;line|The negative square never exceeds zero.
T The bars show 2(x − 1)² + 2 at consecutive integers. Select where K = 5 fails.|10,4,2,4,10;1,2,3;-1|A counterexample has height below 5.
C Which conditions ensure a quadratic ax² + bx + c is nonnegative everywhere? Select sufficient conditions.|*a positive and Δ negative;*a positive and Δ zero;a positive alone;c positive alone|With upward opening and no pair of distinct crossings, negative values are impossible.
O Derive the greatest lower bound of mx² + nx + c for m positive.|Factor m from the x terms;Complete the square;Bound the squared contribution below by zero;Check equality at x = −n/(2m)|The sharp constant is c − n²/(4m).`,["Reveal the minimum", "Where equality holds", "All lower bounds", "Subtract the minimum", "Unbounded below", "Find counterexamples", "Universal conditions", "The best constant"]);
