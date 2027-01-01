workshop(3,'The sign strip shows where the quotient is positive (teal) or negative (red).',(i,{graph,alt})=>{
let a=[-3,-2,-1,0,1,2,3,1][i],b=[1,2,3,-3,-2,-1,0,3][i],l=Math.min(a,b),h=Math.max(a,b),d=h-l,m=(a+b)/2,F=x=>(x-a)/(x-b),eq=`(x${sign(-a)}) / (x${sign(-b)})`;
return [`Zero ${a}, pole ${b}`,`Use f(x) = ${eq}. Check the denominator first.`,['Input x',-4,4,.5],m,`Place x halfway between the zero ${a} and the pole ${b}.`,'Average the two inputs.',`Their midpoint is ${m}. The factors have opposite signs there.`,x=>graph(eq,[-4,4,-6,6],[F],[[a,0,0],[x,F(x)]],x===b?'Undefined at the pole':`x = ${x}   ·   f(x) = ${fmt(F(x))}`,['Quotient','Positive','Negative'],[[b,-6,b,6],[x,0,x,x===b?0:F(x),1]],[[-4,l,-5.6,1],[l,h,-5.6,2],[h,4,-5.6,1]]),[
[`For ${eq}, how many integers give a strictly negative result?`,d-1,'Count strictly between the critical inputs.',`The open interval (${l}, ${h}) contains ${d-1} integers.`],
[`Which set solves ${eq} ≤ 0?`,alt((l===a?'[':'(')+l+', '+h+(h===a?']':')'),`[${l}, ${h}]`,`(${l}, ${h})`),'Include the zero but exclude the pole.',`At ${a} the value is zero. At ${b} division is impossible.`],
[`How many integers from −4 through 4 make ${eq} positive?`,8-d,'Subtract the entire closed middle interval.',`Of nine inputs, ${d+1} are negative, zero or undefined.`],
[`Solve ${eq} = 2. Give x.`,2*b-a,'Multiply by the nonzero denominator.',`x${sign(-a)} = 2(x${sign(-b)}), giving x = ${2*b-a}. This differs from the pole.`]]]},
`Why can multiplying by x − 1 reverse an inequality?|For x below 1 the multiplier is negative. Split at 1 before multiplying.
What changes if the denominator is squared?|Its sign becomes positive away from 2. Only the numerator controls the sign there.
Can this quotient equal 1?|No. The equation would require the numerator and denominator to be equal, but they differ by 4.
What if the numerator is squared?|Zero remains a solution to equality but the sign no longer changes at zero.
Cancel a common factor x + 2 after multiplying both parts by it. Is −2 allowed?|No. The original denominator still vanishes there.
Find the horizontal asymptote without division.|Divide each part by x. The constant terms divided by x vanish at infinity, leaving 1.
How close can f get to 1 at finite x?|The distance is 3/abs(x). It can be arbitrarily small but cannot vanish.
Solve f(x) ≥ 1 in this last case.|Subtract 1 to get 2/(x − 3). This is positive exactly for x above 3.`,["Why can a sign chart solve (x − 1)/(x − 3) ≤ 0 without guessing the direction after multiplication?", "!Exclude 3 from the domain.;Multiply by (x − 3)², which is now positive.;The inequality becomes (x − 1)(x − 3) ≤ 0, giving [1, 3].;Remove the excluded point to obtain [1, 3).", "Look for a multiplier that is positive everywhere on the domain.", "The square preserves the direction, but it cannot restore the missing input."]);
// Interactive deck
if(typeof deck==="function")deck(3,`I Mark all x with (x + 3)/(x − 1) ≤ 0.|-4,-3,-2,-1,0,1,2;1,2,3,4|Include −3 but never divide by zero at 1.
M Match x to the value of (x + 2)/(x − 2).|-2:0;0:−1;2:undefined;4:3|The denominator changes sign across 2.
P Mark both integer points on y = (x + 1)/(x − 3) with x = −1 or 2.|-1,0;2,-3|At −1 the numerator vanishes. At 2 the divisor is −1.
E Which graph has two branches, no zeros and a pole at x = 0?|recip;log;abs|The reciprocal has opposite signs on the two sides.
C Select every true statement about (x − 1)/(x + 2).|*Zero at 1;*Pole at −2;*Negative at 0;Defined for every x;Always positive|The two critical inputs split the line into three intervals.
F Start with x + 1 = 3. Compute 1 − 3/(x + 1) using the three operations.|3;0;1/x;×-3;+1|Invert the denominator, multiply by −3 and add 1.
T The bars are samples of (x − 3)/x at x = 1, 2, 3, 4, 5. Select the nonpositive values.|-2,-0.5,0,0.25,0.4;0,1,2;1|All inputs are positive. The numerator is nonpositive through x = 3.
O Solve (x − 1)/(x − 3) ≤ 0 by clearing the denominator safely.|Exclude x = 3;Multiply by (x − 3)²;Keep the closed interval from 1 to 3;Delete the excluded endpoint|The square is strictly positive on the allowed domain.`,["Keep the endpoint", "A forbidden input", "Near the pole", "Two branches", "Test the quotient", "Reciprocal form", "Sample the signs", "Clear safely"]);
