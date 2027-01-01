course(25,'Combine y = a sin x + b cos x into R sin(x + φ), with R positive. Use degrees.',(i,{graph,alt,sin,cos,PI})=>{
let [a,b]=[[3,4],[4,3],[5,12],[-3,4],[4,-3],[-5,-12],[8,15],[7,24]][i],r=Math.hypot(a,b),eq=`${a} sin x${sign(b)} cos x`,f=x=>a*sin(x*PI/180)+b*cos(x*PI/180),p=Math.atan2(b,a);
return [`Match the candidate wave to ${eq}. Its phase is already set.`,['Amplitude R',1,26],r,`Fit the amplitude of ${eq} so both waves coincide.`,'Use the length of the coefficient vector.',`R² = ${a*a} + ${b*b} = ${r*r}, so R = ${r}.`,v=>graph(eq,[0,360,-Math.max(r,v)-1,Math.max(r,v)+1],[f,x=>v*sin(x*PI/180+p)],[],`R = ${v}   ·   phase ≈ ${fmt(+(p*180/PI).toFixed(2))}°`,['Original sum','Candidate (dashed)']),
[`For ${eq}, find the output at 0°.`,b,'Only cosine survives.',`sin 0° = 0 and cos 0° = 1, giving ${b}.`],
[`For ${eq}, where is φ modulo 360°?`,alt(a>0?b>0?'Quadrant I':'Quadrant IV':b>0?'Quadrant II':'Quadrant III',a>0?'Quadrant II':'Quadrant I',b>0?'Quadrant IV':'On an axis'),'Match R cos φ = a and R sin φ = b.',`The signs of (cos φ, sin φ) match (${a}, ${b}).`],
[`How far apart are the highest and lowest values of ${eq}?`,2*r,'Use the amplitude twice.',`The range is [−${r}, ${r}], width ${2*r}.`]]},
`Start height|For 3 sin x + 4 cos x, what is 5 sin φ?|4|Match the cosine coefficient. → R sin φ = 4.|Why is the maximum not 7?|Sine and cosine cannot simultaneously reach 1.
Swap coefficients|For 4 sin x + 3 cos x, how many peaks occur in [0°, 720°)?|2|Count full cycles. → Each complete turn has one maximum.|Does swapping coefficients preserve amplitude?|Yes. The sum of their squares stays fixed.
Scale|Double both coefficients 5 and 12. What is the new amplitude?|26|Scale every output. → The original amplitude 13 doubles.|What if both coefficients are negated?|The amplitude stays 13 and the phase shifts by 180°.
Negative sine|How many times does −3 sin x + 4 cos x equal 5 in [0°, 360°)?|1|Compare with the peak. → Only the maximum reaches 5 once per period.|Why can arctangent alone mislead?|A ratio does not distinguish opposite quadrants. Check both signs.
Negative cosine|How many zeros does 4 sin x − 3 cos x have in [0°, 360°)?|2|Count the crossings. → A nonzero unshifted-midline sinusoid crosses zero twice per period.|How far apart are consecutive zeros?|They differ by half a period, 180°.
Translation|Add 14 to −5 sin x − 12 cos x. What is the minimum?|1|Translate the trough. → 14 − 13 = 1.|Can this shifted wave cross zero?|No. Its minimum is strictly positive.
Energy|For 8 sin x + 15 cos x, find the sum of squared values at 0° and 90°.|289|One term survives at each angle. → 15² + 8² = 289.|Does this work at x and x + 90°?|Yes. The two values are R sin θ and R cos θ.
Best bound|Prove the largest value of 7 sin x + 24 cos x is 25.|!Choose φ with cos φ = 7/25 and sin φ = 24/25.;Expand 25 sin(x + φ) to recover the given expression.;Since sine is at most 1, the expression is at most 25.;Choose x = 90° − φ to attain the bound.|Show both an upper bound and equality. → The bound is sharp because the shifted angle can reach 90°.|What is the smallest value?|Choose x + φ = 270°. The minimum is −25.`);
// Interactive deck
if(typeof deck==="function")deck(25,`W Build 3 sin(πt/2) + 4 cos(πt/2) with the correct amplitude but reset the phase to zero.|5;0;4|The two perpendicular coefficients have length 5.
P Plot the coefficient pair (4, 3) and its reflection corresponding to a negated cosine term.|4,3;4,-3|Changing the cosine sign reverses only the second coefficient.
B Build R² for a sine–cosine sum with coefficients 5 and 12.|169;25;144;5;12|The squared amplitude is the sum of coefficient squares.
R Find the phase of −sin x + cos x written as R sin(x + φ), with R positive.|135;0;15|Cos φ is negative and sin φ positive, with equal magnitude.
M Match coefficient pairs to amplitude.|3 and 4:5;6 and 8:10;8 and 15:17;7 and 24:25|Use Pythagoras on the coefficients.
G Build the horizontal midline of −5 sin x − 12 cos x + 3.|0;3;l|The added constant sets the midline.
T These are candidate levels for 8 sin x + 15 cos x. Mark those reached exactly once in one half-open period.|-18,-17,-2,0,17,18;1,4;1|Only the two extrema touch once.
C For 7 sin x + 24 cos x, choose all valid statements.|*Maximum 25;*Range width 50;Minimum 0;*Two zeros per turn;Maximum 31|It is a shifted sine of amplitude 25.`,["Reset the phase", "Reflect a coefficient", "The amplitude squared", "Find the quadrant", "Length of the pair", "Move the midline", "Touching levels", "A sharp bound"]);
