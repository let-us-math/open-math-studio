workshop(17,'The left rule includes the join. The right rule starts just after it. Continuity requires equal limiting heights.',(i,{graph,alt})=>{
let a=i-4,m=2*a+(i%2?0:1),b=a*a-m*a,eq=`x² up to ${a}, then ${m}x + c`;
return [`Join at ${a}`,eq,['Intercept c',b-6,b+6,.5],b,`Make the two pieces continuous for ${eq}.`,'Match the right limit to the left value.',`${a*a} = ${m*a} + c, so c = ${b}.`,c=>graph(eq,[a-3,a+3,a*a-24,a*a+24],[x=>x<=a?x*x:NaN,x=>x>a?m*x+c:NaN],[[a,m*a+c,1,true],[a,a*a,0]],`Left = ${a*a}   ·   Right limit = ${m*a+c}`,['Left piece','Right piece']),[
[`At the join in ${eq}, what is the function value if c = ${b+3}?`,a*a,'The left rule includes the endpoint.',`The endpoint value stays ${a} squared, or ${a*a}.`],
[`After matching heights for ${eq}, is the join differentiable?`,alt(m===2*a?'Yes, slopes agree':'No, slopes differ',m===2*a?'No, slopes differ':'Yes, slopes agree','Only if c changes by 1'),'Compare the derivative of x² at the join with the line slope.',`The left slope is ${2*a} and the right slope is ${m}.`],
[`For ${eq}, find c for a downward jump of 4 as x increases.`,b-4,'The right limit must be four less.',`Use ${a*a} − 4 = ${m*a} + c, giving ${b-4}.`],
[`Replace the right line in ${eq} by the tangent at the join. Find its intercept.`,-a*a,'Use slope twice the joining input.',`The tangent intercept is ${a*a} − (${2*a})(${a}) = ${-a*a}.`]]]},
`Can changing the value at the join alone fix a jump?|No. Unequal limits persist on the two sides regardless of the value assigned.
Does matching the slopes imply continuity?|No. A translated tangent has the same slope but a different limiting height.
What if the two endpoint inequalities are reversed?|The right piece would own the join. Continuity still requires the same intercept.
Is this smooth join twice differentiable?|No. The derivative has slope 2 on the left and 0 on the right.
Can a continuous join have a corner?|Yes. Here the slopes at zero are 0 and 1.
What if the point at the join is deleted?|Equal limits still exist. Restore the common value to obtain continuity.
Why does differentiability imply continuity?|A finite limit for the difference quotient makes the output difference tend to zero when multiplied by the input difference.
Can a quadratic join another quadratic with equal first and second derivatives but different formulas?|Not if the values also match. Their difference would have a triple root but degree at most two, so it must vanish identically.`,["Show why joining y = x² to its tangent at 3 gives one derivative but no second derivative there.", "!Compute the tangent as y = 9 + 6(x − 3).;Both values are 9 and both one-sided slopes are 6 at the join.;The first derivative is 2x to the left and 6 to the right.;Its one-sided slopes are 2 and 0, so the second derivative fails to exist.", "Compare the slopes of the derivative itself.", "Matching the heights and first slopes does not force matching curvature."]);
// Interactive deck
if(typeof deck==="function")deck(17,`G Draw the right-hand line of slope −1 meeting y = x² at x = −1.|-1;0;l|The line must pass through (−1, 1).
P Mark both points on the left and right limits at x = 1 for y = x² on the left and y = x + 2 on the right.|1,1;1,3|A gap of two remains regardless of the point value.
C What can repair a hole at x = 2 when both limits are 4?|*Define f(2) = 4;*Use the common limit as the value;Define f(2) = 0;Leave it undefined|The value must exist and equal the common limit.
E Find the continuous join whose left slope is zero and right slope is one.|ramp;abs;line|The positive-part function is flat on the left and rises on the right.
M Connect rules to their slopes at the origin.|x²:0;3x:3;−2x:−2;x + 1:1|Matching values alone does not match slopes.
B Add terms to make the intercept needed for y = 2x + b to meet y = x² at x = 1.|-1;-3;2;4;6|At 1 the line needs height 1. Its intercept must be −1.
I Mark c values where the right limit of x + c at 2 is at least the left limit of x².|-2,-1,0,1,2,3,4;4,5,6|2 + c must reach 4.
O Join x² to its tangent at x = 3 and test second derivatives.|Compute the slope 6;Use y = 6x − 9;Verify both first derivatives match;Compare second derivatives 2 and 0|The first derivative exists, but it has a corner.`,["Join the pieces", "A jump", "Repair a hole", "A continuous corner", "Match slopes", "Find the intercept", "One-sided limits", "How smooth is smooth?"]);
