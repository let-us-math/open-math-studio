workshop(14,'Trace the input through two machines. A square root needs a nonnegative input and a denominator cannot be zero.',(i,{graph,alt,sqrt})=>{
let a=i-4,b=1+i%2,F=x=>sqrt(x-a),G=x=>1/(F(x)-b),p=a+b*b,eq=`1/(√(x${sign(-a)}) − ${b})`;
return [`Chain ${i+1}`,`First take u = √(x${sign(-a)}). Then form 1/(u − ${b}).`,['Input x',a,a+16,.25],p,`Locate the excluded input within the square-root domain of ${eq}.`,'Find where u equals the subtracted number.',`u = ${b} means x = ${a} + ${b*b} = ${p}.`,x=>graph(eq,[a,a+16,-4,4],[F,G],[[x,F(x),0],[x,G(x),1]],`u = ${fmt(F(x))}   ·   ${x===p?'Division by zero':'Output = '+fmt(G(x))}`,['Inner output','Composite','Exclusion'],[[p,-4,p,4]]),[
[`What is the smallest allowed input for ${eq}?`,a,'Zero is valid inside the radical.',`At ${a}, u = 0 and the denominator is −${b}, which is nonzero.`],
[`When is ${eq} positive?`,alt(`x above ${p}`,`x below ${p}`,'Everywhere on its domain'),'The numerator is positive.',`The denominator is positive precisely when u exceeds ${b}, so x exceeds ${p}.`],
[`Which input makes ${eq} equal to 1?`,a+(b+1)**2,'The denominator must equal 1.',`u = ${b+1}. Squaring and adding ${a} gives ${a+(b+1)**2}.`],
[`For ${eq}, find the greatest negative output. Give a decimal or fraction.`, -1/b,'On the negative branch the denominator ranges from its most negative value towards zero.',`At u = 0 the value is −1/${b}. Moving towards the pole makes it more negative.`]]]},
`Why can the output never be zero?|The numerator is always 1.
Which negative outputs are missing here?|Every value strictly between −1/2 and 0. The denominator cannot go below −2.
What happens as x grows indefinitely?|The denominator grows without bound and the output approaches zero from above.
Can cancelling a factor after rationalising restore the excluded input?|No. Any transformed formula must keep the original restrictions.
How would replacing the numerator by −1 change the range?|Every output changes sign. The missing interval reflects across zero.
How can you recover x from an output y?|Set u = 2 + 1/y and require u ≥ 0. Then x = 1 + u².
Why is the composite injective?|The square root is increasing and the reciprocal is one-to-one on nonzero inputs. Subtracting 1 preserves uniqueness.
What happens if the subtraction becomes addition?|The denominator is at least 2. The range becomes positive values up to and including 1/2.`,["Prove the exact range of y = 1/(√(x − 3) − 2).", "!Introduce u = √(x − 3), which runs through all nonnegative values.;Exclude u = 2 and split the denominator into [−2, 0) and (0, ∞).;Taking reciprocals gives (−∞, −1/2] and (0, ∞).;Each allowed u comes from x = 3 + u², so both intervals are fully attained.", "Track the denominator before taking reciprocals.", "Zero cannot be attained and no negative output between −1/2 and zero is possible."]);
// Interactive deck
if(typeof deck==="function")deck(14,`F Send 5 through √(x + 4), subtract 1 and take the reciprocal. Reach 1/2.|5;0.5;+4;√;-1;1/x|The intermediate values are 9, 3, 2 and 1/2.
I Choose valid inputs of 1/(√(x + 3) − 2).|-4,-3,-2,-1,0,1,2;1,2,3,4,6|Start at −3 and exclude the pole at 1.
M Match x to the output of √(x + 2) followed by subtracting 1.|−2:−1;−1:0;2:1;7:2|Work from the inner rule outwards.
P For y = √(x + 1), mark points at y = 0, 1 and 2.|-1,0;0,1;3,2|Invert using x = y² − 1.
E Which graph represents √(x²) on all real inputs?|abs;line;root|The square root returns a nonnegative magnitude.
X Construct the polynomial whose roots are the excluded inputs of 1/(x² − 1).|-1;1|Both denominator zeros matter.
C Which outputs are possible for 1/(√(x − 2) − 1)?|*−1;*−2;*1;*0.5;0;−0.5|The denominator covers [−1, 0) and all positive values.
O Find the range of 1/(√(x − 3) − 2).|Let u = √(x − 3);Allow u ≥ 0 except 2;Split u − 2 into negative and positive intervals;Take reciprocals of both intervals|Values at most −1/2 and all positive values occur.`,["A three-step journey", "Two restrictions", "Track the output", "Undo the radical", "A hidden absolute value", "Where the rule breaks", "Reachable values", "Prove the range"]);
