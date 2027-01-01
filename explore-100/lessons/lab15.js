workshop(15,'An open circle marks a missing value. A dashed vertical line marks a pole.',(i,{graph,alt})=>{
let a=i-4,b=a+(i%2?2:-2),d=i%2?1:-1,F=x=>x===b?NaN:1+d/(x-b),eq=`(x${sign(-a)})(x${sign(d-b)}) / [(x${sign(-a)})(x${sign(-b)})]`;
return [`Hole at ${a}`,`Use ${eq}. Keep the original domain after cancellation.`,['Input x',a-4,a+4,.25],a,`Move to the removable discontinuity of ${eq}.`,'Find the factor common to both parts.',`Cancelling x${sign(-a)} leaves a finite limit at ${a}, but the original value is missing.`,x=>graph(`1 ${d>0?'+':'−'} 1/(x${sign(-b)})`,[a-4,a+4,-3,5],[F],[[a,F(a),0,true],...(x===a?[]:[[x,F(x),1]])],x===a?'Hole':x===b?'Pole':`x = ${x}   ·   y = ${fmt(F(x))}`,['Curve','Probe','Pole'],[[b,-3,b,5],[a-4,1,a+4,1,1]]),[
[`Where is the vertical asymptote of ${eq}?`,b,'Find the remaining denominator zero.',`The factor x${sign(-b)} survives and the numerator is nonzero there.`],
[`At x = ${a}, what happens to ${eq}?`,alt('A finite limit but no value','An infinite limit','A defined zero'),'Separate the simplified rule from its domain.',`The denominator originally vanishes, yet the simplified rule approaches ${F(a)}.`],
[`Which value would fill the hole in ${eq} continuously?`,F(a),'Evaluate the reduced expression at the missing input.',`1 + (${d})/(${a} − (${b})) = ${F(a)}.`],
[`What is the sum of the two missing real outputs of ${eq}?`,1+F(a),'One is the horizontal asymptote. The other belongs only to the hole.',`The reciprocal term cannot equal 0. The value ${F(a)} occurs only at the excluded input. Their sum is ${1+F(a)}.`]]]},
`Can a graph cross a horizontal asymptote in general?|Yes. For example x/(1 + x²) crosses y = 0 at zero and approaches it at infinity.
Will adding a constant repair a hole?|No. It shifts every defined output but adds no new inputs.
What if the common factor is squared in both parts?|The same hole persists after cancelling both copies.
Could a common factor still leave a pole?|Yes. A denominator with more copies of that factor than the numerator retains a zero after cancellation.
What is the limit from the right of this pole?|The reciprocal term is negative near the right of the pole and decreases without bound.
Can you define a finite value at the pole to make the rule continuous?|No. The magnitudes become unbounded on approach.
Does reflecting across y = x remove the hole?|No. It interchanges its coordinates and the missing input becomes a missing output.
How can two rational expressions agree wherever both exist yet define different functions?|Cancelling the shared factor can enlarge the natural domain. Functions also require equal domains to be identical.`,["Find the missing outputs of the reduced rule 1 + 1/(x − 5) with the original hole at 3.", "!The reciprocal cannot be zero, so 1 is missing.;For every y different from 1 solve x = 5 + 1/(y − 1).;The excluded x = 3 corresponds to y = 1/2.;Uniqueness of the recovered x shows only 1 and 1/2 are missing.", "Invert the simplified rule while preserving both exclusions.", "A horizontal asymptote and a hole each remove one output here."]);
// Interactive deck
if(typeof deck==="function")deck(15,`P Mark the hole in (x + 4)(x + 1)/(x + 4).|-4,-3|Cancelling gives y = x + 1, but x = −4 stays excluded.
I Mark all allowed inputs of (x + 3)/[(x + 3)(x + 1)].|-4,-3,-2,-1,0,1,2;0,2,4,5,6|Neither excluded input returns after cancellation.
E Choose the reduced graph of (x − 2)/[x(x − 2)] before marking the hole.|recip;log;line|The reduced rule is 1/x, with a hole at x = 2.
X Build the monic denominator for a hole at −1 and a simple pole at 1. The numerator is x + 1.|-1;1|Only x + 1 cancels.
M Match factors to the behaviour at zero.|x/x:hole at height 1;x²/x:hole at height 0;1/x:simple pole;1/x²:double pole|Compare numerator and denominator multiplicities before cancelling.
G Draw the horizontal asymptote of (2x + 5)/(x − 3).|0;2;l|The leading coefficient ratio is 2.
C Which expressions retain a pole at x = 0 after simplification?|*x/x²;*1/x³;*(x + 2)/x;x²/x;x/x|A denominator zero must remain after cancellation.
O Find the missing outputs of 1 + 1/(x − 5) when x = 3 is also excluded.|Rule out y = 1;Solve x = 5 + 1/(y − 1);Set this expression equal to 3;Exclude y = 1/2 as well|Every other output has a valid unique preimage.`,["Fill the hole", "Original exclusions", "A missing point", "Cancel one factor", "Order of vanishing", "The far horizon", "Surviving poles", "Missing outputs"]);
