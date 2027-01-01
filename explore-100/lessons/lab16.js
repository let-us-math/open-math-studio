workshop(16,'Compare a doubling process with a power law. Both models start at input 1 for comparison.',(i,{graph,alt,log2})=>{
let p=i%2+1,k=i+2,a=2**k/k**p,F=x=>2**x,G=x=>a*x**p,eq=`2^x and ${2**k}(x/${k})^${p}`,r=x=>F(x)/G(x);
return [`Benchmark ${k}`,`Compare ${eq}. The graph shows base-2 logarithms of positive outputs.`,['Input x',1,13,.25],k,`Find the integer x above 1 where the models ${eq} agree. Use the largest such integer.`,'Try the denominator in the power model. Then compare how quickly the outputs grow.',`Both outputs become ${2**k}. Their log height is ${k}. After that, the power model grows by a factor of at most ${fmt(((k+1)/k)**p)} per integer step, less than 2.`,x=>graph(eq,[1,13,-4,16],[u=>u,u=>log2(G(u))],[[x,x,0],[x,log2(G(x)),1]],`x = ${x}   ·   exponential / power = ${fmt(r(x))}`,['Log of exponential','Log of power']),[
[`For ${eq}, what is the power model output at x = ${2*k}?`,2**(k+p),'Doubling the benchmark multiplies its power by 2 raised to p.',`${2**k} × ${2**p} = ${2**(k+p)}.`],
[`At x = ${2*k}, how do ${eq} compare?`,alt('Exponential larger','Power larger','Equal'),'Compare the exponents 2k and k + p.',`${2*k} exceeds ${k+p}, so the exponential wins.`],
[`For ${eq}, find the ratio of exponential to power at twice the benchmark.`,2**(k-p),'Divide the two powers of 2.',`2^(${2*k} − ${k+p}) = ${2**(k-p)}.`],
[`For ${eq}, how many units separate the log₂ heights at x = ${4*k}?`,3*k-2*p,'The power model gains two log units per exponent when x quadruples.',`The heights are ${4*k} and ${k+2*p}. Subtract to get ${3*k-2*p}.`]]]},
`Why does a doubling look linear on this plot?|Taking log₂ turns a factor of 2 into an increase of 1.
Is the benchmark the only positive intersection in this case?|No. At 2 the ratio exceeds 1. At 2.9 it is about 0.9985, below 1. Continuity gives another intersection between 2 and 2.9.
How does doubling x affect log₂ x itself?|It adds exactly one, regardless of the starting x.
Can a large constant multiplier make a quadratic win forever?|No. The ratio of consecutive exponential-to-quadratic ratios tends to 2, so that ratio eventually grows without bound.
What is the effect of multiplying all output values by 8?|Both log curves shift up by 3 and the intersections remain unchanged.
Why does checking only a finite window fail to establish eventual dominance?|A sufficiently large coefficient can keep the polynomial above the exponential throughout that window.
Compare the inputs needed for the exponential to grow by a factor of 16.|Add 4 to any input because 2⁴ = 16.
Show that the ratio grows for every integer x ≥ 3 in this example.|Its next-to-current ratio is 2(x/(x+1))², at least 18/16 for x ≥ 3. This also proves unbounded growth.`,["Prove that 2ⁿ/n² grows without bound for positive integer n.", "!Call the ratio Rₙ = 2ⁿ/n².;Divide successive terms to obtain Rₙ₊₁/Rₙ = 2(n/(n+1))².;For n ≥ 3 this is at least 2(3/4)² = 9/8.;Thus Rₙ ≥ R₃(9/8)^(n−3), which grows without bound.", "A fixed growth factor above 1 is stronger than simply increasing.", "This proves eventual dominance over any fixed multiple of n²."]);
// Interactive deck
if(typeof deck==="function")deck(16,`E Which curve belongs to the same family as y = 2ˣ and crosses the vertical axis at 1?|exp;line;log|The positive exponential passes through (0, 1). The sample curve uses base e.
T These bars show 2ⁿ. Select indices at which the bar exceeds n².|2,4,8,16,32,64;0,4,5;1|At 2 and 4 there is a tie. At 3 the square wins.
M Match x to log₂ x.|1:0;4:2;16:4;32:5|Every doubling adds one to the logarithm.
I Mark inputs where 2ˣ ≥ 4x.|1,2,3,4,5,6;3,4,5|Equality occurs at 4, then the exponential pulls ahead.
G Fit the log₂-height graph of y = 4·2ˣ.|1;2;l|Taking log₂ gives x + 2.
F Start at 4 and apply one doubling and one squaring. Reach the larger possible result.|4;64;×2;²|Doubling first gives 8². The opposite order gives 32.
P Plot both positive integer intersections of y = 2ˣ and y = x² using coordinates (x, log₂ y).|2,2;4,4|2² = 4 and 2⁴ = 16.
O Show why 2ⁿ/n² eventually beats every constant.|Call the ratio Rₙ;Form Rₙ₊₁/Rₙ;Bound it below by 9/8 for n ≥ 3;Compare with a growing geometric sequence|The ratio grows by at least a fixed factor above one.`,["The growth curve", "First overtakes", "Logarithmic height", "Past the tie", "Straighten the growth", "Which grows faster?", "Two meetings", "Beyond the window"]);
